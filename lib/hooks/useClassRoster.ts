"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

/** 학급 상세 페이지의 "학생 추가/삭제" 데이터 로직. */
export function useClassRoster(classId: string) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addStudent = useCallback(
    async (name: string) => {
      setSaving(true);
      setError(null);
      try {
        const res = await fetch(`/api/classes/${classId}/students`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error ?? "학생 추가에 실패했습니다.");
        }
        router.refresh();
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "학생 추가에 실패했습니다.");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [classId, router]
  );

  const removeStudent = useCallback(
    async (studentId: string) => {
      setSaving(true);
      setError(null);
      try {
        const res = await fetch(`/api/classes/${classId}/students?studentId=${studentId}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error ?? "학생 삭제에 실패했습니다.");
        }
        router.refresh();
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "학생 삭제에 실패했습니다.");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [classId, router]
  );

  return { addStudent, removeStudent, saving, error };
}
