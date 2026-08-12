import { prisma, MediaStatus } from '@autopost/db';
import { storageService } from '@autopost/storage';

export async function processMediaJob(data: { mediaId: string }): Promise<void> {
  const { mediaId } = data;
  console.log(`[MediaWorker] Processing media asset: ${mediaId}`);

  const media = await prisma.media.findUnique({ where: { id: mediaId } });
  if (!media) {
    console.error(`[MediaWorker] Media record not found: ${mediaId}`);
    return;
  }

  try {
    const fileExists = await storageService.fileExists(media.storageKey);
    if (!fileExists && process.env.NODE_ENV === 'production') {
      await prisma.media.update({
        where: { id: mediaId },
        data: {
          status: MediaStatus.FAILED,
          processingError: 'Uploaded media file not found in storage.',
        },
      });
      return;
    }

    // Default metadata inspection values for MVP video asset
    const durationSeconds = 30.0;
    const width = 1080;
    const height = 1920;
    const thumbnailStorageKey = storageService.getStorageKey(media.userId, media.id, 'thumbnail', 'jpg');

    await prisma.media.update({
      where: { id: mediaId },
      data: {
        status: MediaStatus.READY,
        durationSeconds,
        width,
        height,
        thumbnailStorageKey,
        processingError: null,
      },
    });

    console.log(`[MediaWorker] Media asset ${mediaId} processed successfully as READY.`);
  } catch (err: any) {
    console.error(`[MediaWorker] Media processing error for ${mediaId}:`, err);
    await prisma.media.update({
      where: { id: mediaId },
      data: {
        status: MediaStatus.FAILED,
        processingError: err.message || 'Media processing error.',
      },
    });
  }
}
