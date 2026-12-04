import Link from "next/link";
import { Bot, LayoutDashboard, School } from "lucide-react";
import LogoutButton from "@/components/LogoutButton";

export type TeacherShellClass = { id: string; name: string };

export default function TeacherShell({
  teacherName,
  classes,
  activeClassId,
  children,
}: {
  teacherName: string;
  classes: TeacherShellClass[];
  activeClassId?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <aside className="maker-panel sticky top-6 hidden h-[calc(100vh-3rem)] w-64 shrink-0 flex-col rounded-[1.75rem] p-5 lg:flex">
        <div className="flex items-center gap-2.5 px-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/30">
            <Bot className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <span className="text-sm font-black tracking-tight text-foreground">로봇교육 랩</span>
        </div>

        <nav className="mt-7 flex flex-col gap-1" aria-label="교사 메뉴">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-bold text-foreground hover:bg-muted"
          >
            <LayoutDashboard className="h-4 w-4 text-primary" />
            홈
          </Link>
        </nav>

        <p className="mb-2 mt-6 px-3 text-xs font-black uppercase tracking-wider text-muted-foreground">내 학급</p>
        <div className="flex flex-1 flex-col gap-1 overflow-y-auto">
          {classes.length === 0 ? (
            <p className="px-3 text-xs text-muted-foreground">아직 학급이 없어요</p>
          ) : (
            classes.map((c) => (
              <Link
                key={c.id}
                href={`/class/${c.id}`}
                aria-current={c.id === activeClassId ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-bold ${
                  c.id === activeClassId
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <School className={`h-4 w-4 ${c.id === activeClassId ? "" : "text-muted-foreground"}`} />
                <span className="truncate">{c.name}</span>
              </Link>
            ))
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-foreground">{teacherName}</p>
            <p className="text-xs text-muted-foreground">교사</p>
          </div>
          <LogoutButton compact />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Bot className="h-5 w-5" strokeWidth={2.25} />
            </div>
            <span className="text-sm font-black text-foreground">로봇교육 랩 · {teacherName}님</span>
          </div>
          <LogoutButton compact />
        </div>
        {children}
      </div>
    </div>
  );
}
