import { Link } from "@/components/routing-compat";
import type { Comic } from "@/types";
import { Badge } from "@/components/ui/badge";
import { compactNumber } from "@/utils/format";
import { Eye, Flame, Lock } from "lucide-react";

export function ComicCard({ comic, rank }: { comic: Comic; rank?: number }) {
  return (
    <Link
      to="/comic/$comicId"
      params={{ comicId: comic.id }}
      className="group block transition-all duration-300 hover:-translate-y-1.5"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted border border-white/5 shadow-md group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] group-hover:border-primary/40 transition-all duration-500">
        <img
          src={comic.coverUrl}
          alt={comic.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

        {rank !== undefined && (
          <div className="absolute left-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-lg bg-black/70 text-sm font-black text-white border border-white/10 backdrop-blur-md shadow-md">
            {rank}
          </div>
        )}

        {comic.isPremium && (
          <Badge className="absolute right-2.5 top-2.5 gap-1.5 bg-primary/90 text-primary-foreground border border-white/10 backdrop-blur-sm shadow-md animate-pulse">
            <Lock className="h-3 w-3" /> Premium
          </Badge>
        )}

        <div className="absolute inset-x-0 bottom-0 p-3.5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center justify-between text-[11px] font-semibold text-white/80">
            <span className="inline-flex items-center gap-1 group-hover:text-white transition-colors duration-300">
              <Eye className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
              {compactNumber(comic.views)}
            </span>
            <span className="inline-flex items-center gap-1 group-hover:text-white transition-colors duration-300">
              <Flame className="h-3 w-3 text-muted-foreground group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
              {compactNumber(comic.likes)}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-2.5 px-0.5 transition-colors duration-300">
        <h3 className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-300">{comic.title}</h3>
        <p className="mt-0.5 truncate text-xs text-muted-foreground transition-all duration-300 group-hover:text-muted-foreground/80">{comic.author} · {comic.genres[0]}</p>
      </div>
    </Link>
  );
}