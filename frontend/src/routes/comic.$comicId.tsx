import { createFileRoute, Link, notFound } from "@/components/routing-compat";
import { Bookmark, Crown, Eye, Flame, Lock, Play, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_COMICS, MOCK_CHAPTERS } from "@/utils/mockData";
import { compactNumber, timeAgo } from "@/utils/format";
import { useState } from "react";
import { comicApi } from "@/api/comicApi";
import { CommentSection } from "@/components/comic/CommentSection";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/comic/$comicId")({
  loader: ({ params }) => {
    const comic = MOCK_COMICS.find((c) => c.id === params.comicId);
    if (!comic) throw notFound();
    return { comic };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.comic.title} — Panelverse` : "Comic" },
      { name: "description", content: loaderData?.comic.description ?? "" },
    ],
  }),
  component: ComicDetailPage,
});

export default function ComicDetailPage() {
  const { comic: initialComic } = Route.useLoaderData();
  const { isAuthenticated } = useAuth();
  const chapters = MOCK_CHAPTERS;

  const [comic, setComic] = useState(initialComic);
  const [isLiked, setIsLiked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loadingLike, setLoadingLike] = useState(false);
  const [loadingSub, setLoadingSub] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to like comics");
      return;
    }
    setLoadingLike(true);
    try {
      await comicApi.like(comic.id);
      setIsLiked(!isLiked);
      setComic((prev: any) => ({
        ...prev,
        likes: isLiked ? prev.likes - 1 : prev.likes + 1,
      }));
      toast.success(isLiked ? "Removed like" : "Liked comic!");
    } catch (err) {
      // Simulate locally
      setIsLiked(!isLiked);
      setComic((prev: any) => ({
        ...prev,
        likes: isLiked ? prev.likes - 1 : prev.likes + 1,
      }));
      toast.success(isLiked ? "Removed like (Simulated)" : "Liked comic (Simulated)!");
    } finally {
      setLoadingLike(false);
    }
  };

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to subscribe");
      return;
    }
    setLoadingSub(true);
    try {
      await comicApi.subscribe(comic.id);
      setIsSubscribed(!isSubscribed);
      toast.success(isSubscribed ? "Unsubscribed from series" : "Subscribed to series updates!");
    } catch (err) {
      setIsSubscribed(!isSubscribed);
      toast.success(isSubscribed ? "Unsubscribed (Simulated)" : "Subscribed to series (Simulated)!");
    } finally {
      setLoadingSub(false);
    }
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to save comics");
      return;
    }
    setLoadingSave(true);
    try {
      await comicApi.save(comic.id);
      setIsSaved(!isSaved);
      toast.success(isSaved ? "Removed from library" : "Saved to your library!");
    } catch (err) {
      setIsSaved(!isSaved);
      toast.success(isSaved ? "Removed from library (Simulated)" : "Saved to library (Simulated)!");
    } finally {
      setLoadingSave(false);
    }
  };

  return (
    <div className="pb-20">
      <div className="relative h-64 w-full overflow-hidden sm:h-80">
        <img src={comic.bannerUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-background/40" />
      </div>

      <div className="mx-auto -mt-32 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[220px_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl">
            <img src={comic.coverUrl} alt={comic.title} className="aspect-[3/4] w-full object-cover" />
          </div>
          <div className="pt-32 md:pt-36">
            <div className="flex flex-wrap items-center gap-2">
              {comic.genres.map((g: string) => <Badge key={g} variant="secondary">{g}</Badge>)}
              {comic.isPremium && <Badge className="gap-1 bg-primary text-primary-foreground"><Crown className="h-3 w-3" />Premium</Badge>}
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{comic.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">by <span className="font-medium text-foreground">{comic.author}</span></p>

            <div className="mt-5 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Eye className="h-4 w-4" />{compactNumber(comic.views)}</span>
              <span className="inline-flex items-center gap-1.5"><Flame className="h-4 w-4 text-orange-500 fill-current" />{compactNumber(comic.likes)}</span>
              <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-current text-primary" />{comic.rating.toFixed(1)}</span>
              <span className="capitalize">{comic.status}</span>
              <span>{comic.totalChapters} chapters</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/read/$comicId/$chapterId" params={{ comicId: comic.id, chapterId: chapters[0].id }}>
                  <Play className="mr-1.5 h-4 w-4 fill-current" /> Start reading
                </Link>
              </Button>
              <Button 
                variant={isSubscribed ? "default" : "outline"} 
                size="lg" 
                onClick={handleSubscribe} 
                disabled={loadingSub}
              >
                <Flame className={`mr-1.5 h-4 w-4 ${isSubscribed ? "fill-current" : ""}`} />
                {isSubscribed ? "Subscribed" : "Subscribe"}
              </Button>
              <Button 
                variant={isSaved ? "default" : "outline"} 
                size="lg" 
                onClick={handleSave} 
                disabled={loadingSave}
              >
                <Bookmark className={`mr-1.5 h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
                {isSaved ? "Saved" : "Save"}
              </Button>
              <Button 
                variant={isLiked ? "default" : "outline"} 
                size="lg" 
                onClick={handleLike} 
                disabled={loadingLike}
              >
                <Heart className={`mr-1.5 h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                {isLiked ? "Liked" : "Like Series"}
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="chapters" className="mt-12">
          <TabsList>
            <TabsTrigger value="chapters">Chapters</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="comments">Comments</TabsTrigger>
          </TabsList>
          <TabsContent value="chapters" className="mt-6">
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {chapters.map((ch) => (
                <li key={ch.id}>
                  <Link
                    to="/read/$comicId/$chapterId"
                    params={{ comicId: comic.id, chapterId: ch.id }}
                    className="flex items-center gap-4 px-4 py-3 transition hover:bg-accent/40"
                  >
                    <img src={ch.thumbnailUrl} alt="" className="h-14 w-12 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">Ch. {ch.number}</span>
                        {ch.isPremium && <Badge className="gap-1 bg-primary text-primary-foreground"><Lock className="h-3 w-3" />Premium</Badge>}
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{ch.title}</p>
                    </div>
                    <div className="hidden text-xs text-muted-foreground sm:block">{timeAgo(ch.publishedAt)}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="about" className="mt-6 max-w-3xl space-y-4">
            <p className="text-sm leading-7 text-muted-foreground">{comic.description}</p>
            <p className="text-sm leading-7 text-muted-foreground">
              Tags: {comic.tags.join(", ")}. Updated {timeAgo(comic.updatedAt)}.
            </p>
          </TabsContent>
          <TabsContent value="comments" className="mt-6 max-w-3xl">
            <CommentSection chapterId={comic.id} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}