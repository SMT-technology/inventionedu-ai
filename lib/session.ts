import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

/**
 * 두 가지 세션이 공존한다:
 * - 교사: next-auth(Google OAuth) 세션. lib/auth.ts가 role="teacher" 이메일만 통과시킨다.
 * - 학생: 더미 쿠키(비밀번호 없음, 학급코드+명단 선택으로 발급 — app/api/auth/student-login).
 * getCurrentUser()는 둘 중 무엇으로 로그인했든 같은 모양의 User를 반환해, 호출하는 쪽은
 * 어떤 방식으로 로그인했는지 신경 쓰지 않아도 된다. role/classId/boardType은 항상 DB에서
 * 다시 읽어 쿠키/토큰이 오래돼도 값이 어긋나지 않게 한다.
 */
export const SESSION_COOKIE_NAME = "redu_uid";

export async function getCurrentUser() {
  const nextAuthSession = await getServerSession(authOptions);
  const nextAuthUserId = (nextAuthSession?.user as { id?: string } | undefined)?.id;
  if (nextAuthUserId) {
    const teacher = await prisma.user.findUnique({ where: { id: nextAuthUserId } });
    if (teacher) return teacher;
  }

  const cookieStore = await cookies();
  const userId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!userId) return null;

  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("NOT_AUTHENTICATED");
  }
  return user;
}
