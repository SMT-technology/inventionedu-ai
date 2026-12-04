"use client";

import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    // 교사(next-auth)/학생(더미 쿠키) 중 무엇으로 로그인했는지 모르니 둘 다 정리한다.
    await fetch("/api/auth/logout", { method: "POST" });
    await signOut({ redirect: false });
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm hover:border-sky-300 hover:bg-sky-50"
    >
      로그아웃
    </button>
  );
}
