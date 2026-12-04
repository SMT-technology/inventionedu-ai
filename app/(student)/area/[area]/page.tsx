import { notFound } from "next/navigation";
import AreaPageShell from "@/components/AreaPageShell";
import SubmissionBoard from "@/components/SubmissionBoard";
import AiHelperPlaceholder from "@/components/AiHelperPlaceholder";
import BoardSelector from "@/components/BoardSelector";
import arduinoProfile from "@/board-profiles/arduino-uno.json";
import microbitProfile from "@/board-profiles/microbit.json";
import type { BoardProfile } from "@/lib/boardContext";
import { getCurrentUser } from "@/lib/session";
import { getArea, isValidArea } from "@/lib/areas";

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  if (!isValidArea(area)) notFound();
  const meta = getArea(area)!;

  const user = await getCurrentUser();
  const profiles: BoardProfile[] = [arduinoProfile, microbitProfile as unknown as BoardProfile];

  return (
    <AreaPageShell area={meta.key}>
      {meta.key === "board" && (
        <section className="mt-8">
          <h3 className="mb-4 text-lg font-black text-foreground">HW 보드 선택</h3>
          <BoardSelector profiles={profiles} currentBoardType={user?.boardType ?? null} />
        </section>
      )}
      <AiHelperPlaceholder role={meta.aiRole} />
      <SubmissionBoard
        area={meta.key}
        entryLabel={meta.entryLabel}
        titlePlaceholder={meta.titlePlaceholder}
        contentPlaceholder={meta.contentPlaceholder}
      />
    </AreaPageShell>
  );
}
