import { createFileRoute } from "@/components/routing-compat";
import { MOCK_COMMENTS } from "@/utils/mockData";
import { timeAgo } from "@/utils/format";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/creator/comments")({ component: CreatorComments });

export default function CreatorComments() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Comments</h1>
      <p className="mt-1 text-sm text-muted-foreground">Reply, pin, or moderate reader comments.</p>

      <ul className="mt-8 space-y-4">
        {MOCK_COMMENTS.map((c) => (
          <li key={c.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold">@{c.authorName}</span>
              <span className="text-xs text-muted-foreground">on Ch. 23 · {timeAgo(c.createdAt)}</span>
            </div>
            <p className="mt-1.5 text-sm">{c.content}</p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="outline">Reply</Button>
              <Button size="sm" variant="ghost">Pin</Button>
              <Button size="sm" variant="ghost" className="text-destructive">Remove</Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}