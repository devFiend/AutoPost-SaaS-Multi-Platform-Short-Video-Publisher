import { Request, Response, NextFunction } from 'express';
import { ApiErrorResponse, ErrorCode } from '@autopost/shared';

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly details?: any;

  constructor(code: ErrorCode, message: string, statusCode: number = 400, details?: any) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const requestId = (req.headers['x-request-id'] as string) || `req_${Date.now()}`;
  
  if (err instanceof AppError) {
    const errorPayload: ApiErrorResponse = {
      error: {
        code: err.code,
        message: err.message,
        requestId,
        details: err.details,
      },
    };
    res.status(err.statusCode).json(errorPayload);
    return;
  }

  console.error('[Unhandled Error]', err);

  const defaultPayload: ApiErrorResponse = {
    error: {
      code: 'INTERNAL_ERROR',
      message: err.message || 'An unexpected internal error occurred.',
      requestId,
    },
  };
  res.status(500).json(defaultPayload);
}
