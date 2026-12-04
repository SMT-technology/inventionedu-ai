import { redirect } from "next/navigation";
import Link from "next/link";
import { Users, KeyRound, ArrowRight, Activity, School } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import TeacherShell from "@/components/TeacherShell";
import CreateClassForm from "@/components/CreateClassForm";
import { getArea } from "@/lib/areas";

const BOARD_LABEL: Record<string, string> = {
  arduino: "아두이노 우노",
  microbit: "마이크로비트",
};

export default async function TeacherDashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/teacher-login");
  if (user.role !== "teacher") redirect("/");

  const classes = await prisma.class.findMany({
    where: { teacherId: user.id },
    orderBy: { createdAt: "asc" },
    include: { students: true },
  });

  const recentSubmissions = await prisma.submission.findMany({
    where: { user: { class: { teacherId: user.id } } },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { user: { select: { name: true, boardType: true, class: { select: { name: true } } } } },
  });

  const totalStudents = classes.reduce((sum, c) => sum + c.students.length, 0);

  return (
    <TeacherShell teacherName={user.name} classes={classes}>
      <div className="mb-7 hidden lg:block">
        <p className="section-kicker">로봇교육 랩 · 교사</p>
        <h1 className="mt-1 text-2xl font-black text-foreground sm:text-3xl">{user.name}님의 대시보드</h1>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="idea-card flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <School className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-foreground">{classes.length}</p>
            <p className="text-sm text-muted-foreground">운영 중인 학급</p>
          </div>
        </div>
        <div className="idea-card flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-foreground">{totalStudents}</p>
            <p className="text-sm text-muted-foreground">전체 학생 수</p>
          </div>
        </div>
      </div>

      <section className="idea-card mb-6 p-6">
        <h2 className="mb-3 text-lg font-black text-foreground">내 학급</h2>
        <CreateClassForm />

        {classes.length === 0 ? (
          <p className="mt-6 rounded-3xl border-2 border-dashed border-border bg-muted/50 py-12 text-center text-sm text-muted-foreground">
            아직 생성된 학급이 없습니다.
          </p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {classes.map((c) => (
              <Link
                key={c.id}
                href={`/class/${c.id}`}
                className="group rounded-2xl border border-border bg-background p-5 hover:border-primary/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-black text-foreground">{c.name}</h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    {c.students.length}명
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono font-bold tracking-widest text-foreground">
                    <KeyRound className="h-3.5 w-3.5 text-muted-foreground" />
                    {c.joinCode}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="idea-card p-6">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-foreground">
          <Activity className="h-5 w-5 text-primary" />
          최근 활동
        </h2>
        {recentSubmissions.length === 0 ? (
          <p className="rounded-3xl border-2 border-dashed border-border bg-muted/50 py-10 text-center text-sm text-muted-foreground">
            아직 학생들이 남긴 기록이 없습니다.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {recentSubmissions.map((s) => (
              <li key={s.id} className="rounded-xl border border-border bg-background px-4 py-3 text-sm">
                <span className="font-bold text-foreground">{s.user.name}</span>
                <span className="text-muted-foreground"> · {s.user.class?.name ?? "반 미배정"} · </span>
                <span className="font-bold text-primary">{getArea(s.area)?.title ?? s.area}</span>
                <p className="mt-1 text-foreground/80">{s.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(s.createdAt).toLocaleString("ko-KR")}
                  {s.user.boardType && ` · ${BOARD_LABEL[s.user.boardType] ?? s.user.boardType}`}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </TeacherShell>
  );
}
