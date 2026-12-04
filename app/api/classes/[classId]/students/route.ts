import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";

/**
 * 학생에게는 로그인 정보(이메일/비밀번호)가 없다 — 학급코드+명단 선택으로만 들어온다.
 * User.email은 DB 제약(@unique) 때문에 값이 있어야 하므로, 실제로 쓰이지 않는
 * 자리표시자 이메일을 서버가 대신 만들어 둔다.
 */
function placeholderEmail(classId: string) {
  return `student-${classId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@student.local`;
}

async function requireOwnedClass(classId: string, teacherId: string) {
  const klass = await prisma.class.findUnique({ where: { id: classId } });
  if (!klass || klass.teacherId !== teacherId) return null;
  return klass;
}

/** 교사가 학급 명단에 학생을 추가한다 (이름만 입력). */
export async function POST(req: NextRequest, { params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const user = await getCurrentUser();
  if (!user || user.role !== "teacher") {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const klass = await requireOwnedClass(classId, user.id);
  if (!klass) {
    return NextResponse.json({ error: "학급을 찾을 수 없습니다." }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name) {
    return NextResponse.json({ error: "학생 이름이 필요합니다." }, { status: 400 });
  }

  const student = await prisma.user.create({
    data: {
      name,
      role: "student",
      classId: klass.id,
      email: placeholderEmail(klass.id),
    },
  });

  return NextResponse.json({ student }, { status: 201 });
}

/** 교사가 학급 명단에서 학생을 뺀다. */
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const user = await getCurrentUser();
  if (!user || user.role !== "teacher") {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const klass = await requireOwnedClass(classId, user.id);
  if (!klass) {
    return NextResponse.json({ error: "학급을 찾을 수 없습니다." }, { status: 404 });
  }

  const studentId = req.nextUrl.searchParams.get("studentId");
  if (!studentId) {
    return NextResponse.json({ error: "studentId가 필요합니다." }, { status: 400 });
  }

  const { count } = await prisma.user.deleteMany({
    where: { id: studentId, classId: klass.id, role: "student" },
  });

  if (count === 0) {
    return NextResponse.json({ error: "학생을 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
