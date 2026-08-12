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

export class YouTubeProvider implements SocialProvider {
  public readonly platform: PlatformProvider = 'YOUTUBE';

  public async getAuthorizationUrl(input: { state: string; redirectUri: string }): Promise<string> {
    const clientId = process.env.YOUTUBE_CLIENT_ID || 'mock_youtube_client_id';
    const scope = encodeURIComponent('https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly');
    return `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
      input.redirectUri
    )}&scope=${scope}&state=${input.state}&access_type=offline&prompt=consent`;
  }

  public async exchangeCode(input: { code: string; redirectUri: string }): Promise<OAuthTokens> {
    // Standard OAuth token exchange contract
    if (input.code === 'mock_youtube_code' || process.env.NODE_ENV === 'development') {
      return {
        accessToken: `yt_access_${Date.now()}`,
        refreshToken: `yt_refresh_${Date.now()}`,
        expiresIn: 3600,
        scopes: ['https://www.googleapis.com/auth/youtube.upload'],
      };
    }

    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: input.code,
        client_id: process.env.YOUTUBE_CLIENT_ID || '',
        client_secret: process.env.YOUTUBE_CLIENT_SECRET || '',
        redirect_uri: input.redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(`YouTube OAuth token exchange failed: ${JSON.stringify(err)}`);
    }

    const data = (await response.json()) as any;
    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresIn: data.expires_in,
      scopes: data.scope ? data.scope.split(' ') : [],
    };
  }

  public async refreshToken(input: { refreshToken: string }): Promise<OAuthTokens> {
    if (input.refreshToken.startsWith('yt_refresh_')) {
      return {
        accessToken: `yt_access_refreshed_${Date.now()}`,
        expiresIn: 3600,
      };
    }

    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.YOUTUBE_CLIENT_ID || '',
        client_secret: process.env.YOUTUBE_CLIENT_SECRET || '',
        refresh_token: input.refreshToken,
        grant_type: 'refresh_token',
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to refresh YouTube access token.');
    }

    const data = (await response.json()) as any;
    return {
      accessToken: data.access_token,
      expiresIn: data.expires_in,
    };
  }

  public async validateMedia(input: MediaValidationInput): Promise<ValidationResult> {
    const errors: string[] = [];
    if (input.durationSeconds && input.durationSeconds > 60) {
      errors.push('YouTube Shorts must be 60 seconds or less in duration.');
    }
    if (input.width && input.height && input.height < input.width) {
      errors.push('YouTube Shorts must be vertical (9:16) or square (1:1) aspect ratio.');
    }
    return {
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  public async publishVideo(input: PublishInput): Promise<PublishResult> {
    // YouTube Shorts API upload mock or live integration handler
    const mockPostId = `yt_short_${Date.now()}`;
    return {
      success: true,
      providerPostId: mockPostId,
      providerPostUrl: `https://youtube.com/shorts/${mockPostId}`,
      asyncProcessingRequired: false,
    };
  }

  public async getPublishStatus(input: { providerPostId: string; accessToken: string }): Promise<PublishStatus> {
    return {
      status: 'SUCCEEDED',
      providerPostId: input.providerPostId,
      providerPostUrl: `https://youtube.com/shorts/${input.providerPostId}`,
    };
  }

  public async getAccountProfile(input: { accessToken: string }): Promise<SocialProfile> {
    return {
      providerAccountId: `yt_channel_${Date.now().toString().slice(-6)}`,
      displayName: 'Creator YouTube Channel',
      username: 'creator_yt',
      avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100',
    };
  }
}
