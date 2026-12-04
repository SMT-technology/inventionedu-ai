"use client";

import { useState } from "react";
import { useClasses } from "@/lib/hooks/useClasses";

export default function CreateClassForm() {
  const { createClass, creating, error } = useClasses();
  const [name, setName] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const ok = await createClass(name.trim());
    if (ok) setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="학급 이름 (예: 3학년 1반)"
        className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
      />
      <button
        type="submit"
        disabled={creating || !name.trim()}
        className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
      >
        {creating ? "만드는 중..." : "학급 추가"}
      </button>
      {error && <span className="text-sm font-medium text-red-600">{error}</span>}
    </form>
  );
}
