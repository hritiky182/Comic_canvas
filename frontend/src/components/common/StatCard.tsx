import type { LucideIcon } from "lucide-react";

export function StatCard({
  label, value, delta, icon: Icon,
}: { label: string; value: string; delta?: string; icon: LucideIcon }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-2xl font-bold">{value}</div>
          {delta && <div className="mt-1 text-xs text-primary">{delta}</div>}
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground">
          <Icon className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}