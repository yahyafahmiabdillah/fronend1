"use client";

import type { ReactNode } from "react";
import { Activity, CircleCheck, FolderKanban, Wallet } from "lucide-react";

import { formatIDR } from "@/lib/format";
import type { Project } from "@/types/project";

interface StatsCardsProps {
  projects: Project[];
}

interface StatCardProps {
  label: string;
  value: string;
  footnote: ReactNode;
  icon: ReactNode;
}

function StatCard({ label, value, footnote, icon }: StatCardProps) {
  return (
    <article className="rounded-lg border border-border bg-surface p-5 transition-colors duration-fast ease-standard hover:border-border-strong">
      <div className="flex items-start justify-between gap-3">
        <h3 className="micro-label text-muted">{label}</h3>
        <span className="text-subtle" aria-hidden="true">
          {icon}
        </span>
      </div>
      <p className="figure tabular-nums mt-4 text-[28px] leading-none text-foreground">
        {value}
      </p>
      <p className="mt-3 text-sm leading-snug text-muted">{footnote}</p>
    </article>
  );
}

/** Empat KPI portofolio yang dihitung langsung dari state proyek. */
export default function StatsCards({ projects }: StatsCardsProps) {
  const total = projects.length;
  const active = projects.filter((p) => p.status === "In Progress").length;
  const review = projects.filter((p) => p.status === "Review").length;
  const completed = projects.filter((p) => p.status === "Completed").length;
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const averageBudget = total > 0 ? Math.round(totalBudget / total) : 0;
  const percentage = (part: number): number =>
    total > 0 ? Math.round((part / total) * 100) : 0;

  return (
    <section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Ringkasan portofolio
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total proyek"
          value={String(total)}
          icon={<FolderKanban className="size-[18px]" strokeWidth={1.75} />}
          footnote={
            <>
              <span className="figure tabular-nums text-foreground">
                {String(review)}
              </span>{" "}
              dalam tahap review
            </>
          }
        />
        <StatCard
          label="Proyek aktif"
          value={String(active)}
          icon={<Activity className="size-[18px]" strokeWidth={1.75} />}
          footnote={
            <>
              <span className="figure tabular-nums text-foreground">
                {percentage(active)}%
              </span>{" "}
              dari seluruh portofolio
            </>
          }
        />
        <StatCard
          label="Proyek selesai"
          value={String(completed)}
          icon={<CircleCheck className="size-[18px]" strokeWidth={1.75} />}
          footnote={
            <>
              <span className="figure tabular-nums text-foreground">
                {percentage(completed)}%
              </span>{" "}
              dari seluruh portofolio
            </>
          }
        />
        <StatCard
          label="Total nilai kontrak"
          value={formatIDR(totalBudget)}
          icon={<Wallet className="size-[18px]" strokeWidth={1.75} />}
          footnote={
            <>
              Rata-rata{" "}
              <span className="figure tabular-nums text-foreground">
                {formatIDR(averageBudget)}
              </span>{" "}
              per proyek
            </>
          }
        />
      </div>
    </section>
  );
}
