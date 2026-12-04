import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { getCurrentUser } from "@/lib/session";
import { getBoardProfileByType } from "@/lib/boardContext";
import { isValidArea } from "@/lib/areas";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_MODEL = "claude-sonnet-4-5";

/**
 * AI 튜터 엔드포인트.
 * area(board|hw|sw|arm)에 맞는 시스템 프롬프트를 /lib/areaPrompts/{area}.md에서 읽어오고,
 * "board" 영역이 아니면서 학생이 보드를 이미 골랐다면 보드 컨텍스트를 덧붙여 API 요청 본문을 구성한다
 * ("board" 영역 자체는 아직 보드를 고르는 중이라 컨텍스트를 붙이지 않는다).
 * 아직 어떤 AI를 쓸지 정하지 않아 화면에서는 호출하지 않는다 (뼈대만 유지).
 * ANTHROPIC_API_KEY가 없으면 실제 호출은 하지 않고 준비된 요청만 반환한다.
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const area = body?.area as string | undefined;
  const message = body?.message as string | undefined;

  if (!area || !isValidArea(area) || !message) {
    return NextResponse.json(
      { error: "area(board|hw|sw|arm)와 message가 필요합니다." },
      { status: 400 }
    );
  }

  const promptPath = path.join(process.cwd(), "lib", "areaPrompts", `${area}.md`);
  const areaSystemPrompt = await fs.readFile(promptPath, "utf-8");

  const boardProfile = area !== "board" ? getBoardProfileByType(user.boardType) : null;
  const boardContext = boardProfile
    ? [
        `현재 학생이 사용 중인 보드: ${boardProfile.displayName}`,
        `지원 센서: ${boardProfile.supportedSensors.map((s) => s.name).join(", ")}`,
        `코드 언어: ${boardProfile.codeTemplate.language}`,
        `통신 방식: ${boardProfile.communication.type} - ${boardProfile.communication.description}`,
      ].join("\n")
    : null;

  const systemPrompt = boardContext
    ? `${areaSystemPrompt}\n\n## 현재 보드 컨텍스트\n${boardContext}`
    : areaSystemPrompt;

  const anthropicRequestBody = {
    model: ANTHROPIC_MODEL,
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: "user", content: message }],
  };

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      ok: false,
      reason: "ANTHROPIC_API_KEY가 설정되지 않았습니다 (.env.local을 확인하세요).",
      preparedRequest: anthropicRequestBody,
    });
  }

  const anthropicRes = await fetch(ANTHROPIC_API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(anthropicRequestBody),
  });

  if (!anthropicRes.ok) {
    const errText = await anthropicRes.text();
    return NextResponse.json(
      { ok: false, error: `Claude API 오류: ${errText}` },
      { status: anthropicRes.status }
    );
  }

  const data = await anthropicRes.json();
  return NextResponse.json({ ok: true, data });
}
