import Link from "next/link";
import { AREAS, areaHref } from "@/lib/areas";

export default function AreaGrid({
  visits,
}: {
  visits: { area: string; visitCount: number }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="영역 목록">
      {AREAS.map((meta) => {
        const visited = visits.find((v) => v.area === meta.key);
        return (
          <Link
            key={meta.key}
            href={areaHref(meta.key)}
            className="group rounded-3xl border border-sky-100 bg-white/90 p-5 shadow-md shadow-sky-900/5 backdrop-blur hover:border-sky-300 hover:bg-white"
          >
            <span className="text-3xl transition-transform group-hover:rotate-6 group-hover:scale-110" aria-hidden="true">{meta.icon}</span>
            <p className="mt-3 text-base font-black leading-snug text-slate-800">{meta.title}</p>
            <p className="mt-1 text-sm text-slate-500">{meta.description}</p>
            <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
              {visited ? `둘러봄 · ${visited.visitCount}회` : "아직 안 가봤어요"}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
