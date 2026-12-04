"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type RosterStudent = { id: string; name: string };

/**
 * 랜딩 페이지의 "학생 입장" 상자. 데이터 흐름만 담당하는 최소 뼈대:
 * 1) 학급코드 입력 -> /api/classes/lookup 으로 명단 조회
 * 2) 명단에서 이름 선택 -> /api/auth/student-login 으로 쿠키 발급 -> /home 이동
 * 시각적 디자인(간격·색상·아이콘)은 코덱스가 다듬는다.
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
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">학생 입장</h2>
      <p className="mt-1 text-sm text-slate-500">선생님께 받은 학급코드를 입력하세요.</p>

      {!className ? (
        <form onSubmit={handleLookup} className="mt-4 flex flex-col gap-3">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="학급코드 6자리"
            maxLength={6}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm uppercase tracking-widest"
          />
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
          >
            {loading ? "확인 중..." : "입장하기 →"}
          </button>
        </form>
      ) : (
        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-700">{className} · 명단에서 내 이름을 골라주세요</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {students.map((s) => (
              <button
                key={s.id}
                onClick={() => handleEnter(s.id)}
                disabled={enteringId !== null}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium disabled:opacity-50"
              >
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
            className="mt-3 text-xs font-medium text-slate-400 underline"
          >
            다른 학급코드 입력
          </button>
        </div>
      )}

      {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
}
