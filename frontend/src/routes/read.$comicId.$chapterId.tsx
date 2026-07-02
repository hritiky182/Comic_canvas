import { createFileRoute, Link, notFound, useRouter } from "@/components/routing-compat";
import { ArrowLeft, ChevronLeft, ChevronRight, List, Lock, Maximize2, Crown, Heart } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_CHAPTERS, MOCK_COMICS } from "@/utils/mockData";
import { compactNumber, timeAgo } from "@/utils/format";
import { chapterApi } from "@/api/chapterApi";
import { CommentSection } from "@/components/comic/CommentSection";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/read/$comicId/$chapterId")({
  loader: ({ params }) => {
    const comic = MOCK_COMICS.find((c) => c.id === params.comicId);
    const chapter = MOCK_CHAPTERS.find((c) => c.id === params.chapterId);
    if (!comic || !chapter) throw notFound();
    const idx = MOCK_CHAPTERS.findIndex((c) => c.id === chapter.id);
    return {
      comic,
      chapter,
      prev: MOCK_CHAPTERS[idx - 1]?.id ?? null,
      next: MOCK_CHAPTERS[idx + 1]?.id ?? null,
    };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.comic.title} · Ch. ${loaderData.chapter.number}` : "Read" }],
  }),
  component: ReaderPage,
});

function ReaderPageImage({ src, alt }: { src: string; alt: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div className="relative w-full bg-zinc-950/40 min-h-[300px] overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`block w-full transition-all duration-700 ease-out ${
          isLoaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-98 blur-sm"
        }`}
      />
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/60">
          <div className="h-6 w-6 animate-pulse rounded bg-white/10" />
        </div>
      )}
    </div>
  );
}

export default function ReaderPage() {
  const { comic, chapter: initialChapter, prev, next } = Route.useLoaderData();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  
  const [progress, setProgress] = useState(0);
  
  // Infinite scroll chapters state
  const [loadedChapters, setLoadedChapters] = useState<typeof initialChapter[]>([initialChapter]);
  const [activeChapter, setActiveChapter] = useState(initialChapter);
  const [isLoadingNext, setIsLoadingNext] = useState(false);
  
  // Chapter Liking States
  const [likedChapters, setLikedChapters] = useState<Record<string, boolean>>({});
  const [likesCounts, setLikesCounts] = useState<Record<string, number>>({
    [initialChapter.id]: initialChapter.likes || 0
  });
  const [loadingLike, setLoadingLike] = useState(false);

  // Intersection observer to track which chapter is currently in view
  const chapterRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const loadingNextRef = useRef(false);

  useEffect(() => {
    // Reset loaded chapters when the route parameters change directly
    setLoadedChapters([initialChapter]);
    setActiveChapter(initialChapter);
    setLikesCounts(prev => ({ ...prev, [initialChapter.id]: initialChapter.likes || 0 }));
    loadingNextRef.current = false;
    setIsLoadingNext(false);
  }, [initialChapter]);

  // Scroll handler for reading progress
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setProgress(Math.min(100, Math.max(0, p)));

      // Auto-load next chapter when near the bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 900) {
        if (loadingNextRef.current) return;
        
        const lastLoaded = loadedChapters[loadedChapters.length - 1];
        const nextIdx = MOCK_CHAPTERS.findIndex((ch) => ch.id === lastLoaded.id) + 1;
        const nextCh = MOCK_CHAPTERS[nextIdx];
        if (nextCh && !loadedChapters.some(c => c.id === nextCh.id)) {
          if (!nextCh.isPremium) {
            loadingNextRef.current = true;
            setIsLoadingNext(true);
            toast.info(`Loading Chapter ${nextCh.number}...`);
            
            setTimeout(() => {
              setLoadedChapters((prev) => {
                if (prev.some(c => c.id === nextCh.id)) return prev;
                return [...prev, nextCh];
              });
              setLikesCounts(prev => ({ ...prev, [nextCh.id]: nextCh.likes || 0 }));
              setIsLoadingNext(false);
              loadingNextRef.current = false;
            }, 1000);
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [loadedChapters]);

  // Intersection observer to detect active chapter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chId = entry.target.getAttribute("data-chapter-id");
            const foundCh = loadedChapters.find(c => c.id === chId);
            if (foundCh) {
              setActiveChapter(foundCh);
              // Silently update URL to match the current chapter
              window.history.replaceState(
                null,
                "",
                `/read/${comic.id}/${foundCh.id}`
              );
            }
          }
        });
      },
      { 
        rootMargin: "-20% 0px -60% 0px", 
        threshold: 0 
      }
    );

    Object.values(chapterRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loadedChapters, comic.id]);

  const handleLikeChapter = async (chId: string) => {
    if (!isAuthenticated) {
      toast.error("Please sign in to like chapters");
      return;
    }
    setLoadingLike(true);
    const currentlyLiked = !!likedChapters[chId];
    try {
      await chapterApi.like(chId);
      setLikedChapters(prev => ({ ...prev, [chId]: !currentlyLiked }));
      setLikesCounts(prev => ({
        ...prev,
        [chId]: currentlyLiked ? Math.max(0, (prev[chId] || 0) - 1) : (prev[chId] || 0) + 1
      }));
      toast.success(currentlyLiked ? "Removed like" : "Liked chapter!");
    } catch (err) {
      setLikedChapters(prev => ({ ...prev, [chId]: !currentlyLiked }));
      setLikesCounts(prev => ({
        ...prev,
        [chId]: currentlyLiked ? Math.max(0, (prev[chId] || 0) - 1) : (prev[chId] || 0) + 1
      }));
      toast.success(currentlyLiked ? "Removed like (Simulated)" : "Liked chapter (Simulated)!");
    } finally {
      setLoadingLike(false);
    }
  };

  if (initialChapter.isPremium) {
    return <PaywallScreen comicId={comic.id} />;
  }

  // Get index relative to active chapter
  const activeIdx = MOCK_CHAPTERS.findIndex(c => c.id === activeChapter.id);
  const activePrevId = MOCK_CHAPTERS[activeIdx - 1]?.id ?? null;
  const activeNextId = MOCK_CHAPTERS[activeIdx + 1]?.id ?? null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Reader header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
          <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <Link to="/comic/$comicId" params={{ comicId: comic.id }}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{comic.title}</div>
            <div className="truncate text-xs text-white/60">Ch. {activeChapter.number} — {activeChapter.title}</div>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"
            onClick={() => document.documentElement.requestFullscreen?.()}>
            <Maximize2 className="h-4 w-4" />
          </Button>
          <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <Link to="/comic/$comicId" params={{ comicId: comic.id }}>
              <List className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <Progress value={progress} className="h-0.5 rounded-none bg-white/10" />
      </header>

      {/* Pages Container */}
      <div className="mx-auto max-w-3xl">
        {loadedChapters.map((ch) => (
          <div
            key={ch.id}
            data-chapter-id={ch.id}
            ref={(el) => { chapterRefs.current[ch.id] = el; }}
            className="border-b border-white/10 pb-8"
          >
            {/* Pages */}
            <div className="space-y-0">
              {ch.pages.map((src: string, i: number) => (
                <ReaderPageImage
                  key={i}
                  src={src}
                  alt={`Ch ${ch.number} - Page ${i + 1}`}
                />
              ))}
            </div>

            {/* Chapter end stats & Liking */}
            <div className="px-4 py-8 text-center bg-zinc-950/40">
              <h4 className="text-sm font-medium text-white/70">Finished Chapter {ch.number}</h4>
              <p className="text-xs text-white/40 mt-1">{ch.title}</p>
              
              <div className="mt-4 flex justify-center">
                <Button
                  variant={likedChapters[ch.id] ? "default" : "outline"}
                  onClick={() => handleLikeChapter(ch.id)}
                  disabled={loadingLike}
                  className={`gap-1.5 ${likedChapters[ch.id] ? "bg-red-600 hover:bg-red-700 text-white" : "border-white/20 bg-white/5 text-white hover:bg-white/10"}`}
                >
                  <Heart className={`h-4 w-4 ${likedChapters[ch.id] ? "fill-current text-white" : ""}`} />
                  {likedChapters[ch.id] ? "Liked Chapter" : "Like Chapter"} ({compactNumber(likesCounts[ch.id] ?? 0)})
                </Button>
              </div>
            </div>
          </div>
        ))}
        
        {isLoadingNext && (
          <div className="flex flex-col items-center justify-center py-16 bg-zinc-950/20 border-b border-white/10">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
            <p className="text-xs text-white/50 mt-3 animate-pulse">Loading next chapter...</p>
          </div>
        )}
      </div>

      {/* Chapter nav for the active chapter */}
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="outline"
            disabled={!activePrevId}
            className="border-white/20 bg-white/5 text-white hover:bg-white/10"
            onClick={() => activePrevId && router.navigate({ to: "/read/$comicId/$chapterId", params: { comicId: comic.id, chapterId: activePrevId } })}
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Previous
          </Button>
          <div className="text-sm text-white/70">Chapter {activeChapter.number}</div>
          <Button
            disabled={!activeNextId}
            onClick={() => activeNextId && router.navigate({ to: "/read/$comicId/$chapterId", params: { comicId: comic.id, chapterId: activeNextId } })}
          >
            Next <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Comments section */}
      <section className="mx-auto max-w-3xl px-4 pb-20 border-t border-white/10 pt-10">
        <CommentSection chapterId={activeChapter.id} />
      </section>
    </div>
  );
}

function PaywallScreen({ comicId }: { comicId: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-2xl border border-primary/30 bg-card p-8 text-center">
        <span className="grid mx-auto h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary">
          <Lock className="h-6 w-6" />
        </span>
        <Badge className="mt-4 gap-1 bg-primary text-primary-foreground"><Crown className="h-3 w-3" />Premium chapter</Badge>
        <h2 className="mt-3 text-2xl font-bold">Unlock this chapter</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Subscribe to Premium for unlimited access to every chapter, early drops, and an ad-free reader.
        </p>
        <ul className="mt-5 space-y-2 text-left text-sm">
          <li>· Unlimited premium chapters</li>
          <li>· Early access drops</li>
          <li>· Ad-free reading</li>
        </ul>
        <div className="mt-6 flex flex-col gap-2">
          <Button asChild size="lg"><Link to="/subscribe">See plans</Link></Button>
          <Button asChild variant="ghost"><Link to="/comic/$comicId" params={{ comicId }}>Back to series</Link></Button>
        </div>
      </div>
    </div>
  );
}