"use client";

import { useState } from "react";
import { UserPlus, Trash2 } from "lucide-react";
import { useClassRoster } from "@/lib/hooks/useClassRoster";

export default function ClassRosterManager({ classId }: { classId: string }) {
  const { addStudent, saving, error } = useClassRoster(classId);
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
        className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
      />
      <button
        type="submit"
        disabled={saving || !name.trim()}
        className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-sm shadow-primary/20 disabled:opacity-50"
      >
        <UserPlus className="h-4 w-4" />
        {saving ? "추가하는 중..." : "학생 추가"}
      </button>
      {error && <span className="text-sm font-bold text-red-600">{error}</span>}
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
      aria-label="학생 삭제"
      title="삭제"
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
