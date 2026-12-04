import { redirect } from "next/navigation";
import Link from "next/link";
import { Bot, ArrowRight, GraduationCap } from "lucide-react";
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
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/30">
            <Bot className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <span className="text-sm font-black tracking-tight text-foreground">로봇교육 랩</span>
        </div>
        <Link
          href="/teacher-login"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-sm font-bold text-foreground shadow-sm hover:border-primary/30"
        >
          <GraduationCap className="h-4 w-4" />
          교사 로그인
        </Link>
      </div>

      <section className="mt-16 text-center sm:mt-20">
        <span className="section-kicker inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
          ROBOT EDU LAB
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-foreground sm:text-5xl">
          보드를 고르고, 탐색하고,<br className="hidden sm:block" /> 움직여보는 로봇교육
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
          아두이노·마이크로비트 보드 선택부터 센서 탐색, 코드 시뮬레이터, 로봇팔 실험까지 —
          원하는 영역을 자유롭게 골라 둘러보세요.
        </p>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="영역 둘러보기">
        {AREAS.map((a, i) => (
          <Link
            key={a.key}
            href={areaHref(a.key)}
            className="animate-fade-up group idea-card flex flex-col gap-3 p-5 hover:border-primary/30"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <a.icon className="h-6 w-6" strokeWidth={2} />
            </div>
            <div>
              <p className="font-bold text-foreground">{a.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{a.description}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <ClassJoinBox />

        <div className="idea-card flex flex-col justify-center gap-3 p-6 sm:p-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <GraduationCap className="h-6 w-6" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-lg font-black text-foreground">선생님이신가요?</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Google 계정으로 로그인해 학급을 관리하세요. 초대된 계정만 교사 기능을 쓸 수 있어요.
            </p>
          </div>
          <Link
            href="/teacher-login"
            className="group mt-1 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25"
          >
            교사로 시작하기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
