import { createFileRoute } from "@/components/routing-compat";
import { DataTable, type Column } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Report { id: string; type: string; target: string; reporter: string; status: string; createdAt: string }
const ROWS: Report[] = [
  { id: "r1", type: "Spam comment", target: "Ch. 12 · Solo Ascension", reporter: "@rin_reads", status: "Open", createdAt: "2h ago" },
  { id: "r2", type: "Copyright", target: "Series · Bitter Honey", reporter: "@kenji.draws", status: "In review", createdAt: "1d ago" },
  { id: "r3", type: "Harassment", target: "User @vex", reporter: "@softmoon", status: "Resolved", createdAt: "3d ago" },
];

export const Route = createFileRoute("/admin/reports")({ component: AdminReports });

export default function AdminReports() {
  const cols: Column<Report>[] = [
    { key: "type", header: "Type" },
    { key: "target", header: "Target" },
    { key: "reporter", header: "Reporter" },
    { key: "status", header: "Status",
      render: (r) => (
        <Badge variant={r.status === "Resolved" ? "secondary" : "default"} className="capitalize">{r.status}</Badge>
      ) },
    { key: "createdAt", header: "Filed" },
    { key: "actions", header: "",
      render: () => <Button variant="ghost" size="sm">Review</Button> },
  ];
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Reports</h1>
      <p className="mt-1 text-sm text-muted-foreground">Investigate flagged content and users.</p>
      <div className="mt-6"><DataTable columns={cols} data={ROWS} /></div>
    </div>
  );
}