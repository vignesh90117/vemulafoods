import { PrismaClient } from '@prisma/client';
import { mockDb } from './mockDb';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// Initialize Prisma client only if DATABASE_URL is defined
let prismaClient: any = null;

if (typeof window === 'undefined') {
  const dbUrl = process.env.DATABASE_URL || '';
  const isPlaceholder = dbUrl.includes('hostname') || dbUrl.includes('username:password');
  
  if (dbUrl.trim() !== '' && !isPlaceholder) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = new PrismaClient();
    }
    prismaClient = globalForPrisma.prisma;
  }
}

// Select active database client based on environment configuration
export const db: any = (prismaClient) ? prismaClient : mockDb;


export default db;
