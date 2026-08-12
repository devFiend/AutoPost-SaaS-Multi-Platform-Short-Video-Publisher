import { Router, Request, Response, NextFunction } from 'express';
import { prisma, Provider, ConnectionStatus } from '@autopost/db';
import { ProviderRegistry } from '@autopost/providers';
import { encryptToken } from '@autopost/security';
import { PlatformProvider } from '@autopost/shared';
import { requireAuth } from '../middleware/authMiddleware.js';
import { AppError } from '../middleware/errorHandler.js';

const router: Router = Router();

// GET /social-accounts
router.get('/social-accounts', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const accounts = await prisma.socialAccount.findMany({
      where: { userId },
      select: {
        id: true,
        userId: true,
        provider: true,
        providerAccountId: true,
        displayName: true,
        username: true,
        status: true,
        scopes: true,
        tokenExpiresAt: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ data: accounts });
  } catch (err) {
    next(err);
  }
});

// GET /social-accounts/:id
router.get('/social-accounts/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const account = await prisma.socialAccount.findFirst({
      where: { id: req.params.id, userId },
      select: {
        id: true,
        userId: true,
        provider: true,
        providerAccountId: true,
        displayName: true,
        username: true,
        status: true,
        scopes: true,
        tokenExpiresAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!account) {
      throw new AppError('NOT_FOUND', 'Social account not found.', 404);
    }

    res.json({ data: account });
  } catch (err) {
    next(err);
  }
});

// DELETE /social-accounts/:id
router.delete('/social-accounts/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const account = await prisma.socialAccount.findFirst({
      where: { id: req.params.id, userId },
    });

    if (!account) {
      throw new AppError('NOT_FOUND', 'Social account not found.', 404);
    }

    await prisma.socialAccount.delete({ where: { id: account.id } });

    res.json({ data: { message: 'Social account disconnected successfully.' } });
  } catch (err) {
    next(err);
  }
});

// GET /oauth/:provider/start
router.get('/oauth/:provider/start', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const providerParam = req.params.provider.toUpperCase() as PlatformProvider;
    const providerAdapter = ProviderRegistry.get(providerParam);

    const redirectUri = `${process.env.API_URL || 'http://localhost:4000'}/api/v1/oauth/${req.params.provider}/callback`;
    const statePayload = Buffer.from(JSON.stringify({ userId: req.user!.id, provider: providerParam, ts: Date.now() })).toString('base64');

    const authUrl = await providerAdapter.getAuthorizationUrl({
      state: statePayload,
      redirectUri,
    });

    res.json({ data: { url: authUrl, state: statePayload } });
  } catch (err) {
    next(err);
  }
});

// GET /oauth/:provider/callback
router.get('/oauth/:provider/callback', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code, state } = req.query as { code?: string; state?: string };
    const providerParam = req.params.provider.toUpperCase() as PlatformProvider;

    if (!code || !state) {
      throw new AppError('VALIDATION_ERROR', 'Authorization code and state are required.', 400);
    }

    let decodedState: { userId: string; provider: string };
    try {
      decodedState = JSON.parse(Buffer.from(state, 'base64').toString('utf8'));
    } catch (e) {
      throw new AppError('VALIDATION_ERROR', 'Invalid OAuth state parameter.', 400);
    }

    const { userId } = decodedState;
    const providerAdapter = ProviderRegistry.get(providerParam);

    const redirectUri = `${process.env.API_URL || 'http://localhost:4000'}/api/v1/oauth/${req.params.provider}/callback`;

    // 1. Exchange authorization code for tokens
    const tokens = await providerAdapter.exchangeCode({ code, redirectUri });

    // 2. Fetch provider profile details
    const profile = await providerAdapter.getAccountProfile({ accessToken: tokens.accessToken });

    // 3. Encrypt sensitive tokens at rest
    const accessTokenEncrypted = encryptToken(tokens.accessToken);
    const refreshTokenEncrypted = tokens.refreshToken ? encryptToken(tokens.refreshToken) : null;
    const tokenExpiresAt = tokens.expiresIn ? new Date(Date.now() + tokens.expiresIn * 1000) : null;

    // 4. Create or update SocialAccount in DB
    const account = await prisma.socialAccount.upsert({
      where: {
        provider_providerAccountId: {
          provider: providerParam as Provider,
          providerAccountId: profile.providerAccountId,
        },
      },
      create: {
        userId,
        provider: providerParam as Provider,
        providerAccountId: profile.providerAccountId,
        displayName: profile.displayName,
        username: profile.username || null,
        accessTokenEncrypted,
        refreshTokenEncrypted,
        tokenExpiresAt,
        scopes: tokens.scopes || [],
        status: ConnectionStatus.ACTIVE,
      },
      update: {
        userId,
        displayName: profile.displayName,
        username: profile.username || null,
        accessTokenEncrypted,
        refreshTokenEncrypted,
        tokenExpiresAt,
        scopes: tokens.scopes || [],
        status: ConnectionStatus.ACTIVE,
      },
    });

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    res.redirect(`${frontendUrl}/accounts?connected=${account.provider}&status=success`);
  } catch (err) {
    next(err);
  }
});

export default router;
