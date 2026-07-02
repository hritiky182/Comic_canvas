import { createFileRoute, Outlet, useRouter } from "@/components/routing-compat";
import { LayoutDashboard, BookOpen, FileText, Calendar, BarChart3, MessageSquare, Settings } from "lucide-react";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/creator")({
  component: CreatorLayout,
});

export default function CreatorLayout() {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (role !== "creator" && role !== "admin") {
      toast.error("Access denied. Creator role required.");
      router.navigate({ to: "/auth/login" });
    }
  }, [role, router]);

  if (role !== "creator" && role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground animate-pulse">Checking credentials...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar
        title="Creator Studio"
        items={[
          { to: "/creator", label: "Dashboard", icon: LayoutDashboard, exact: true },
          { to: "/creator/comics", label: "Comics", icon: BookOpen },
          { to: "/creator/chapters", label: "Chapters", icon: FileText },
          { to: "/creator/schedule", label: "Scheduling", icon: Calendar },
          { to: "/creator/analytics", label: "Analytics", icon: BarChart3 },
          { to: "/creator/comments", label: "Comments", icon: MessageSquare },
          { to: "/creator/settings", label: "Settings", icon: Settings },
        ]}
      />
      <main className="min-w-0 flex-1"><Outlet /></main>
    </div>
  );
}