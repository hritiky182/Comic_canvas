import { createFileRoute } from "@/components/routing-compat";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { MOCK_COMICS } from "@/utils/mockData";
import type { Comic } from "@/types";

export const Route = createFileRoute("/admin/content")({ component: AdminContent });

export default function AdminContent() {
  const cols: Column<Comic>[] = [
    { key: "title", header: "Title",
      render: (c) => (
        <div className="flex items-center gap-3">
          <img src={c.coverUrl} alt="" className="h-10 w-8 rounded object-cover" />
          <div><div className="font-medium">{c.title}</div><div className="text-xs text-muted-foreground">by {c.author}</div></div>
        </div>
      ) },
    { key: "status", header: "Status",
      render: (c) => <Badge variant="secondary" className="capitalize">{c.status}</Badge> },
    { key: "totalChapters", header: "Chapters" },
    { key: "actions", header: "",
      render: () => (
        <div className="flex justify-end gap-2">
          <Button variant="ghost" size="sm">Review</Button>
          <Button variant="ghost" size="sm" className="text-destructive">Unpublish</Button>
        </div>
      ) },
  ];
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Content moderation</h1>
      <p className="mt-1 text-sm text-muted-foreground">Review and moderate published series.</p>
      <div className="mt-6"><DataTable columns={cols} data={MOCK_COMICS.slice(0, 10)} /></div>
    </div>
  );
}