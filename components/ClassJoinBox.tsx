"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, ArrowRight, UserRound, RotateCcw } from "lucide-react";

type RosterStudent = { id: string; name: string };

/**
 * 랜딩 페이지의 "학생 입장" 상자:
 * 1) 학급코드 입력 -> /api/classes/lookup 으로 명단 조회
 * 2) 명단에서 이름 선택 -> /api/auth/student-login 으로 쿠키 발급 -> /home 이동
 */
export default function ClassJoinBox() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [className, setClassName] = useState<string | null>(null);
  const [classId, setClassId] = useState<string | null>(null);
  const [students, setStudents] = useState<RosterStudent[]>([]);
  const [loading, setLoading] = useState(false);
  const [enteringId, setEnteringId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    setClassName(null);
    setStudents([]);
    try {
      const res = await fetch(`/api/classes/lookup?code=${encodeURIComponent(code.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "학급코드를 찾을 수 없습니다.");
      setClassId(data.classId);
      setClassName(data.className);
      setStudents(data.students ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "학급코드를 찾을 수 없습니다.");
    } finally {
      setLoading(false);
    }
  }

  async function handleEnter(studentId: string) {
    if (!classId) return;
    setEnteringId(studentId);
    setError(null);
    try {
      const res = await fetch("/api/auth/student-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId, studentId }),
      });
      if (!res.ok) throw new Error("입장에 실패했습니다.");
      router.push("/home");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "입장에 실패했습니다.");
      setEnteringId(null);
    }
  }

  return (
    <div className="idea-card p-6 sm:p-7">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <KeyRound className="h-6 w-6" strokeWidth={2} />
      </div>
      <h2 className="mt-3 text-lg font-black text-foreground">학생 입장</h2>
      <p className="mt-1 text-sm text-muted-foreground">선생님께 받은 학급코드를 입력하세요.</p>

      {!className ? (
        <form onSubmit={handleLookup} className="mt-4 flex flex-col gap-3">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="학급코드 6자리"
            maxLength={6}
            className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-bold uppercase tracking-[0.3em] text-foreground"
          />
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 disabled:opacity-50"
          >
            {loading ? "확인 중..." : "입장하기"}
            {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
          </button>
        </form>
      ) : (
        <div className="mt-4 animate-fade-up">
          <p className="text-sm font-bold text-foreground">{className} · 명단에서 내 이름을 골라주세요</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {students.map((s) => (
              <button
                key={s.id}
                onClick={() => handleEnter(s.id)}
                disabled={enteringId !== null}
                className="flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-bold text-foreground disabled:opacity-50"
              >
                <UserRound className="h-3.5 w-3.5 text-muted-foreground" />
                {enteringId === s.id ? "입장 중..." : s.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setClassName(null);
              setStudents([]);
              setCode("");
            }}
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-muted-foreground"
          >
            <RotateCcw className="h-3 w-3" />
            다른 학급코드 입력
          </button>
        </div>
      )}

      {error && <p className="mt-3 text-sm font-bold text-red-600">{error}</p>}
    </div>
  );
}
