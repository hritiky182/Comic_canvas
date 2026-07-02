import type { Comic } from "@/types";
import { ComicCard } from "./ComicCard";

export function ComicGrid({ comics, ranked = false }: { comics: Comic[]; ranked?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {comics.map((c, i) => (
        <ComicCard key={c.id} comic={c} rank={ranked ? i + 1 : undefined} />
      ))}
    </div>
  );
}