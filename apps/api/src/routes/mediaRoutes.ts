import fs from 'node:fs';
import path from 'node:path';
import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma, MediaStatus } from '@autopost/db';
import { storageService } from '@autopost/storage';
import { QueueManager } from '@autopost/queue';
import { requireAuth } from '../middleware/authMiddleware.js';
import { AppError } from '../middleware/errorHandler.js';

const router: Router = Router();

const UploadSessionSchema = z.object({
  fileName: z.string().min(1),
  mimeType: z.string().min(1),
  fileSize: z.number().positive(),
});

// POST /media/upload-session
router.post('/media/upload-session', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parseResult = UploadSessionSchema.safeParse(req.body);
    if (!parseResult.success) {
      throw new AppError('VALIDATION_ERROR', 'File metadata validation failed.', 400);
    }

    const { fileName, mimeType, fileSize } = parseResult.data;
    const userId = req.user!.id;

    // Create media record in UPLOADING state
    const media = await prisma.media.create({
      data: {
        userId,
        originalFileName: fileName,
        storageKey: '', // populated by storage session
        mimeType,
        fileSize: BigInt(fileSize),
        status: MediaStatus.UPLOADING,
      },
    });

    const session = await storageService.generateUploadSession(userId, media.id, fileName);

    // Update media with generated storageKey
    await prisma.media.update({
      where: { id: media.id },
      data: { storageKey: session.storageKey },
    });

    res.status(201).json({
      data: {
        mediaId: media.id,
        uploadUrl: session.uploadUrl,
        expiresAt: session.expiresAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /media/upload-direct (local development file receiver)
router.post('/media/upload-direct', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { storageKey } = req.query as { storageKey?: string };
    if (!storageKey) {
      throw new AppError('VALIDATION_ERROR', 'storageKey query parameter is required.', 400);
    }

    const fullPath = storageService.getAbsolutePath(storageKey);
    const writeStream = fs.createWriteStream(fullPath);

    req.pipe(writeStream);

    writeStream.on('finish', () => {
      res.json({ data: { message: 'File received successfully.', storageKey } });
    });

    writeStream.on('error', (err) => {
      next(err);
    });
  } catch (err) {
    next(err);
  }
});

// POST /media/:id/complete
router.post('/media/:id/complete', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const media = await prisma.media.findFirst({
      where: { id: req.params.id, userId },
    });

    if (!media) {
      throw new AppError('NOT_FOUND', 'Media record not found.', 404);
    }

    // Move state to PROCESSING & queue background media worker task
    const updated = await prisma.media.update({
      where: { id: media.id },
      data: { status: MediaStatus.PROCESSING },
    });

    await QueueManager.addMediaProcessingJob(media.id);

    res.json({
      data: {
        id: updated.id,
        status: updated.status,
        message: 'Upload confirmed. Media validation & processing queued.',
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /media/:id
router.get('/media/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const media = await prisma.media.findFirst({
      where: { id: req.params.id, userId },
    });

    if (!media) {
      throw new AppError('NOT_FOUND', 'Media record not found.', 404);
    }

    res.json({
      data: {
        ...media,
        fileSize: media.fileSize.toString(),
      },
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /media/:id
router.delete('/media/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const media = await prisma.media.findFirst({
      where: { id: req.params.id, userId },
    });

    if (!media) {
      throw new AppError('NOT_FOUND', 'Media record not found.', 404);
    }

    await prisma.media.delete({ where: { id: media.id } });

    res.json({ data: { message: 'Media record removed successfully.' } });
  } catch (err) {
    next(err);
  }
});

export default router;
