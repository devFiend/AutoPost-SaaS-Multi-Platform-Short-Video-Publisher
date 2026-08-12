export type ErrorCode =
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'MEDIA_NOT_READY'
  | 'MEDIA_INVALID'
  | 'SOCIAL_ACCOUNT_EXPIRED'
  | 'PROVIDER_AUTH_ERROR'
  | 'PROVIDER_RATE_LIMIT'
  | 'PROVIDER_VALIDATION_ERROR'
  | 'PUBLISHING_FAILED'
  | 'JOB_NOT_RETRYABLE'
  | 'CONFLICT'
  | 'INTERNAL_ERROR';

export interface ApiResponse<T = any> {
  data: T;
  meta?: Record<string, any>;
}

export interface ApiErrorResponse {
  error: {
    code: ErrorCode;
    message: string;
    requestId?: string;
    details?: any;
  };
}

export type PlatformProvider = 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK' | 'YOUTUBE';

export interface CreatePostDestinationInput {
  socialAccountId: string;
  caption: string;
  title?: string;
  hashtags?: string[];
}

export interface CreatePostInput {
  mediaId: string;
  baseCaption: string;
  scheduledAt?: string; // ISO string
  timezone?: string;
  destinations: CreatePostDestinationInput[];
}

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  timezone: string;
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SocialAccountDTO {
  id: string;
  userId: string;
  provider: PlatformProvider;
  providerAccountId: string;
  displayName: string;
  username: string | null;
  status: string;
  tokenExpiresAt: string | null;
  scopes: string[];
  createdAt: string;
  updatedAt: string;
}
