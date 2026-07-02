import { createFileRoute } from "@/components/routing-compat";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { ComicGrid } from "@/components/comic/ComicGrid";
import { MOCK_COMICS } from "@/utils/mockData";
import { GENRES, SORT_OPTIONS, COMIC_STATUSES } from "@/constants";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [{ title: "Explore comics — Panelverse" }] }),
  component: ExplorePage,
});

export default function ExplorePage() {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState<string | "all">("all");
  const [status, setStatus] = useState<string | "all">("all");
  const [sort, setSort] = useState("trending");
  const [visible, setVisible] = useState(18);

  const filtered = useMemo(() => {
    let list = MOCK_COMICS;
    if (q) list = list.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()));
    if (genre !== "all") list = list.filter((c) => c.genres.some((g) => g.toLowerCase() === genre));
    if (status !== "all") list = list.filter((c) => c.status === status);
    if (sort === "popular") list = [...list].sort((a, b) => b.likes - a.likes);
    if (sort === "recent") list = [...list].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [q, genre, status, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Explore comics</h1>
        <p className="text-sm text-muted-foreground">Browse {MOCK_COMICS.length}+ series across every genre.</p>
      </div>

      <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title…"
            className="pl-9"
          />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full md:w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            {COMIC_STATUSES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-full md:w-44"><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          onClick={() => setGenre("all")}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-medium transition",
            genre === "all" ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:border-primary",
          )}
        >All</button>
        {GENRES.map((g) => (
          <button
            key={g.id}
            onClick={() => setGenre(g.slug)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition",
              genre === g.slug ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:border-primary",
            )}
          >{g.name}</button>
        ))}
      </div>

      <div className="mt-8">
        <ComicGrid comics={filtered.slice(0, visible)} />
      </div>
      {visible < filtered.length && (
        <div className="mt-10 flex justify-center">
          <Button variant="outline" onClick={() => setVisible((v) => v + 18)}>Load more</Button>
        </div>
      )}
    </div>
  );
}