import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  prisma,
  PostStatus,
  DestinationStatus,
  JobStatus,
  MediaStatus,
  Provider,
} from '@autopost/db';
import { generateIdempotencyKey } from '@autopost/security';
import { QueueManager } from '@autopost/queue';
import { requireAuth } from '../middleware/authMiddleware.js';
import { AppError } from '../middleware/errorHandler.js';

const router: Router = Router();

const DestinationInputSchema = z.object({
  socialAccountId: z.string().uuid(),
  caption: z.string().min(1),
  title: z.string().optional(),
  hashtags: z.array(z.string()).optional().default([]),
});

const CreatePostSchema = z.object({
  mediaId: z.string().uuid(),
  baseCaption: z.string().min(1),
  scheduledAt: z.string().datetime().optional().nullable(),
  timezone: z.string().optional().default('UTC'),
  destinations: z.array(DestinationInputSchema).min(1),
});

// POST /posts
router.post('/posts', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const parseResult = CreatePostSchema.safeParse(req.body);
    if (!parseResult.success) {
      throw new AppError('VALIDATION_ERROR', 'Invalid post payload parameters.', 400, parseResult.error.format());
    }

    const { mediaId, baseCaption, scheduledAt, timezone, destinations } = parseResult.data;

    // 1. Verify media ownership and state
    const media = await prisma.media.findFirst({
      where: { id: mediaId, userId },
    });

    if (!media) {
      throw new AppError('NOT_FOUND', 'Specified media resource not found.', 404);
    }

    // 2. Verify all social accounts belong to user
    const socialAccountIds = destinations.map((d) => d.socialAccountId);
    const socialAccounts = await prisma.socialAccount.findMany({
      where: { id: { in: socialAccountIds }, userId },
    });

    if (socialAccounts.length !== socialAccountIds.length) {
      throw new AppError('FORBIDDEN', 'One or more selected social accounts are invalid or unowned.', 403);
    }

    const accountMap = new Map<string, typeof socialAccounts[0]>(socialAccounts.map((a: any) => [a.id, a]));

    const scheduledDate = scheduledAt ? new Date(scheduledAt) : null;
    const isScheduled = scheduledDate && scheduledDate.getTime() > Date.now();
    const initialPostStatus = isScheduled ? PostStatus.SCHEDULED : PostStatus.PROCESSING;

    // 3. DB Transaction
    const result = await prisma.$transaction(async (tx: any) => {
      const post = await tx.post.create({
        data: {
          userId,
          mediaId,
          baseCaption,
          status: initialPostStatus,
          scheduledAt: scheduledDate,
          timezone,
        },
      });

      const createdDestinations = [];
      const createdJobs = [];

      for (const dest of destinations) {
        const account = accountMap.get(dest.socialAccountId)!;
        const destination = await tx.postDestination.create({
          data: {
            postId: post.id,
            socialAccountId: account.id,
            platform: account.provider,
            caption: dest.caption,
            title: dest.title || null,
            hashtags: dest.hashtags,
            status: isScheduled ? DestinationStatus.PENDING : DestinationStatus.QUEUED,
          },
        });

        const idempotencyKey = generateIdempotencyKey(destination.id, 'attempt_1');
        const availableAt = scheduledDate || new Date();

        const job = await tx.publishingJob.create({
          data: {
            postDestinationId: destination.id,
            idempotencyKey,
            status: JobStatus.QUEUED,
            availableAt,
          },
        });

        createdDestinations.push(destination);
        createdJobs.push(job);
      }

      return { post, createdDestinations, createdJobs };
    });

    // 4. Queue immediate publishing jobs if not scheduled for future
    if (!isScheduled) {
      for (const job of result.createdJobs) {
        await QueueManager.addPublishingJob(job.id, 0);
      }
    } else if (scheduledDate) {
      const delayMs = Math.max(0, scheduledDate.getTime() - Date.now());
      for (const job of result.createdJobs) {
        await QueueManager.addPublishingJob(job.id, delayMs);
      }
    }

    const completePost = await prisma.post.findUnique({
      where: { id: result.post.id },
      include: {
        media: true,
        destinations: {
          include: {
            socialAccount: {
              select: { id: true, provider: true, displayName: true, username: true },
            },
          },
        },
      },
    });

    res.status(201).json({ data: completePost });
  } catch (err) {
    next(err);
  }
});

// GET /posts
router.get('/posts', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const { status, platform } = req.query as { status?: string; platform?: string };

    const whereClause: any = { userId };
    if (status) {
      whereClause.status = status as PostStatus;
    }
    if (platform) {
      whereClause.destinations = {
        some: { platform: platform.toUpperCase() as Provider },
      };
    }

    const posts = await prisma.post.findMany({
      where: whereClause,
      include: {
        media: true,
        destinations: {
          include: {
            socialAccount: {
              select: { id: true, provider: true, displayName: true, username: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ data: posts });
  } catch (err) {
    next(err);
  }
});

// GET /posts/:id
router.get('/posts/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const post = await prisma.post.findFirst({
      where: { id: req.params.id, userId },
      include: {
        media: true,
        destinations: {
          include: {
            socialAccount: {
              select: { id: true, provider: true, displayName: true, username: true },
            },
            publishingJobs: true,
          },
        },
      },
    });

    if (!post) {
      throw new AppError('NOT_FOUND', 'Post record not found.', 404);
    }

    res.json({ data: post });
  } catch (err) {
    next(err);
  }
});

// POST /posts/:id/publish
router.post('/posts/:id/publish', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const post = await prisma.post.findFirst({
      where: { id: req.params.id, userId },
      include: { destinations: { include: { publishingJobs: true } } },
    });

    if (!post) {
      throw new AppError('NOT_FOUND', 'Post record not found.', 404);
    }

    await prisma.post.update({
      where: { id: post.id },
      data: { status: PostStatus.PROCESSING },
    });

    for (const dest of post.destinations) {
      let job = dest.publishingJobs[0];
      if (!job) {
        const idempotencyKey = generateIdempotencyKey(dest.id, `manual_${Date.now()}`);
        job = await prisma.publishingJob.create({
          data: {
            postDestinationId: dest.id,
            idempotencyKey,
            status: JobStatus.QUEUED,
          },
        });
      }
      await QueueManager.addPublishingJob(job.id, 0);
    }

    res.json({ data: { message: 'Publishing triggered for all destinations.' } });
  } catch (err) {
    next(err);
  }
});

// POST /post-destinations/:id/retry
router.post('/post-destinations/:id/retry', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const destination = await prisma.postDestination.findFirst({
      where: {
        id: req.params.id,
        post: { userId },
      },
      include: { post: true },
    });

    if (!destination) {
      throw new AppError('NOT_FOUND', 'Post destination record not found.', 404);
    }

    const idempotencyKey = generateIdempotencyKey(destination.id, `retry_${Date.now()}`);
    const newJob = await prisma.publishingJob.create({
      data: {
        postDestinationId: destination.id,
        idempotencyKey,
        status: JobStatus.QUEUED,
      },
    });

    await prisma.postDestination.update({
      where: { id: destination.id },
      data: { status: DestinationStatus.QUEUED, errorCode: null, errorMessage: null },
    });

    await QueueManager.addPublishingJob(newJob.id, 0);

    res.json({ data: { message: 'Retry job queued for destination.', job: newJob } });
  } catch (err) {
    next(err);
  }
});

// DELETE /posts/:id
router.delete('/posts/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const post = await prisma.post.findFirst({
      where: { id: req.params.id, userId },
    });

    if (!post) {
      throw new AppError('NOT_FOUND', 'Post not found.', 404);
    }

    await prisma.post.delete({ where: { id: post.id } });

    res.json({ data: { message: 'Post removed successfully.' } });
  } catch (err) {
    next(err);
  }
});

export default router;
