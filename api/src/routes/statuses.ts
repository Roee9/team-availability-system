import { Router, Request, Response } from 'express';
import { listOthers } from '../services/team.service';
import { statusesQuerySchema, badRequest } from '../lib/validations';
import { Status } from '@prisma/client';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required',
        },
      });
    }

    const validatedQuery = statusesQuerySchema.parse(req.query);
    let statuses: Status[] | undefined;

    if (validatedQuery.status) {
      const statusArray = validatedQuery.status.split(',');
      statuses = statusArray.filter((status): status is Status => 
        ['Working', 'WorkingRemotely', 'OnVacation', 'BusinessTrip'].includes(status)
      );
    }

    const users = await listOthers(req.user.id, statuses);
    res.json(users);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json(badRequest(error.message));
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 