import { createFileRoute, Link } from "@/components/routing-compat";
import { BookOpen, Bookmark, History, Crown, Bell } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ComicRow } from "@/components/comic/ComicRow";
import { MOCK_COMICS, MOCK_NOTIFICATIONS } from "@/utils/mockData";
import { Button } from "@/components/ui/button";
import { timeAgo } from "@/utils/format";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Your dashboard — Panelverse" }] }),
  component: ReaderDashboard,
});

export default function ReaderDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Hi there 👋</h1>
      <p className="mt-1 text-sm text-muted-foreground">Here's what's waiting for you today.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Saved" value="24" icon={Bookmark} />
        <StatCard label="Following" value="11" icon={BookOpen} delta="+2 this week" />
        <StatCard label="History" value="183" icon={History} />
        <StatCard label="Plan" value="Free" icon={Crown} delta="Upgrade →" />
      </div>

      <div className="mt-12 space-y-12">
        <section>
          <SectionHeader title="Continue reading" href="/library" />
          <ComicRow comics={MOCK_COMICS.slice(0, 6)} />
        </section>
        <section>
          <SectionHeader title="From your subscriptions" href="/library" />
          <ComicRow comics={MOCK_COMICS.slice(6, 12)} />
        </section>
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent activity</h2>
            <Button asChild variant="ghost" size="sm"><Link to="/notifications">All notifications</Link></Button>
          </div>
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {MOCK_NOTIFICATIONS.slice(0, 4).map((n) => (
              <li key={n.id} className="flex items-start gap-3 px-4 py-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
                  <Bell className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{n.title}</div>
                  <div className="text-xs text-muted-foreground">{n.body}</div>
                </div>
                <div className="text-xs text-muted-foreground">{timeAgo(n.createdAt)}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}