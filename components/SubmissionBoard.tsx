"use client";

import { useState } from "react";
import { Sparkles, Trash2, Loader2 } from "lucide-react";
import { useSubmissions } from "@/lib/hooks/useSubmissions";

/**
 * Presentational board for one area's entries. All data logic lives in
 * useSubmissions — this component only renders it.
 */
export default function SubmissionBoard({
  area,
  entryLabel,
  titlePlaceholder,
  contentPlaceholder,
}: {
  area: string;
  entryLabel: string;
  titlePlaceholder?: string;
  contentPlaceholder?: string;
}) {
  const { submissions, loading, error, addSubmission, removeSubmission } = useSubmissions(area);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSubmitting(true);
    const ok = await addSubmission({ title, content, imageUrl: imageUrl || undefined });
    setSubmitting(false);

    if (ok) {
      setTitle("");
      setContent("");
      setImageUrl("");
    }
  }

  return (
    <div className="mt-8 flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-3xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-5 sm:p-6"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={titlePlaceholder ?? `${entryLabel} 제목`}
          className="rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-sm"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={contentPlaceholder ?? `${entryLabel} 내용을 적어보세요`}
          rows={3}
          className="rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-sm"
        />
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="사진 URL (선택)"
          className="rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-sm"
        />
        <button
          type="submit"
          disabled={submitting || !title.trim() || !content.trim()}
          className="inline-flex items-center gap-1.5 self-start rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 disabled:opacity-50"
        >
          <Sparkles className="h-4 w-4" />
          {submitting ? "저장 중..." : `${entryLabel} 추가하기`}
        </button>
      </form>

      {error && (
        <p className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{error}</p>
      )}

      {loading ? (
        <p className="flex items-center justify-center gap-2 py-6 text-sm font-bold text-primary">
          <Loader2 className="h-4 w-4 animate-spin" />
          기록을 불러오는 중...
        </p>
      ) : submissions.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-border bg-card/60 py-8 text-center text-sm text-muted-foreground">
          아직 등록된 {entryLabel}이(가) 없습니다. 첫 기록을 남겨보세요!
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {submissions.map((s) => (
            <li key={s.id} className="idea-card p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-foreground">{s.title}</h3>
                <button
                  onClick={() => removeSubmission(s.id)}
                  aria-label="삭제"
                  className="!min-h-0 rounded-lg p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-foreground/80">{s.content}</p>
              {s.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.imageUrl}
                  alt={s.title}
                  className="mt-3 max-h-48 w-full rounded-xl border border-border object-cover"
                />
              )}
              {s.feedback && (
                <p className="mt-3 rounded-xl border border-warm/20 bg-warm/10 px-3 py-2 text-xs leading-5 text-amber-900">
                  선생님 피드백: {s.feedback}
                </p>
              )}
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(s.createdAt).toLocaleString("ko-KR")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
