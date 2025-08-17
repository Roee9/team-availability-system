import { Router, Request, Response } from 'express';
import { updateStatus } from '../services/status.service';
import { statusUpdateSchema, badRequest } from '../lib/validations';

const router = Router();

router.patch('/', async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required',
        },
      });
    }

    const validatedData = statusUpdateSchema.parse(req.body);
    const { status } = validatedData;

    const result = await updateStatus(req.user.id, status);
    res.json(result);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json(badRequest(error.message));
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 