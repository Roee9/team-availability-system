import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../lib/jwt';
import { prisma } from '../lib/prisma';

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies.auth;

  if (!token) {
    return res.status(401).json({
      error: {
        code: 'UNAUTHORIZED',
        message: 'Authentication required',
      },
    });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({
      error: {
        code: 'UNAUTHORIZED',
        message: 'Invalid or expired token',
      },
    });
  }

  // Load minimal user data to attach to request
  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: { id: true, username: true },
  });

  if (!user) {
    return res.status(401).json({
      error: {
        code: 'UNAUTHORIZED',
        message: 'User not found',
      },
    });
  }

  req.user = user;
  next();
} 