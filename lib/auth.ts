import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/db";

/**
 * 교사 로그인 전용 NextAuth 설정. 학생은 이 흐름을 타지 않는다
 * (학급코드 + 명단 선택 → lib/session.ts의 더미 쿠키, app/api/auth/student-login).
 *
 * 가입 절차 없이 Google 계정으로 들어오되, 이미 role="teacher"로 등록된 이메일만 통과시킨다
 * ("초대된 계정만 교사 기능을 쓸 수 있어요"). 교사를 새로 초대하려면 코드에 이메일을 적는 대신
 * app/api/admin/teachers 엔드포인트를 호출해 User row를 미리 만들어 둔다.
 */
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/teacher-login",
    error: "/teacher-login",
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      const existing = await prisma.user.findUnique({ where: { email: user.email } });
      return !!existing && existing.role === "teacher";
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({ where: { email: user.email } });
        if (dbUser) {
          token.userId = dbUser.id;
          token.role = dbUser.role;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.userId) {
        (session.user as typeof session.user & { id: string; role: string }).id =
          token.userId as string;
        (session.user as typeof session.user & { id: string; role: string }).role =
          token.role as string;
      }
      return session;
    },
  },
};
