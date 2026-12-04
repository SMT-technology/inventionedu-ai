import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { getCurrentUser } from "@/lib/session";
import { getBoardProfileByType } from "@/lib/boardContext";
import { isValidArea } from "@/lib/areas";

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
// Google이 모델명을 자주 바꿔서 코드에 하드코딩하는 대신 환경변수로 덮어쓸 수 있게 둔다.
// Google AI Studio(https://aistudio.google.com/)에서 현재 쓸 수 있는 모델 목록을 확인하고,
// 필요하면 GEMINI_MODEL 환경변수로 바꾼다 (코드 수정/재배포 없이 가능).
const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

/**
 * AI 튜터 엔드포인트 (Gemini API, 비용 이유로 Claude 대신 선택).
 * area(board|hw|sw|arm)에 맞는 시스템 프롬프트를 /lib/areaPrompts/{area}.md에서 읽어오고,
 * "board" 영역이 아니면서 학생이 보드를 이미 골랐다면 보드 컨텍스트를 덧붙여 API 요청 본문을 구성한다
 * ("board" 영역 자체는 아직 보드를 고르는 중이라 컨텍스트를 붙이지 않는다).
 * 아직 화면에서는 호출하지 않는다 (뼈대만 유지).
 * GEMINI_API_KEY가 없으면 실제 호출은 하지 않고 준비된 요청만 반환한다.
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

  const model = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;

  const geminiRequestBody = {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: "user", parts: [{ text: message }] }],
    generationConfig: { maxOutputTokens: 1024 },
  };

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      ok: false,
      reason: "GEMINI_API_KEY가 설정되지 않았습니다 (.env.local을 확인하세요).",
      preparedRequest: { model, ...geminiRequestBody },
    });
  }

  const geminiRes = await fetch(`${GEMINI_API_BASE}/${model}:generateContent`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify(geminiRequestBody),
  });

  if (!geminiRes.ok) {
    const errText = await geminiRes.text();
    return NextResponse.json(
      { ok: false, error: `Gemini API 오류: ${errText}` },
      { status: geminiRes.status }
    );
  }

  const data = await geminiRes.json();
  return NextResponse.json({ ok: true, data });
}
