"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

/** 교사 대시보드의 "학급 만들기" 데이터 로직. 생성 후에는 서버 컴포넌트가 다시 읽도록 refresh만 한다. */
export function useClasses() {
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createClass = useCallback(
    async (name: string) => {
      setCreating(true);
      setError(null);
      try {
        const res = await fetch("/api/classes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error ?? "학급 생성에 실패했습니다.");
        }
        router.refresh();
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "학급 생성에 실패했습니다.");
        return false;
      } finally {
        setCreating(false);
      }
    },
    [router]
  );

  return { createClass, creating, error };
}
