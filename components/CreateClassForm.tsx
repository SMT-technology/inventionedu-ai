"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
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
        className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
      />
      <button
        type="submit"
        disabled={creating || !name.trim()}
        className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-sm shadow-primary/20 disabled:opacity-50"
      >
        <Plus className="h-4 w-4" />
        {creating ? "만드는 중..." : "학급 추가"}
      </button>
      {error && <span className="text-sm font-bold text-red-600">{error}</span>}
    </form>
  );
}
