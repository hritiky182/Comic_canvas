import { createFileRoute, Link, Outlet } from "@/components/routing-compat";
import { BookOpen } from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/constants";

function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/15 backdrop-blur">
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold">{APP_NAME}</span>
          </Link>
          <div>
            <h2 className="text-4xl font-black leading-tight">Read more.<br/>Miss less.</h2>
            <p className="mt-4 max-w-sm text-white/85">{APP_TAGLINE} Follow your favorite series, get drop alerts, and pick up right where you left off.</p>
          </div>
          <p className="text-xs text-white/60">© {new Date().getFullYear()} {APP_NAME}</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-sm">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;

export const Route = createFileRoute("/auth")({
  component: AuthLayout,
});