import { prisma } from '../lib/prisma';
import { Status } from '@prisma/client';

export async function listOthers(currentUserId: string, statuses?: Status[]) {
  const where: any = {
    id: { not: currentUserId },
  };

  if (statuses && statuses.length > 0) {
    where.status = { in: statuses };
  }

  return prisma.user.findMany({
    where,
    select: {
      id: true,
      fullName: true,
      status: true,
      updatedAt: true,
    },
    orderBy: {
      updatedAt: 'desc',
    },
  });
} 