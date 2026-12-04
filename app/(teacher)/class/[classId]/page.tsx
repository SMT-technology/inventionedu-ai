import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import LogoutButton from "@/components/LogoutButton";
import ClassRosterManager, { RemoveStudentButton } from "@/components/ClassRosterManager";
import { AREAS } from "@/lib/areas";

const BOARD_LABEL: Record<string, string> = {
  arduino: "아두이노 우노",
  microbit: "마이크로비트",
};

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/teacher-login");
  if (user.role !== "teacher") redirect("/");

  const klass = await prisma.class.findUnique({
    where: { id: classId },
    include: {
      students: {
        include: { areaVisits: true },
        orderBy: { name: "asc" },
      },
    },
  });

  if (!klass || klass.teacherId !== user.id) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="maker-panel mb-7 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] p-6 sm:p-8">
        <div>
          <Link href="/dashboard" className="inline-flex rounded-xl bg-sky-50 px-3 py-2 text-sm font-bold text-sky-700 hover:bg-sky-100">
            ← 대시보드로
          </Link>
          <h1 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl">{klass.name}</h1>
          <p className="mt-1 text-sm font-medium text-slate-600">
            학생 {klass.students.length}명 · 학급코드{" "}
            <span className="font-mono font-bold tracking-widest">{klass.joinCode}</span>
          </p>
        </div>
        <LogoutButton />
      </div>

      <section className="idea-card mb-6 p-6">
        <h2 className="mb-3 text-lg font-black text-slate-800">학생 추가</h2>
        <ClassRosterManager classId={klass.id} />
      </section>

      <div className="idea-card overflow-x-auto">
        <table className="w-full min-w-[800px] text-sm">
          <thead>
            <tr className="border-b border-sky-100 bg-sky-50/80 text-left text-slate-700">
              <th scope="col" className="sticky left-0 bg-sky-50 px-5 py-4 font-bold">이름</th>
              <th scope="col" className="px-4 py-4 font-bold">보드</th>
              {AREAS.map((a) => (
                <th key={a.key} scope="col" className="px-4 py-4 font-bold">
                  {a.icon} {a.shortTitle}
                </th>
              ))}
              <th scope="col" className="px-4 py-4 font-bold">관리</th>
            </tr>
          </thead>
          <tbody>
            {klass.students.map((s) => (
              <tr key={s.id} className="border-b border-sky-50 bg-white hover:bg-sky-50/40 last:border-0">
                <td className="sticky left-0 bg-inherit px-5 py-4 font-bold text-slate-800">{s.name}</td>
                <td className="px-4 py-4 text-slate-600">
                  {s.boardType ? BOARD_LABEL[s.boardType] ?? s.boardType : "미선택"}
                </td>
                {AREAS.map((a) => {
                  const visit = s.areaVisits.find((v) => v.area === a.key);
                  return (
                    <td key={a.key} className="px-4 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
                          visit ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {visit ? `${visit.visitCount}회` : "-"}
                      </span>
                    </td>
                  );
                })}
                <td className="px-4 py-4">
                  <RemoveStudentButton classId={klass.id} studentId={s.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
