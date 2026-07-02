import { createFileRoute, Link } from "@/components/routing-compat";
import { ArrowRight, Flame, Sparkles, Clock, History, Compass, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ComicRow } from "@/components/comic/ComicRow";
import { GenreChip } from "@/components/common/GenreChip";
import { MOCK_COMICS } from "@/utils/mockData";
import { GENRES, APP_NAME, APP_TAGLINE } from "@/constants";
import { compactNumber } from "@/utils/format";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${APP_NAME} — Vertical comics, endlessly scrolling` },
      { name: "description", content: "Read, follow, and publish vertical webcomics. New chapters every day." },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: APP_TAGLINE },
    ],
  }),
  component: HomePage,
});

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const featured = MOCK_COMICS[0];
  const trending = MOCK_COMICS.slice(0, 10);
  const popular = MOCK_COMICS.slice(2, 12);
  const recent = MOCK_COMICS.slice(4, 14);
  const recommended = MOCK_COMICS.slice(6, 16);
  const continueReading = MOCK_COMICS.slice(1, 7);

  return (
    <div className="pb-20">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img
          src={featured.bannerUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/20" />
        <div className="absolute inset-0 gradient-hero opacity-20 mix-blend-overlay" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-16 pb-20 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center md:pt-24 md:pb-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Featured today
            </span>
            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
              {featured.title}
            </h1>
            <p className="mt-3 text-sm font-medium text-muted-foreground">
              by {featured.author} · {featured.genres.join(" · ")}
            </p>
            <p className="mt-5 max-w-xl text-base text-muted-foreground">{featured.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/read/$comicId/$chapterId" params={{ comicId: featured.id, chapterId: "ch1" }}>
                  Start reading <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/comic/$comicId" params={{ comicId: featured.id }}>View series</Link>
              </Button>
            </div>
            <div className="mt-7 flex gap-7 text-sm text-muted-foreground">
              <div><span className="font-semibold text-foreground">{compactNumber(featured.views)}</span> views</div>
              <div><span className="font-semibold text-foreground">{compactNumber(featured.likes)}</span> likes</div>
              <div><span className="font-semibold text-foreground">{featured.totalChapters}</span> chapters</div>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-border shadow-2xl">
            <img src={featured.coverUrl} alt={featured.title} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-12 sm:px-6">
        {isAuthenticated && (
          <section>
            <SectionHeader title="Continue reading" subtitle="Pick up where you left off" href="/library" />
            <ComicRow comics={continueReading} />
          </section>
        )}

        <section>
          <SectionHeader title="Trending now" subtitle="What everyone's reading this week" href="/explore" />
          <ComicRow comics={trending} ranked />
        </section>

        <section>
          <SectionHeader title="Most popular" subtitle="All-time community favorites" href="/explore" />
          <ComicRow comics={popular} />
        </section>

        <section>
          <SectionHeader title="Recently updated" subtitle="Fresh chapters dropped today" href="/explore" />
          <ComicRow comics={recent} />
        </section>

        <section>
          <SectionHeader title="Recommended for you" subtitle="Hand-picked by our editors" href="/explore" />
          <ComicRow comics={recommended} />
        </section>

        <section>
          <SectionHeader title="Browse by genre" />
          <div className="flex flex-wrap gap-2">
            {GENRES.map((g) => <GenreChip key={g.id} genre={g} />)}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 p-8 sm:p-12">
          <div className="absolute inset-0 gradient-hero opacity-15" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                <Crown className="h-3.5 w-3.5" /> Premium
              </span>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">Unlock the full catalog</h3>
              <p className="mt-2 max-w-lg text-sm text-muted-foreground">
                Read every chapter, get early access drops, and support creators directly. Cancel anytime.
              </p>
            </div>
            <Button asChild size="lg">
              <Link to="/subscribe">See plans <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

// silence unused warnings for icons reserved for upcoming sections
void Flame; void Clock; void History; void Compass;