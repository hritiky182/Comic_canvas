import { createFileRoute, Link } from "@/components/routing-compat";
import { BookOpen, FileText, Eye, Users, DollarSign, Plus } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/DataTable";
import { MOCK_COMICS } from "@/utils/mockData";
import { compactNumber, timeAgo } from "@/utils/format";
import type { Comic } from "@/types";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/creator/")({ component: CreatorDashboard });

export default function CreatorDashboard() {
  const comics = MOCK_COMICS.slice(0, 6);

  const columns: Column<Comic>[] = [
    {
      key: "title", header: "Title",
      render: (c) => (
        <div className="flex items-center gap-3">
          <img src={c.coverUrl} alt="" className="h-10 w-8 rounded object-cover" />
          <div className="min-w-0">
            <div className="truncate font-medium">{c.title}</div>
            <div className="text-xs text-muted-foreground">{c.genres[0]}</div>
          </div>
        </div>
      ),
    },
    { key: "status", header: "Status",
      render: (c) => <Badge variant="secondary" className="capitalize">{c.status}</Badge> },
    { key: "totalChapters", header: "Chapters" },
    { key: "views", header: "Views",
      render: (c) => compactNumber(c.views) },
    { key: "updatedAt", header: "Updated",
      render: (c) => timeAgo(c.updatedAt) },
  ];

  return (
    <div className="px-4 py-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Studio dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your performance this week.</p>
        </div>
        <Button asChild><Link to="/creator/comics"><Plus className="mr-1.5 h-4 w-4" />New comic</Link></Button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Comics" value="12" icon={BookOpen} />
        <StatCard label="Chapters" value="218" icon={FileText} delta="+6 this week" />
        <StatCard label="Views" value="184.3K" icon={Eye} delta="+12.4%" />
        <StatCard label="Subscribers" value="9.2K" icon={Users} delta="+340" />
        <StatCard label="Revenue" value="$1,420" icon={DollarSign} delta="+18%" />
      </div>

      <div className="mt-10 rounded-xl border border-border bg-card p-6">
        <h2 className="text-base font-semibold">Views — last 14 days</h2>
        <ChartPlaceholder />
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Your comics</h2>
          <Button asChild variant="ghost" size="sm"><Link to="/creator/comics">Manage all</Link></Button>
        </div>
        <DataTable columns={columns} data={comics} />
      </div>
    </div>
  );
}

function ChartPlaceholder() {
  // Static SVG sparkline so we don't pull recharts into this page yet.
  const points = [10, 22, 18, 30, 26, 38, 33, 48, 42, 60, 55, 68, 63, 78];
  const max = Math.max(...points);
  const w = 100, h = 30;
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"} ${(i / (points.length - 1)) * w} ${h - (p / max) * h}`).join(" ");
  return (
    <div className="mt-4 h-44 w-full">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill="url(#g)" />
        <path d={d} fill="none" stroke="var(--color-primary)" strokeWidth="0.6" />
      </svg>
    </div>
  );
}