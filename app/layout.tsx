import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "로봇교육 랩",
  description: "중학생 로봇교육(보드 선택·HW 탐색·SW 시뮬레이터·로봇팔 실험)과 학급 관리를 돕는 웹앱",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-primary/15 blur-[100px] motion-safe:animate-float" />
          <div className="absolute -right-24 top-1/3 h-[24rem] w-[24rem] rounded-full bg-accent/15 blur-[100px] motion-safe:animate-float-delayed" />
          <div className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-warm/10 blur-[100px]" />
        </div>
        <div className="relative min-h-screen [&_button]:min-h-11 [&_button]:!rounded-2xl">
          {children}
        </div>
      </body>
    </html>
  );
}
