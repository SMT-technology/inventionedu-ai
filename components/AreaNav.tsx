import Link from "next/link";
import { Bot, Home } from "lucide-react";
import { AREAS, areaHref } from "@/lib/areas";
import LogoutButton from "@/components/LogoutButton";

export default function AreaNav({
  studentName,
  currentArea,
}: {
  studentName: string;
  currentArea?: string;
}) {
  return (
    <header className="maker-panel mb-6 flex flex-col gap-5 rounded-[1.75rem] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20">
            <Bot className="h-6 w-6" strokeWidth={2} />
          </div>
          <div>
            <p className="section-kicker">로봇교육 랩 · 학생</p>
            <h1 className="text-xl font-black text-foreground">{studentName}의 탐험 노트</h1>
          </div>
        </div>
        <LogoutButton />
      </div>
      <nav className="flex flex-wrap gap-2 border-t border-border pt-5 text-sm" aria-label="영역 메뉴">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-card px-4 py-2.5 font-bold text-muted-foreground hover:border-primary/30 hover:text-primary"
        >
          <Home className="h-4 w-4" />
          홈
        </Link>
        {AREAS.map((a) => (
          <Link
            key={a.key}
            href={areaHref(a.key)}
            aria-current={a.key === currentArea ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-2xl border px-4 py-2.5 font-bold ${
              a.key === currentArea
                ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-primary"
            }`}
          >
            <a.icon className="h-4 w-4" />
            {a.shortTitle}
          </Link>
        ))}
      </nav>
    </header>
  );
}
