import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import db from './db/dbClient';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const envAdminEmail = process.env.ADMIN_EMAIL || 'admin@vemulafoods.com';
        const envAdminPassword = process.env.ADMIN_PASSWORD || 'VemulaAdmin2026!';

        // Check against environment-defined administrator credentials
        if (credentials.email === envAdminEmail && credentials.password === envAdminPassword) {
          return {
            id: 'admin-1',
            name: 'Vemula Admin',
            email: envAdminEmail,
            role: 'ADMIN',
          };
        }

        // Fallback to database query (supports both Prisma and Local JSON fallback)
        try {
          const user = await db.user.findUnique({
            where: { email: credentials.email },
          });

          // In real production, hash comparisons are performed; here we support direct comparison
          // for testing simplicity and instant local database functionality
          if (user && user.password === credentials.password) {
            return {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
            };
          }
        } catch (error) {
          console.error('Error verifying user credentials:', error);
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  secret: process.env.NEXTAUTH_SECRET || 'vemula_foods_super_secret_session_key_2026_antigravity',
};
