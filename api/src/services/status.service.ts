import { prisma } from '../lib/prisma';
import { Status } from '@prisma/client';

export async function updateStatus(userId: string, status: Status) {
  return prisma.user.update({
    where: { id: userId },
    data: { status },
    select: {
      status: true,
      updatedAt: true,
    },
  });
} 