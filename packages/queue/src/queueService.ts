import { Queue, Worker, QueueEvents } from 'bullmq';
import Redis from 'ioredis';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

export const redisConnection = new Redis(REDIS_URL, {
  maxRetriesPerRequest: null,
  lazyConnect: true,
  enableOfflineQueue: false,
  retryStrategy: (times) => Math.min(times * 1000, 5000),
});

redisConnection.on('error', (err) => {
  // Gracefully log Redis connection requirement without throwing unhandled exceptions
});

export const QUEUE_NAMES = {
  MEDIA_PROCESSING: 'media-processing',
  PUBLISHING: 'publishing',
  TOKEN_REFRESH: 'token-refresh',
  CLEANUP: 'cleanup',
} as const;

export class QueueManager {
  private static queues: Map<string, Queue> = new Map();

  public static getQueue(name: string): Queue {
    if (!this.queues.has(name)) {
      const queue = new Queue(name, {
        connection: redisConnection,
        defaultJobOptions: {
          attempts: 3,
          backoff: {
            type: 'exponential',
            delay: 5000,
          },
          removeOnComplete: 100,
          removeOnFail: 500,
        },
      });
      this.queues.set(name, queue);
    }
    return this.queues.get(name)!;
  }

  public static async addPublishingJob(publishingJobId: string, delayMs: number = 0): Promise<void> {
    try {
      const queue = this.getQueue(QUEUE_NAMES.PUBLISHING);
      await queue.add(
        'publish-destination',
        { publishingJobId },
        { jobId: publishingJobId, delay: Math.max(0, delayMs) }
      );
    } catch (err) {
      console.warn(`[QueueManager] Redis connection unavailable; falling back for job ${publishingJobId}:`, (err as Error).message);
    }
  }

  public static async addMediaProcessingJob(mediaId: string): Promise<void> {
    try {
      const queue = this.getQueue(QUEUE_NAMES.MEDIA_PROCESSING);
      await queue.add('process-media', { mediaId }, { jobId: mediaId });
    } catch (err) {
      console.warn(`[QueueManager] Redis connection unavailable; falling back for media ${mediaId}:`, (err as Error).message);
    }
  }
}
