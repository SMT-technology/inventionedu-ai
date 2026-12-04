import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import LogoutButton from "@/components/LogoutButton";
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

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="maker-panel mb-7 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] p-6 sm:p-8">
        <div>
          <p className="section-kicker">로봇교육 랩 · 교사</p>
          <h1 className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">{user.name}님의 대시보드</h1>
        </div>
        <LogoutButton />
      </div>

      <section className="idea-card mb-7 p-6">
        <h2 className="mb-3 text-lg font-black text-slate-800">내 학급</h2>
        <CreateClassForm />

        {classes.length === 0 ? (
          <p className="mt-6 rounded-3xl border-2 border-dashed border-sky-200 bg-white/70 py-12 text-center text-sm text-slate-500">
            아직 생성된 학급이 없습니다.
          </p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {classes.map((c) => (
              <div key={c.id} className="rounded-2xl border border-sky-100 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-black text-slate-800">{c.name}</h3>
                  <Link
                    href={`/class/${c.id}`}
                    className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white hover:bg-sky-700"
                  >
                    반 상세 보기 →
                  </Link>
                </div>
                <p className="mt-2 text-sm font-medium text-slate-600">학생 수: {c.students.length}명</p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  학급코드: <span className="font-mono font-bold tracking-widest">{c.joinCode}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="idea-card p-6">
        <h2 className="mb-3 text-lg font-black text-slate-800">최근 활동</h2>
        {recentSubmissions.length === 0 ? (
          <p className="rounded-3xl border-2 border-dashed border-sky-200 bg-white/70 py-10 text-center text-sm text-slate-500">
            아직 학생들이 남긴 기록이 없습니다.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {recentSubmissions.map((s) => (
              <li key={s.id} className="rounded-xl border border-sky-50 bg-white px-4 py-3 text-sm">
                <span className="font-bold text-slate-800">{s.user.name}</span>
                <span className="text-slate-400"> · {s.user.class?.name ?? "반 미배정"} · </span>
                <span className="font-medium text-sky-700">{getArea(s.area)?.title ?? s.area}</span>
                <p className="mt-1 text-slate-600">{s.title}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {new Date(s.createdAt).toLocaleString("ko-KR")}
                  {s.user.boardType && ` · ${BOARD_LABEL[s.user.boardType] ?? s.user.boardType}`}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
