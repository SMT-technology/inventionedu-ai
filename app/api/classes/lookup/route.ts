import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

/**
 * 학생 입장 1단계: 학급코드로 학급과 명단을 조회한다 (랜딩 페이지 ClassJoinBox).
 * 비밀번호가 없으므로 민감하지 않은 필드(id, name)만 내려준다.
 */
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code")?.trim().toUpperCase();
  if (!code) {
    return NextResponse.json({ error: "code가 필요합니다." }, { status: 400 });
  }

  const klass = await prisma.class.findUnique({
    where: { joinCode: code },
    select: {
      id: true,
      name: true,
      students: {
        where: { role: "student" },
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      },
    },
  });

  if (!klass) {
    return NextResponse.json({ error: "학급코드를 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json({
    classId: klass.id,
    className: klass.name,
    students: klass.students,
  });
}
