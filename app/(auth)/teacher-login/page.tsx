"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";

export default function TeacherLoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-4 py-10">
      <Link href="/" className="text-sm font-medium text-slate-500">
        ← 처음으로
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <h1 className="text-xl font-black text-slate-900">교사 로그인</h1>
        <p className="mt-2 text-sm text-slate-500">
          Google(Gmail) 계정으로 로그인하세요.
        </p>
        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="mt-6 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-50"
        >
          Google 계정으로 로그인
        </button>
        <p className="mt-4 text-xs text-slate-400">초대된 계정만 교사 기능을 쓸 수 있어요.</p>
      </div>
    </main>
  );
}
