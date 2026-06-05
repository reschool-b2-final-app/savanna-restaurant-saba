// lib/prisma.ts
import { PrismaClient } from '@prisma/client';
 
// Singleton pattern - ერთი instance მთელ app-ში
// Development-ში Hot Reload-ისას ბევრი connection არ გაიხსნას
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};
 
export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();
 
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

