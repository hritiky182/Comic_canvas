import { createFileRoute, Outlet, useRouter } from "@/components/routing-compat";
import { LayoutDashboard, Users, FileWarning, Flag, BarChart3 } from "lucide-react";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

export default function AdminLayout() {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (role !== "admin") {
      toast.error("Access denied. Admin role required.");
      router.navigate({ to: "/auth/login" });
    }
  }, [role, router]);

  if (role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground animate-pulse">Checking credentials...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar
        title="Admin"
        items={[
          { to: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
          { to: "/admin/users", label: "Users", icon: Users },
          { to: "/admin/content", label: "Content", icon: FileWarning },
          { to: "/admin/reports", label: "Reports", icon: Flag },
          { to: "/admin/analytics", label: "Platform analytics", icon: BarChart3 },
        ]}
      />
      <main className="min-w-0 flex-1"><Outlet /></main>
    </div>
  );
}