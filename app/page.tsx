import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { AREAS, areaHref } from "@/lib/areas";
import ClassJoinBox from "@/components/ClassJoinBox";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (user) {
    redirect(user.role === "teacher" ? "/dashboard" : "/home");
  }

  // 자유 메뉴형: 보드선택/HW/SW/로봇팔을 순서 있는 흐름이 아니라 독립된 영역 목록으로 보여준다.
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="text-center">
        <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-black tracking-[0.18em] text-sky-700">
          ROBOT EDU LAB
        </span>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          보드를 고르고, 탐색하고, 움직여보는 로봇교육
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
          아두이노·마이크로비트 보드 선택부터 센서 탐색, 코드 시뮬레이터, 로봇팔 실험까지 —
          원하는 영역을 자유롭게 골라 둘러보세요.
        </p>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="영역 둘러보기">
        {AREAS.map((a) => (
          <Link
            key={a.key}
            href={areaHref(a.key)}
            className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300"
          >
            <span className="text-2xl" aria-hidden="true">{a.icon}</span>
            <p className="mt-2 font-bold text-slate-800">{a.title}</p>
            <p className="mt-1 text-sm text-slate-500">{a.description}</p>
          </Link>
        ))}
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <ClassJoinBox />

        <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">선생님이신가요?</h2>
          <p className="mt-1 text-sm text-slate-500">
            Google 계정으로 로그인해 학급을 관리하세요. 초대된 계정만 교사 기능을 쓸 수 있어요.
          </p>
          <Link
            href="/teacher-login"
            className="mt-4 inline-flex w-fit rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white"
          >
            교사로 시작하기 →
          </Link>
        </div>
      </section>
    </main>
  );
}
