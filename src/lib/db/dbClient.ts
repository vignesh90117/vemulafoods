import { PrismaClient } from '@prisma/client';
import { mockDb } from './mockDb';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// Initialize Prisma client only if DATABASE_URL is defined
let prismaClient: any = null;

if (typeof window === 'undefined') {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== '') {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = new PrismaClient();
    }
    prismaClient = globalForPrisma.prisma;
  }
}

// Select active database client based on environment configuration
// Cast to any to avoid minor typescript differences in complex Prisma typing
export const db: any = (prismaClient) ? prismaClient : mockDb;

export default db;
