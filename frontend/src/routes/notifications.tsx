import { createFileRoute } from "@/components/routing-compat";
import { Bell, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOCK_NOTIFICATIONS } from "@/utils/mockData";
import { timeAgo } from "@/utils/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Panelverse" }] }),
  component: NotificationsPage,
});

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">Chapter drops, replies, and account updates.</p>
        </div>
        <Button variant="outline" size="sm"><CheckCheck className="mr-1.5 h-4 w-4" />Mark all read</Button>
      </div>

      <ul className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
        {MOCK_NOTIFICATIONS.map((n) => (
          <li key={n.id} className={cn("flex items-start gap-3 px-4 py-4", !n.read && "bg-primary/5")}>
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
              <Bell className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-sm font-medium">
                {n.title}
                {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
            </div>
            <div className="text-xs text-muted-foreground">{timeAgo(n.createdAt)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}