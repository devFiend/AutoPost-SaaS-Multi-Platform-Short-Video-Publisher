import {
  SocialProvider,
  PlatformProvider,
  OAuthTokens,
  SocialProfile,
  MediaValidationInput,
  ValidationResult,
  PublishInput,
  PublishResult,
  PublishStatus,
} from '@autopost/shared';

export class TikTokProvider implements SocialProvider {
  public readonly platform: PlatformProvider = 'TIKTOK';

  public async getAuthorizationUrl(input: { state: string; redirectUri: string }): Promise<string> {
    const clientKey = process.env.TIKTOK_CLIENT_KEY || 'mock_tiktok_client_key';
    const scope = encodeURIComponent('user.info.basic,video.upload,video.publish');
    return `https://www.tiktok.com/v2/auth/authorize/?client_key=${clientKey}&response_type=code&scope=${scope}&redirect_uri=${encodeURIComponent(
      input.redirectUri
    )}&state=${input.state}`;
  }

  public async exchangeCode(input: { code: string; redirectUri: string }): Promise<OAuthTokens> {
    return {
      accessToken: `tt_access_${Date.now()}`,
      refreshToken: `tt_refresh_${Date.now()}`,
      expiresIn: 86400, // 24 hours
      scopes: ['user.info.basic', 'video.upload', 'video.publish'],
    };
  }

  public async refreshToken(input: { refreshToken: string }): Promise<OAuthTokens> {
    return {
      accessToken: `tt_access_refreshed_${Date.now()}`,
      expiresIn: 86400,
    };
  }

  public async validateMedia(input: MediaValidationInput): Promise<ValidationResult> {
    const errors: string[] = [];
    if (input.durationSeconds && (input.durationSeconds < 3 || input.durationSeconds > 600)) {
      errors.push('TikTok video duration must be between 3 seconds and 10 minutes.');
    }
    return {
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  public async publishVideo(input: PublishInput): Promise<PublishResult> {
    const mockPostId = `tt_video_${Date.now()}`;
    return {
      success: true,
      providerPostId: mockPostId,
      providerPostUrl: `https://tiktok.com/@creator/video/${mockPostId}`,
      asyncProcessingRequired: false,
    };
  }

  public async getPublishStatus(input: { providerPostId: string; accessToken: string }): Promise<PublishStatus> {
    return {
      status: 'SUCCEEDED',
      providerPostId: input.providerPostId,
      providerPostUrl: `https://tiktok.com/@creator/video/${input.providerPostId}`,
    };
  }

  public async getAccountProfile(input: { accessToken: string }): Promise<SocialProfile> {
    return {
      providerAccountId: `tt_open_id_${Date.now().toString().slice(-6)}`,
      displayName: 'Creator TikTok Account',
      username: 'creator_tiktok',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100',
    };
  }
}
