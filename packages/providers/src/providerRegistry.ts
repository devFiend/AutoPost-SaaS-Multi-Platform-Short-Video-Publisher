import { SocialProvider, PlatformProvider } from '@autopost/shared';
import { YouTubeProvider } from './youtubeAdapter.js';
import { FacebookProvider, InstagramProvider } from './metaAdapter.js';
import { TikTokProvider } from './tiktokAdapter.js';

export class ProviderRegistry {
  private static providers: Map<PlatformProvider, SocialProvider> = new Map();

  public static initialize(): void {
    if (this.providers.size > 0) return;
    this.register(new YouTubeProvider());
    this.register(new FacebookProvider());
    this.register(new InstagramProvider());
    this.register(new TikTokProvider());
  }

  public static register(provider: SocialProvider): void {
    this.providers.set(provider.platform, provider);
  }

  public static get(platform: PlatformProvider): SocialProvider {
    this.initialize();
    const provider = this.providers.get(platform);
    if (!provider) {
      throw new Error(`Unsupported social platform provider: ${platform}`);
    }
    return provider;
  }
}
