import * as dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { execa } from 'execa';

// Load test environment variables
dotenv.config({ path: '.env.test' });

// Ensure we're using test environment
process.env.NODE_ENV = 'test';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
});

export async function setup() {
  // Run migrations against test DB
  await execa('npx', ['prisma', 'migrate', 'deploy'], { stdio: 'inherit' });

  // Clean and seed a known user
  await prisma.user.deleteMany();
  const hash = await bcrypt.hash('pass1234', 10);
  await prisma.user.upsert({
    where: { username: 'roee' },
    update: {},
    create: {
      username: 'roee',
      fullName: 'Roee',
      password: hash,
      status: 'Working',
    },
  });
}

export async function teardown() {
  await prisma.$disconnect();
}

beforeAll(async () => { await setup(); });
afterAll(async () => { await teardown(); });
