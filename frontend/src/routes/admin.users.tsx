import { createFileRoute } from "@/components/routing-compat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

interface Row { id: string; username: string; email: string; role: string; plan: string; joined: string }
const ROWS: Row[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `u${i + 1}`,
  username: ["rin_reads", "kenji.draws", "panel_addict", "softmoon", "vex", "ari_b", "noor", "kira"][i % 8] + (i > 7 ? i : ""),
  email: `user${i + 1}@panelverse.app`,
  role: i === 0 ? "admin" : i % 4 === 0 ? "creator" : "reader",
  plan: i % 3 === 0 ? "Premium" : "Free",
  joined: `${2 + i % 8}mo ago`,
}));

export const Route = createFileRoute("/admin/users")({ component: AdminUsers });

export default function AdminUsers() {
  const cols: Column<Row>[] = [
    { key: "username", header: "User",
      render: (r) => (
        <div>
          <div className="font-medium">@{r.username}</div>
          <div className="text-xs text-muted-foreground">{r.email}</div>
        </div>
      ) },
    { key: "role", header: "Role",
      render: (r) => <Badge variant="secondary" className="capitalize">{r.role}</Badge> },
    { key: "plan", header: "Plan" },
    { key: "joined", header: "Joined" },
    { key: "actions", header: "",
      render: () => <Button variant="ghost" size="sm">Manage</Button> },
  ];

  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Users</h1>
      <p className="mt-1 text-sm text-muted-foreground">Search, filter, and manage member accounts.</p>
      <div className="mt-6 max-w-md">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search users…" />
        </div>
      </div>
      <div className="mt-6"><DataTable columns={cols} data={ROWS} /></div>
    </div>
  );
}