import { Router, Request, Response } from 'express';
import { checkCredentials } from '../services/auth.service';
import { signToken } from '../lib/jwt';
import { loginSchema, badRequest } from '../lib/validations';

const router = Router();

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
};

router.post('/login', async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const { username, password } = validatedData;

    const user = await checkCredentials(username, password);
    if (!user) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Invalid credentials',
        },
      });
    }

    const token = signToken(user.id);
    res.cookie('auth', token, cookieOptions);

    res.json({
      id: user.id,
      username: user.username,
      fullName: user.fullName,
      status: user.status,
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json(badRequest(error.message));
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/logout', (req: Request, res: Response) => {
  res.clearCookie('auth', cookieOptions);
  res.status(204).send();
});

export default router; 