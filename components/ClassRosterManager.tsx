"use client";

import { useState } from "react";
import { useClassRoster } from "@/lib/hooks/useClassRoster";

export default function ClassRosterManager({ classId }: { classId: string }) {
  const { addStudent, removeStudent, saving, error } = useClassRoster(classId);
  const [name, setName] = useState("");

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const ok = await addStudent(name.trim());
    if (ok) setName("");
  }

  return (
    <form onSubmit={handleAdd} className="flex flex-wrap items-center gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="학생 이름"
        className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
      />
      <button
        type="submit"
        disabled={saving || !name.trim()}
        className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
      >
        {saving ? "추가하는 중..." : "학생 추가"}
      </button>
      {error && <span className="text-sm font-medium text-red-600">{error}</span>}
    </form>
  );
}

export function RemoveStudentButton({
  classId,
  studentId,
}: {
  classId: string;
  studentId: string;
}) {
  const { removeStudent, saving } = useClassRoster(classId);

  return (
    <button
      onClick={() => removeStudent(studentId)}
      disabled={saving}
      className="text-xs font-medium text-slate-400 underline disabled:opacity-50"
    >
      삭제
    </button>
  );
}
