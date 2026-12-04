import { redirect, notFound } from "next/navigation";
import { KeyRound, Users } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import TeacherShell from "@/components/TeacherShell";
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

  const [klass, classes] = await Promise.all([
    prisma.class.findUnique({
      where: { id: classId },
      include: {
        students: {
          include: { areaVisits: true },
          orderBy: { name: "asc" },
        },
      },
    }),
    prisma.class.findMany({
      where: { teacherId: user.id },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  if (!klass || klass.teacherId !== user.id) {
    notFound();
  }

  return (
    <TeacherShell teacherName={user.name} classes={classes} activeClassId={klass.id}>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-foreground sm:text-3xl">{klass.name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            학생 {klass.students.length}명
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono font-bold tracking-widest text-foreground">
            <KeyRound className="h-4 w-4 text-muted-foreground" />
            {klass.joinCode}
          </span>
        </div>
      </div>

      <section className="idea-card mb-6 p-6">
        <h2 className="mb-3 text-lg font-black text-foreground">학생 추가</h2>
        <ClassRosterManager classId={klass.id} />
      </section>

      <div className="idea-card overflow-x-auto">
        <table className="w-full min-w-[800px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/60 text-left text-foreground">
              <th scope="col" className="sticky left-0 bg-muted/60 px-5 py-4 font-bold">이름</th>
              <th scope="col" className="px-4 py-4 font-bold">보드</th>
              {AREAS.map((a) => (
                <th key={a.key} scope="col" className="px-4 py-4 font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <a.icon className="h-3.5 w-3.5" />
                    {a.shortTitle}
                  </span>
                </th>
              ))}
              <th scope="col" className="px-4 py-4 font-bold">관리</th>
            </tr>
          </thead>
          <tbody>
            {klass.students.map((s) => (
              <tr key={s.id} className="border-b border-border bg-card hover:bg-muted/40 last:border-0">
                <td className="sticky left-0 bg-inherit px-5 py-4 font-bold text-foreground">{s.name}</td>
                <td className="px-4 py-4 text-muted-foreground">
                  {s.boardType ? BOARD_LABEL[s.boardType] ?? s.boardType : "미선택"}
                </td>
                {AREAS.map((a) => {
                  const visit = s.areaVisits.find((v) => v.area === a.key);
                  return (
                    <td key={a.key} className="px-4 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
                          visit ? "bg-emerald-100 text-emerald-800" : "bg-muted text-muted-foreground"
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
    </TeacherShell>
  );
}
