import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { AREAS, areaHref } from "@/lib/areas";

export default function AreaGrid({
  visits,
}: {
  visits: { area: string; visitCount: number }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="영역 목록">
      {AREAS.map((meta, i) => {
        const visited = visits.find((v) => v.area === meta.key);
        return (
          <Link
            key={meta.key}
            href={areaHref(meta.key)}
            className="animate-fade-up group idea-card flex flex-col p-5 hover:border-primary/30"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <meta.icon className="h-6 w-6" strokeWidth={2} />
            </div>
            <p className="mt-3 text-base font-black leading-snug text-foreground">{meta.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{meta.description}</p>
            <span
              className={`mt-3 inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                visited ? "bg-emerald-100 text-emerald-800" : "bg-muted text-muted-foreground"
              }`}
            >
              {visited && <CheckCircle2 className="h-3 w-3" />}
              {visited ? `둘러봄 · ${visited.visitCount}회` : "아직 안 가봤어요"}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
