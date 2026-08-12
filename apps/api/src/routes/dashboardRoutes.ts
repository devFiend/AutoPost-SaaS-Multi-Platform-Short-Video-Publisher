import { Router, Request, Response, NextFunction } from 'express';
import { prisma, PostStatus, DestinationStatus } from '@autopost/db';
import { requireAuth } from '../middleware/authMiddleware.js';

const router: Router = Router();

// GET /dashboard/summary
router.get('/dashboard/summary', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;

    const [connectedAccounts, scheduledPosts, totalPosts, successfulPosts, failedPosts] = await Promise.all([
      prisma.socialAccount.count({ where: { userId, status: 'ACTIVE' } }),
      prisma.post.count({ where: { userId, status: PostStatus.SCHEDULED } }),
      prisma.post.count({ where: { userId } }),
      prisma.postDestination.count({
        where: { post: { userId }, status: DestinationStatus.SUCCEEDED },
      }),
      prisma.postDestination.count({
        where: { post: { userId }, status: DestinationStatus.FAILED },
      }),
    ]);

    res.json({
      data: {
        connectedAccounts,
        scheduledPosts,
        totalPosts,
        successfulPosts,
        failedPosts,
        successRate: totalPosts > 0 ? Math.round((successfulPosts / (successfulPosts + failedPosts || 1)) * 100) : 100,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /dashboard/recent-posts
router.get('/dashboard/recent-posts', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const posts = await prisma.post.findMany({
      where: { userId },
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        media: true,
        destinations: {
          include: {
            socialAccount: {
              select: { id: true, provider: true, displayName: true, username: true },
            },
          },
        },
      },
    });

    res.json({ data: posts });
  } catch (err) {
    next(err);
  }
});

export default router;
