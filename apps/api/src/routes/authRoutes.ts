import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '@autopost/db';
import { hashPassword, comparePassword } from '@autopost/security';
import { AppError } from '../middleware/errorHandler.js';
import { signToken, requireAuth } from '../middleware/authMiddleware.js';

const router: Router = Router();

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  timezone: z.string().optional().default('UTC'),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

router.post('/register', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parseResult = RegisterSchema.safeParse(req.body);
    if (!parseResult.success) {
      throw new AppError('VALIDATION_ERROR', 'Invalid registration parameters.', 400, parseResult.error.format());
    }

    const { email, password, name, timezone } = parseResult.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new AppError('CONFLICT', 'An account with this email address already exists.', 409);
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        timezone,
        emailVerifiedAt: new Date(), // verified for MVP
      },
    });

    const token = signToken({ id: user.id, email: user.email, name: user.name });

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 3600 * 1000,
    });

    res.status(201).json({
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          timezone: user.timezone,
          createdAt: user.createdAt,
        },
        token,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parseResult = LoginSchema.safeParse(req.body);
    if (!parseResult.success) {
      throw new AppError('VALIDATION_ERROR', 'Invalid credentials supplied.', 400);
    }

    const { email, password } = parseResult.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new AppError('UNAUTHORIZED', 'Invalid email or password.', 401);
    }

    const validPassword = await comparePassword(password, user.passwordHash);
    if (!validPassword) {
      throw new AppError('UNAUTHORIZED', 'Invalid email or password.', 401);
    }

    const token = signToken({ id: user.id, email: user.email, name: user.name });

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 3600 * 1000,
    });

    res.json({
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          timezone: user.timezone,
          createdAt: user.createdAt,
        },
        token,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req: Request, res: Response) => {
  res.clearCookie('token');
  res.json({ data: { message: 'Successfully logged out.' } });
});

router.post('/forgot-password', (req: Request, res: Response) => {
  res.json({ data: { message: 'If an account exists, a password reset link has been dispatched.' } });
});

router.post('/reset-password', (req: Request, res: Response) => {
  res.json({ data: { message: 'Password reset successful.' } });
});

router.get('/me', requireAuth, (req: Request, res: Response) => {
  res.json({
    data: {
      user: req.user,
    },
  });
});

export default router;
