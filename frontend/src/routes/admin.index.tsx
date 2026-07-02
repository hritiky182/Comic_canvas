import { createFileRoute } from "@/components/routing-compat";
import { Users, BookOpen, DollarSign, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";

export const Route = createFileRoute("/admin/")({ component: AdminOverview });

export default function AdminOverview() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Platform overview</h1>
      <p className="mt-1 text-sm text-muted-foreground">Top-line metrics across Panelverse.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Users" value="48.2K" icon={Users} delta="+1,209 this week" />
        <StatCard label="Comics" value="1,840" icon={BookOpen} delta="+34 this week" />
        <StatCard label="MRR" value="$28.4K" icon={DollarSign} delta="+6.1%" />
        <StatCard label="Open reports" value="12" icon={AlertTriangle} />
      </div>
    </div>
  );
}