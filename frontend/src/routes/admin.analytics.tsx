import { createFileRoute } from "@/components/routing-compat";
import { StatCard } from "@/components/common/StatCard";
import { Users, BookOpen, DollarSign, Activity } from "lucide-react";

export const Route = createFileRoute("/admin/analytics")({ component: AdminAnalytics });

export default function AdminAnalytics() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Platform analytics</h1>
      <p className="mt-1 text-sm text-muted-foreground">Engagement, growth, and revenue.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="DAU" value="12.4K" icon={Activity} delta="+4.2%" />
        <StatCard label="MAU" value="184K" icon={Users} delta="+12%" />
        <StatCard label="Avg. chapters / reader" value="3.8" icon={BookOpen} />
        <StatCard label="ARPU" value="$0.58" icon={DollarSign} delta="+8%" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {["Daily active users", "Revenue trend"].map((title) => (
          <div key={title} className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-sm font-semibold">{title}</h3>
            <div className="mt-4 h-48 rounded-md bg-gradient-to-b from-primary/15 to-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
}