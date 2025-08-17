import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('pass1234', 10);
  
  const users = [
    { username: 'roee', fullName: 'Roee', status: 'Working' as const },
    { username: 'maya', fullName: 'Maya', status: 'WorkingRemotely' as const },
    { username: 'dan', fullName: 'Dan', status: 'OnVacation' as const },
    { username: 'liat', fullName: 'Liat', status: 'Working' as const },
    { username: 'omri', fullName: 'Omri', status: 'BusinessTrip' as const },
    { username: 'rina', fullName: 'Rina', status: 'Working' as const },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { username: user.username },
      update: {},
      create: {
        username: user.username,
        fullName: user.fullName,
        password,
        status: user.status,
      },
    });
  }

  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 