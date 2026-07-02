import { createFileRoute } from "@/components/routing-compat";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ComicGrid } from "@/components/comic/ComicGrid";
import { MOCK_COMICS } from "@/utils/mockData";
import { EmptyState } from "@/components/common/EmptyState";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/routing-compat";

export const Route = createFileRoute("/library")({
  head: () => ({ meta: [{ title: "Your library — Panelverse" }] }),
  component: LibraryPage,
});

export default function LibraryPage() {
  const saved = MOCK_COMICS.slice(0, 12);
  const favorites = MOCK_COMICS.slice(2, 8);
  const reading = MOCK_COMICS.slice(4, 10);
  const completed = MOCK_COMICS.slice(10, 14);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Your library</h1>
      <p className="mt-1 text-sm text-muted-foreground">Every comic you've saved, are reading, or have finished.</p>

      <Tabs defaultValue="saved" className="mt-8">
        <TabsList>
          <TabsTrigger value="saved">Saved</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="reading">Reading</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="saved" className="mt-6"><ComicGrid comics={saved} /></TabsContent>
        <TabsContent value="favorites" className="mt-6"><ComicGrid comics={favorites} /></TabsContent>
        <TabsContent value="reading" className="mt-6"><ComicGrid comics={reading} /></TabsContent>
        <TabsContent value="completed" className="mt-6">
          {completed.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="Nothing finished yet"
              description="Comics you complete will show up here."
              action={<Button asChild><Link to="/explore">Find something to read</Link></Button>}
            />
          ) : <ComicGrid comics={completed} />}
        </TabsContent>
      </Tabs>
    </div>
  );
}