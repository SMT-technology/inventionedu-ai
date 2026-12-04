import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { SESSION_COOKIE_NAME } from "@/lib/session";

/**
 * 학생 입장 2단계: 학급코드로 찾은 명단에서 본인 이름을 고르면 호출된다.
 * 비밀번호는 없지만, studentId가 반드시 그 classId 소속 학생이어야 통과한다
 * (classId를 함께 검사해 다른 학급 학생 id로 아무렇게나 로그인하는 것을 막는다).
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const classId = typeof body?.classId === "string" ? body.classId : "";
  const studentId = typeof body?.studentId === "string" ? body.studentId : "";

  if (!classId || !studentId) {
    return NextResponse.json({ error: "classId와 studentId가 필요합니다." }, { status: 400 });
  }

  const student = await prisma.user.findUnique({ where: { id: studentId } });
  if (!student || student.role !== "student" || student.classId !== classId) {
    return NextResponse.json({ error: "학생 정보를 확인할 수 없습니다." }, { status: 404 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, student.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}
