"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CircuitBoard, CheckCircle2, Loader2 } from "lucide-react";
import type { BoardProfile } from "@/lib/boardContext";

export default function BoardSelector({
  profiles,
  currentBoardType,
}: {
  profiles: BoardProfile[];
  currentBoardType: string | null;
}) {
  const router = useRouter();
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSelect(boardId: string) {
    setSubmittingId(boardId);
    setError(null);
    try {
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ boardType: boardId }),
      });
      if (!res.ok) throw new Error("failed");
      router.refresh();
      setSubmittingId(null);
    } catch {
      setError("보드 선택에 실패했습니다. 다시 시도해주세요.");
      setSubmittingId(null);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <p className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{error}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {profiles.map((profile) => {
          const selected = currentBoardType === profile.boardId;
          return (
            <div
              key={profile.boardId}
              className={`flex flex-col justify-between rounded-3xl border-2 p-6 shadow-lg shadow-slate-900/5 transition ${
                selected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <div>
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${
                    selected ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}
                >
                  <CircuitBoard className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-black text-foreground">{profile.displayName}</h3>
                <p className="mt-2 inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                  코드 언어: {profile.codeTemplate.language}
                </p>
                <p className="mt-2 text-xs font-bold text-muted-foreground">
                  통신 방식: {profile.communication.type}
                </p>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-6 text-foreground/80">
                  지원 센서: {profile.supportedSensors.map((s) => s.name).join(", ")}
                </p>
              </div>
              <button
                onClick={() => handleSelect(profile.boardId)}
                disabled={submittingId !== null}
                className={`mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm disabled:opacity-50 ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background text-foreground hover:border-primary/30"
                }`}
              >
                {submittingId === profile.boardId ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : selected ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : null}
                {submittingId === profile.boardId ? "선택 중..." : selected ? "선택됨" : "이 보드 선택하기"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
