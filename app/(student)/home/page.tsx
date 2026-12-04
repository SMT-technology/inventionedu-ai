import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import AreaNav from "@/components/AreaNav";
import AreaGrid from "@/components/AreaGrid";

export default async function StudentHomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  if (user.role !== "student") redirect("/dashboard");

  const visits = await prisma.areaVisit.findMany({
    where: { userId: user.id },
    select: { area: true, visitCount: true },
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <AreaNav studentName={user.name} />
      <section className="mt-6">
        <h2 className="text-xl font-black text-foreground">오늘은 어떤 영역을 둘러볼까요?</h2>
        <p className="mt-1 text-sm text-muted-foreground">순서는 없어요. 원하는 영역을 골라 들어가 보세요.</p>
        <div className="mt-5">
          <AreaGrid visits={visits} />
        </div>
      </section>
    </main>
  );
}
