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

export class FacebookProvider implements SocialProvider {
  public readonly platform: PlatformProvider = 'FACEBOOK';

  public async getAuthorizationUrl(input: { state: string; redirectUri: string }): Promise<string> {
    const appId = process.env.META_APP_ID || 'mock_meta_app_id';
    const scope = encodeURIComponent('pages_show_list,pages_read_engagement,pages_manage_posts,publish_video');
    return `https://www.facebook.com/v19.0/dialog/oauth?client_id=${appId}&redirect_uri=${encodeURIComponent(
      input.redirectUri
    )}&state=${input.state}&scope=${scope}`;
  }

  public async exchangeCode(input: { code: string; redirectUri: string }): Promise<OAuthTokens> {
    return {
      accessToken: `fb_page_access_${Date.now()}`,
      expiresIn: 5184000, // 60 days
      scopes: ['pages_manage_posts', 'publish_video'],
    };
  }

  public async refreshToken(input: { refreshToken: string }): Promise<OAuthTokens> {
    return {
      accessToken: `fb_page_access_refreshed_${Date.now()}`,
      expiresIn: 5184000,
    };
  }

  public async validateMedia(input: MediaValidationInput): Promise<ValidationResult> {
    const errors: string[] = [];
    if (input.durationSeconds && input.durationSeconds > 90) {
      errors.push('Facebook Reels must be 90 seconds or less in duration.');
    }
    return {
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  public async publishVideo(input: PublishInput): Promise<PublishResult> {
    const mockPostId = `fb_reel_${Date.now()}`;
    return {
      success: true,
      providerPostId: mockPostId,
      providerPostUrl: `https://facebook.com/reel/${mockPostId}`,
      asyncProcessingRequired: false,
    };
  }

  public async getPublishStatus(input: { providerPostId: string; accessToken: string }): Promise<PublishStatus> {
    return {
      status: 'SUCCEEDED',
      providerPostId: input.providerPostId,
      providerPostUrl: `https://facebook.com/reel/${input.providerPostId}`,
    };
  }

  public async getAccountProfile(input: { accessToken: string }): Promise<SocialProfile> {
    return {
      providerAccountId: `fb_page_${Date.now().toString().slice(-6)}`,
      displayName: 'Official Facebook Page',
      username: 'creator_fb_page',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100',
    };
  }
}

export class InstagramProvider implements SocialProvider {
  public readonly platform: PlatformProvider = 'INSTAGRAM';

  public async getAuthorizationUrl(input: { state: string; redirectUri: string }): Promise<string> {
    const appId = process.env.META_APP_ID || 'mock_meta_app_id';
    const scope = encodeURIComponent('instagram_basic,instagram_content_publish');
    return `https://www.facebook.com/v19.0/dialog/oauth?client_id=${appId}&redirect_uri=${encodeURIComponent(
      input.redirectUri
    )}&state=${input.state}&scope=${scope}`;
  }

  public async exchangeCode(input: { code: string; redirectUri: string }): Promise<OAuthTokens> {
    return {
      accessToken: `ig_access_${Date.now()}`,
      expiresIn: 5184000,
      scopes: ['instagram_basic', 'instagram_content_publish'],
    };
  }

  public async refreshToken(input: { refreshToken: string }): Promise<OAuthTokens> {
    return {
      accessToken: `ig_access_refreshed_${Date.now()}`,
      expiresIn: 5184000,
    };
  }

  public async validateMedia(input: MediaValidationInput): Promise<ValidationResult> {
    const errors: string[] = [];
    if (input.durationSeconds && input.durationSeconds > 90) {
      errors.push('Instagram Reels must be 90 seconds or less.');
    }
    return {
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  public async publishVideo(input: PublishInput): Promise<PublishResult> {
    const mockPostId = `ig_reel_${Date.now()}`;
    return {
      success: true,
      providerPostId: mockPostId,
      providerPostUrl: `https://instagram.com/reel/${mockPostId}`,
      asyncProcessingRequired: false,
    };
  }

  public async getPublishStatus(input: { providerPostId: string; accessToken: string }): Promise<PublishStatus> {
    return {
      status: 'SUCCEEDED',
      providerPostId: input.providerPostId,
      providerPostUrl: `https://instagram.com/reel/${input.providerPostId}`,
    };
  }

  public async getAccountProfile(input: { accessToken: string }): Promise<SocialProfile> {
    return {
      providerAccountId: `ig_user_${Date.now().toString().slice(-6)}`,
      displayName: 'Creator Instagram Account',
      username: 'creator_ig',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100',
    };
  }
}
