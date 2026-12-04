import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { generateUniqueJoinCode } from "@/lib/joinCode";

/** 교사가 새 학급을 만든다. 학급코드는 서버가 생성한다(교사가 직접 정하지 않음). */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "teacher") {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name) {
    return NextResponse.json({ error: "학급 이름이 필요합니다." }, { status: 400 });
  }

  const joinCode = await generateUniqueJoinCode();
  const klass = await prisma.class.create({
    data: { teacherId: user.id, name, joinCode },
  });

  return NextResponse.json({ class: klass }, { status: 201 });
}
