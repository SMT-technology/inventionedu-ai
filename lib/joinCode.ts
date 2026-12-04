import { prisma } from "@/lib/db";

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 헷갈리는 0/O, 1/I 제외

function randomCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) code += CHARS[Math.floor(Math.random() * CHARS.length)];
  return code;
}

/** Class.joinCode로 쓸, 기존과 겹치지 않는 6자리 코드를 만든다. */
export async function generateUniqueJoinCode(): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt++) {
    const code = randomCode();
    const existing = await prisma.class.findUnique({ where: { joinCode: code } });
    if (!existing) return code;
  }
  throw new Error("학급코드 생성에 실패했습니다. 다시 시도해주세요.");
}
