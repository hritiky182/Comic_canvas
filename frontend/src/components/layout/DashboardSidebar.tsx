import { Link, useRouterState } from "@/components/routing-compat";
import { type LucideIcon, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/constants";

export interface NavItem { to: string; label: string; icon: LucideIcon; exact?: boolean }

export function DashboardSidebar({ title, items }: { title: string; items: NavItem[] }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden w-60 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex lg:flex-col">
      <Link to="/" className="flex items-center gap-2 border-b border-sidebar-border px-5 py-4">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <BookOpen className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <div className="text-sm font-bold">{APP_NAME}</div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{title}</div>
        </div>
      </Link>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {items.map((item) => {
          const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-primary/15 text-sidebar-primary"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-4 text-xs text-muted-foreground">
        v1.0 · Studio
      </div>
    </aside>
  );
}