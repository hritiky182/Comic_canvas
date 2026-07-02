import { Outlet, useRouterState } from "@/components/routing-compat";
import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";

/**
 * Wraps every route. Hides the public chrome on immersive surfaces:
 *   /read/* (full-bleed comic reader)
 *   /auth/* (auth pages own their layout)
 *   /creator/*, /admin/* (dashboards own their sidebar layout)
 */
export function AppShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const immersive =
    pathname.startsWith("/read/") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/creator") ||
    pathname.startsWith("/admin");

  if (immersive) return <Outlet />;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}