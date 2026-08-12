import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import { Worker } from 'bullmq';
import { redisConnection, QUEUE_NAMES } from '@autopost/queue';
import { processMediaJob } from './processors/mediaProcessor.js';
import { processPublishingJob } from './processors/publishingProcessor.js';

dotenv.config();

console.log('⚡ Starting AutoPost Worker Service...');

const mediaWorker = new Worker(
  QUEUE_NAMES.MEDIA_PROCESSING,
  async (job) => {
    await processMediaJob(job.data);
  },
  { connection: redisConnection, concurrency: 2 }
);

const publishingWorker = new Worker(
  QUEUE_NAMES.PUBLISHING,
  async (job) => {
    await processPublishingJob(job.data);
  },
  { connection: redisConnection, concurrency: 5 }
);

mediaWorker.on('completed', (job) => {
  console.log(`[Worker] Media job ${job.id} completed.`);
});

publishingWorker.on('completed', (job) => {
  console.log(`[Worker] Publishing job ${job.id} completed.`);
});

mediaWorker.on('failed', (job, err) => {
  console.error(`[Worker] Media job ${job?.id} failed:`, err.message);
});

publishingWorker.on('failed', (job, err) => {
  console.error(`[Worker] Publishing job ${job?.id} failed:`, err.message);
});
