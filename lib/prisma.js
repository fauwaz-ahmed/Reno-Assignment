import { PrismaClient } from '@prisma/client';

const globalForPrisma = global;

// In Prisma 7, the key is 'datasource' (singular)
export const prisma = globalForPrisma.prisma || new PrismaClient({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;