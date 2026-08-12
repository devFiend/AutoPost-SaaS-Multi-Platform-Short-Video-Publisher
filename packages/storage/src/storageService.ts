import fs from 'node:fs';
import path from 'node:path';

export interface UploadSessionResult {
  mediaId: string;
  uploadUrl: string;
  storageKey: string;
  expiresAt: string;
}

export class StorageService {
  private localDir: string;
  private driver: 'local' | 's3';

  constructor() {
    this.driver = (process.env.STORAGE_DRIVER as 'local' | 's3') || 'local';
    this.localDir = path.resolve(process.cwd(), process.env.STORAGE_LOCAL_DIR || './uploads');

    if (this.driver === 'local') {
      if (!fs.existsSync(this.localDir)) {
        fs.mkdirSync(this.localDir, { recursive: true });
      }
    }
  }

  public getStorageKey(userId: string, mediaId: string, type: 'original' | 'processed' | 'thumbnail', extension: string = 'mp4'): string {
    return `users/${userId}/media/${mediaId}/${type}.${extension}`;
  }

  public async generateUploadSession(userId: string, mediaId: string, originalFileName: string): Promise<UploadSessionResult> {
    const ext = path.extname(originalFileName).replace('.', '') || 'mp4';
    const storageKey = this.getStorageKey(userId, mediaId, 'original', ext);
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString(); // 30 mins

    if (this.driver === 'local') {
      const fullPath = path.join(this.localDir, storageKey);
      const targetDir = path.dirname(fullPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const baseUrl = process.env.API_URL || 'http://localhost:4000';
      const uploadUrl = `${baseUrl}/api/v1/media/upload-direct?storageKey=${encodeURIComponent(storageKey)}`;

      return {
        mediaId,
        uploadUrl,
        storageKey,
        expiresAt,
      };
    }

    // Fallback/Mock S3 signed URL if driver is S3
    const uploadUrl = `https://${process.env.S3_BUCKET}.s3.${process.env.S3_REGION}.amazonaws.com/${storageKey}?signature=mock_signed_url`;

    return {
      mediaId,
      uploadUrl,
      storageKey,
      expiresAt,
    };
  }

  public getAbsolutePath(storageKey: string): string {
    return path.join(this.localDir, storageKey);
  }

  public async fileExists(storageKey: string): Promise<boolean> {
    if (this.driver === 'local') {
      const fullPath = this.getAbsolutePath(storageKey);
      return fs.existsSync(fullPath);
    }
    return true;
  }
}

export const storageService = new StorageService();
