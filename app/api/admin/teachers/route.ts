import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

/**
 * 교사 초대 전용 엔드포인트. 이 이메일로 Google 로그인하면 lib/auth.ts의 signIn
 * 콜백이 role="teacher" row를 찾아 통과시킨다 — 즉 "초대"는 이 row를 미리 만들어두는 것뿐이다.
 * 코드에 실제 이메일을 적지 않기 위해, 등록은 항상 이 엔드포인트를 호출해서 한다.
 */
export async function POST(req: NextRequest) {
  const adminSecret = process.env.ADMIN_SECRET;
  if (!adminSecret) {
    return NextResponse.json(
      { error: "ADMIN_SECRET이 설정되지 않았습니다 (.env.local / Vercel 환경변수를 확인하세요)." },
      { status: 500 }
    );
  }

  if (req.headers.get("x-admin-secret") !== adminSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";

  if (!email || !name) {
    return NextResponse.json({ error: "email과 name이 필요합니다." }, { status: 400 });
  }

  const teacher = await prisma.user.upsert({
    where: { email },
    update: { name, role: "teacher" },
    create: { email, name, role: "teacher" },
  });

  return NextResponse.json({ ok: true, teacherId: teacher.id, email: teacher.email });
}
