import { Link } from "@/components/routing-compat";
import type { Genre } from "@/types";

export function GenreChip({ genre }: { genre: Genre }) {
  return (
    <Link
      to="/explore"
      className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary"
    >
      {genre.name}
    </Link>
  );
}