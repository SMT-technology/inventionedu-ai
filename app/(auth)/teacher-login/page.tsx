"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.07-1.47-.22-2.12H12v3.85h6.56c-.13 1.03-.84 2.6-2.42 3.65l-.02.15 3.52 2.72.24.02c2.24-2.06 3.64-5.1 3.64-8.27z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.06 7.94-2.88l-3.78-2.9c-1.01.7-2.37 1.19-4.16 1.19-3.18 0-5.88-2.09-6.84-4.99l-.14.01-3.68 2.84-.05.13C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.16 14.42A7.17 7.17 0 0 1 4.77 12c0-.84.15-1.66.38-2.42L5.14 9.4l-3.73-2.9-.12.06A11.98 11.98 0 0 0 0 12c0 1.93.47 3.76 1.29 5.37l3.87-2.95z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c2.26 0 3.78.97 4.65 1.78l3.39-3.3C17.94 1.18 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.63l3.86 2.98C6.12 6.84 8.82 4.75 12 4.75z"
      />
    </svg>
  );
}

export default function TeacherLoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-4 py-10">
      <Link href="/" className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-muted-foreground">
        <ArrowLeft className="h-4 w-4" />
        처음으로
      </Link>

      <div className="idea-card animate-fade-up p-8">
        <h1 className="text-xl font-black text-foreground">교사 로그인</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Google(Gmail) 계정으로 로그인하세요.
        </p>
        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-bold text-foreground shadow-sm"
        >
          <GoogleMark />
          Google 계정으로 로그인
        </button>
        <div className="mt-5 flex items-start gap-2 rounded-xl bg-muted px-3.5 py-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-xs leading-5 text-muted-foreground">초대된 계정만 교사 기능을 쓸 수 있어요.</p>
        </div>
      </div>
    </main>
  );
}
