import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import { getArea } from "@/lib/areas";
import AreaNav from "@/components/AreaNav";

export default async function AreaPageShell({
  area,
  children,
}: {
  area: string;
  children?: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  if (user.role !== "student") redirect("/dashboard");

  const meta = getArea(area)!;

  // 자유 메뉴형이라 "진행 상태"는 없고, 이 영역에 들어왔다는 사실만 집계한다
  // (교사 대시보드의 "학생별 활동 현황"에서 사용).
  await prisma.areaVisit.upsert({
    where: { userId_area: { userId: user.id, area } },
    update: { visitCount: { increment: 1 } },
    create: { userId: user.id, area },
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <AreaNav studentName={user.name} currentArea={area} />

      <section className="maker-panel mt-6 overflow-hidden rounded-[2rem] p-5 sm:p-8">
        <div className="border-b border-sky-100 pb-6">
          <p className="section-kicker mb-2">{meta.icon} 영역</p>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{meta.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">{meta.description}</p>
        </div>

        {children}
      </section>
    </main>
  );
}
