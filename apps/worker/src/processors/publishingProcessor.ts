import {
  prisma,
  JobStatus,
  DestinationStatus,
  PostStatus,
  ConnectionStatus,
} from '@autopost/db';
import { ProviderRegistry } from '@autopost/providers';
import { decryptToken } from '@autopost/security';
import { storageService } from '@autopost/storage';

export async function processPublishingJob(data: { publishingJobId: string }): Promise<void> {
  const { publishingJobId } = data;
  console.log(`[PublishingWorker] Claimed job: ${publishingJobId}`);

  const job = await prisma.publishingJob.findUnique({
    where: { id: publishingJobId },
    include: {
      postDestination: {
        include: {
          socialAccount: true,
          post: {
            include: {
              media: true,
            },
          },
        },
      },
    },
  });

  if (!job) {
    console.error(`[PublishingWorker] Publishing job ${publishingJobId} not found.`);
    return;
  }

  const { postDestination } = job;
  const { socialAccount, post } = postDestination;

  // Idempotency check: if destination already succeeded, mark job complete
  if (postDestination.status === DestinationStatus.SUCCEEDED) {
    console.log(`[PublishingWorker] Destination ${postDestination.id} already succeeded. Skipping.`);
    await prisma.publishingJob.update({
      where: { id: job.id },
      data: { status: JobStatus.SUCCEEDED, completedAt: new Date() },
    });
    return;
  }

  // Update job & destination state to PROCESSING
  await prisma.publishingJob.update({
    where: { id: job.id },
    data: {
      status: JobStatus.PROCESSING,
      startedAt: new Date(),
      attempts: { increment: 1 },
    },
  });

  await prisma.postDestination.update({
    where: { id: postDestination.id },
    data: { status: DestinationStatus.PROCESSING },
  });

  try {
    // 1. Verify social account active
    if (socialAccount.status !== ConnectionStatus.ACTIVE) {
      throw new Error(`Social account authorization expired or invalid (status: ${socialAccount.status}).`);
    }

    // 2. Decrypt access token
    const accessToken = decryptToken(socialAccount.accessTokenEncrypted);

    // 3. Obtain provider adapter
    const adapter = ProviderRegistry.get(postDestination.platform);

    // 4. Validate media requirements
    const videoPathOrUrl = storageService.getAbsolutePath(post.media.storageKey);
    const validation = await adapter.validateMedia({
      filePathOrUrl: videoPathOrUrl,
      mimeType: post.media.mimeType,
      fileSizeBytes: Number(post.media.fileSize),
      durationSeconds: post.media.durationSeconds || undefined,
      width: post.media.width || undefined,
      height: post.media.height || undefined,
    });

    if (!validation.valid) {
      throw new Error(`Media validation failed for ${postDestination.platform}: ${validation.errors?.join(', ')}`);
    }

    // 5. Publish video
    const result = await adapter.publishVideo({
      accessToken,
      videoPathOrUrl,
      caption: postDestination.caption,
      title: postDestination.title || undefined,
      hashtags: postDestination.hashtags,
      idempotencyKey: job.idempotencyKey,
    });

    if (!result.success) {
      throw new Error(result.errorMessage || `Publishing failed on ${postDestination.platform}`);
    }

    // 6. Record success
    await prisma.postDestination.update({
      where: { id: postDestination.id },
      data: {
        status: DestinationStatus.SUCCEEDED,
        providerPostId: result.providerPostId,
        providerPostUrl: result.providerPostUrl,
        publishedAt: new Date(),
        errorCode: null,
        errorMessage: null,
      },
    });

    await prisma.publishingJob.update({
      where: { id: job.id },
      data: {
        status: JobStatus.SUCCEEDED,
        completedAt: new Date(),
        lastError: null,
      },
    });

    console.log(`[PublishingWorker] Successfully published destination ${postDestination.id} to ${postDestination.platform}`);
  } catch (err: any) {
    const errorMessage = err.message || 'Unknown publishing error.';
    console.error(`[PublishingWorker] Failed job ${job.id}:`, errorMessage);

    await prisma.postDestination.update({
      where: { id: postDestination.id },
      data: {
        status: DestinationStatus.FAILED,
        errorCode: 'PUBLISHING_FAILED',
        errorMessage,
      },
    });

    await prisma.publishingJob.update({
      where: { id: job.id },
      data: {
        status: JobStatus.FAILED,
        lastError: errorMessage,
      },
    });
  } finally {
    // 7. Aggregate overall Post status
    await aggregatePostStatus(post.id);
  }
}

async function aggregatePostStatus(postId: string): Promise<void> {
  const destinations = await prisma.postDestination.findMany({
    where: { postId },
  });

  const total = destinations.length;
  const succeededCount = destinations.filter((d: any) => d.status === DestinationStatus.SUCCEEDED).length;
  const failedCount = destinations.filter((d: any) => d.status === DestinationStatus.FAILED).length;
  const processingCount = destinations.filter(
    (d: any) => d.status === DestinationStatus.PROCESSING || d.status === DestinationStatus.QUEUED
  ).length;

  let newStatus: PostStatus = PostStatus.PROCESSING;

  if (processingCount > 0) {
    newStatus = PostStatus.PROCESSING;
  } else if (succeededCount === total) {
    newStatus = PostStatus.PUBLISHED;
  } else if (succeededCount > 0 && failedCount > 0) {
    newStatus = PostStatus.PARTIAL;
  } else if (failedCount === total) {
    newStatus = PostStatus.FAILED;
  }

  await prisma.post.update({
    where: { id: postId },
    data: { status: newStatus },
  });
}
