import { CircuitBoard, Search, Code2, Bot, type LucideIcon } from "lucide-react";

/**
 * 자유 메뉴형 4개 영역 정의 — 영역 키·이름·안내 문구·아이콘의 단일 출처.
 * 순서를 강제하지 않는다 (교육과정 흐름이 아니라 독립된 메뉴 항목).
 * 라우트(/area/[area]), AI 튜터, 내비게이션이 모두 여기서 읽는다.
 */
export type AreaKey = "board" | "hw" | "sw" | "arm";

export type AreaMeta = {
  key: AreaKey;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  /** 이 영역에서 AI 도우미가 맡을 역할 (아직 미연결, 화면 안내용) */
  aiRole: string;
  entryLabel: string;
  titlePlaceholder: string;
  contentPlaceholder: string;
};

export const AREAS: AreaMeta[] = [
  {
    key: "board",
    title: "보드 선택",
    shortTitle: "보드 선택",
    icon: CircuitBoard,
    description: "아두이노 우노와 마이크로비트 중 사용할 보드를 선택해요.",
    aiRole: "두 보드의 차이를 비교해 알려주는 도우미",
    entryLabel: "선택 메모",
    titlePlaceholder: "어떤 보드를 골랐나요?",
    contentPlaceholder: "왜 이 보드를 골랐는지 적어 보세요.",
  },
  {
    key: "hw",
    title: "HW 탐색",
    shortTitle: "HW 탐색",
    icon: Search,
    description: "센서 종류와 배선 방법을 살펴봐요.",
    aiRole: "센서·배선 질문에 답하는 도우미",
    entryLabel: "탐색 기록",
    titlePlaceholder: "어떤 센서를 살펴봤나요?",
    contentPlaceholder: "센서의 쓰임새와 배선에서 알게 된 점을 적어 보세요.",
  },
  {
    key: "sw",
    title: "SW · 시뮬레이터",
    shortTitle: "SW",
    icon: Code2,
    description: "코드를 작성하고 시뮬레이터로 동작을 확인해요.",
    aiRole: "코드 작성을 돕는 도우미",
    entryLabel: "코드 기록",
    titlePlaceholder: "어떤 코드를 작성했나요?",
    contentPlaceholder: "코드로 하려던 동작과 결과를 적어 보세요.",
  },
  {
    key: "arm",
    title: "로봇팔 실험",
    shortTitle: "로봇팔",
    icon: Bot,
    description: "슬라이더로 관절 각도를 조절해 로봇팔(링크관절)을 움직여봐요.",
    aiRole: "로봇팔 관절 동작 원리를 설명하는 도우미",
    entryLabel: "실험 기록",
    titlePlaceholder: "어떤 동작을 만들어봤나요?",
    contentPlaceholder: "관절을 어떻게 움직였는지, 무엇을 알게 됐는지 적어 보세요.",
  },
];

export const AREA_KEYS = AREAS.map((a) => a.key);

export function getArea(key: string): AreaMeta | undefined {
  return AREAS.find((a) => a.key === key);
}

export function isValidArea(key: string): key is AreaKey {
  return (AREA_KEYS as string[]).includes(key);
}

export function areaHref(key: AreaKey | string): string {
  return `/area/${key}`;
}
