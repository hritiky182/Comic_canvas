import { createFileRoute } from "@/components/routing-compat";
import { Eye, Users, DollarSign, BookOpen } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { DataTable, type Column } from "@/components/common/DataTable";
import { MOCK_COMICS } from "@/utils/mockData";
import { compactNumber } from "@/utils/format";
import type { Comic } from "@/types";

export const Route = createFileRoute("/creator/analytics")({ component: CreatorAnalytics });

export default function CreatorAnalytics() {
  const columns: Column<Comic>[] = [
    { key: "title", header: "Title" },
    { key: "views", header: "Views", render: (c) => compactNumber(c.views) },
    { key: "likes", header: "Likes", render: (c) => compactNumber(c.likes) },
    { key: "rating", header: "Rating", render: (c) => c.rating.toFixed(2) },
  ];

  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Analytics</h1>
      <p className="mt-1 text-sm text-muted-foreground">Performance across all of your series.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total views" value="1.24M" icon={Eye} delta="+8.1%" />
        <StatCard label="Unique readers" value="218K" icon={Users} delta="+3.4%" />
        <StatCard label="Subscribers" value="9.2K" icon={BookOpen} delta="+340" />
        <StatCard label="Revenue (30d)" value="$4,820" icon={DollarSign} delta="+22%" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <PlaceholderChart title="Views over time" />
        <PlaceholderChart title="Revenue over time" />
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-base font-semibold">Top performing comics</h2>
        <DataTable columns={columns} data={MOCK_COMICS.slice(0, 8)} />
      </div>
    </div>
  );
}

function PlaceholderChart({ title }: { title: string }) {
  const points = Array.from({ length: 20 }).map((_, i) => 20 + Math.sin(i / 2) * 20 + i * 1.5);
  const max = Math.max(...points), w = 100, h = 30;
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"} ${(i / (points.length - 1)) * w} ${h - (p / max) * h}`).join(" ");
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-sm font-semibold">{title}</h3>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="mt-4 h-48 w-full">
        <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill="var(--color-primary)" opacity="0.15" />
        <path d={d} fill="none" stroke="var(--color-primary)" strokeWidth="0.6" />
      </svg>
    </div>
  );
}