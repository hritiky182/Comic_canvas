import type { Comic } from "@/types";
import { ComicCard } from "./ComicCard";

export function ComicRow({ comics, ranked = false }: { comics: Comic[]; ranked?: boolean }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-4 sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {comics.map((c, i) => (
          <div key={c.id} className="w-40 shrink-0 sm:w-auto">
            <ComicCard comic={c} rank={ranked ? i + 1 : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
}