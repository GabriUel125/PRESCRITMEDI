import NextAuth, { DefaultSession, User as NextAuthUser, Session } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import CredentialsProvider from 'next-auth/providers/credentials';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import type { AuthOptions } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      specialty?: string | null;
      birthDate?: string | null;
      preferredName?: string | null;
      crm?: string | null;
    } & DefaultSession['user'];
  }

  interface User {
      role?: string;
      specialty?: string | null;
      birthDate?: string | null;
      preferredName?: string | null;
      crm?: string | null;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: string;
    specialty?: string | null;
    birthDate?: string | null;
    preferredName?: string | null;
    crm?: string | null;
  }
}



export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "text" },
        password: {  label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log('\n--- [AUTH] Tentativa de Login ---');
        console.log('[AUTH] Credenciais recebidas:', { email: credentials?.email });

        if (!credentials?.email || !credentials?.password) {
          console.log('[AUTH] ERRO: E-mail ou senha ausentes.');
          return null;
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user || !user.password) {
            console.log(`[AUTH] ERRO: Usuário com e-mail '${credentials.email}' não encontrado no banco de dados.`);
            return null;
          }

          console.log('[AUTH] Usuário encontrado:', { id: user.id, email: user.email });

          const passwordsMatch = await bcrypt.compare(credentials.password, user.password || '');
          console.log(`[AUTH] Verificando senha... As senhas correspondem? ${passwordsMatch}`);

          if (passwordsMatch) {
            console.log('[AUTH] SUCESSO: Login autorizado.');
            return {
              id: user.id,
              name: user.name,
              email: user.email,
              image: user.image,
              role: user.role,
              specialty: user.specialty,
              birthDate: user.birthDate,
              preferredName: user.preferredName,
              crm: user.crm,
            };
          }

          console.log('[AUTH] ERRO: Senha incorreta.');
          return null;

        } catch (e) {
          console.log('[AUTH] ERRO CATASTRÓFICO:', e);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: NextAuthUser }) {
      if (user) {
        token.id = user.id as string;
        token.role = user.role || 'student';
        token.specialty = user.specialty;
        token.birthDate = user.birthDate;
        token.preferredName = user.preferredName;
        token.crm = user.crm;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.specialty = token.specialty;
        session.user.birthDate = token.birthDate;
        session.user.preferredName = token.preferredName;
        session.user.crm = token.crm;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login',
  },
};

export const { handlers: { GET, POST }, auth, signIn, signOut } = NextAuth(authOptions);
