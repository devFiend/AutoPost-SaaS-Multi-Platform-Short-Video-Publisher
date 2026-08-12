import { PlatformProvider } from './types.js';

export interface OAuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
  tokenType?: string;
  scopes?: string[];
}

export interface SocialProfile {
  providerAccountId: string;
  displayName: string;
  username?: string;
  avatarUrl?: string;
}

export interface MediaValidationInput {
  filePathOrUrl: string;
  mimeType: string;
  fileSizeBytes: number;
  durationSeconds?: number;
  width?: number;
  height?: number;
}

export interface ValidationResult {
  valid: boolean;
  errors?: string[];
}

export interface PublishInput {
  accessToken: string;
  videoPathOrUrl: string;
  caption: string;
  title?: string;
  hashtags?: string[];
  thumbnailPathOrUrl?: string;
  idempotencyKey: string;
}

export interface PublishResult {
  success: boolean;
  providerPostId?: string;
  providerPostUrl?: string;
  asyncProcessingRequired?: boolean;
  errorCode?: string;
  errorMessage?: string;
}

export interface PublishStatus {
  status: 'PROCESSING' | 'SUCCEEDED' | 'FAILED';
  providerPostId?: string;
  providerPostUrl?: string;
  errorMessage?: string;
}

export interface SocialProvider {
  platform: PlatformProvider;

  getAuthorizationUrl(input: { state: string; redirectUri: string }): Promise<string>;

  exchangeCode(input: { code: string; redirectUri: string }): Promise<OAuthTokens>;

  refreshToken(input: { refreshToken: string }): Promise<OAuthTokens>;

  revoke?(input: { accessToken: string }): Promise<void>;

  validateMedia(input: MediaValidationInput): Promise<ValidationResult>;

  publishVideo(input: PublishInput): Promise<PublishResult>;

  getPublishStatus?(input: { providerPostId: string; accessToken: string }): Promise<PublishStatus>;

  getAccountProfile(input: { accessToken: string }): Promise<SocialProfile>;
}
