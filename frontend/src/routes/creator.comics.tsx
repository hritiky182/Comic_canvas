import { createFileRoute } from "@/components/routing-compat";
import { Plus, MoreHorizontal, Edit, Trash2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/DataTable";
import { MOCK_COMICS } from "@/utils/mockData";
import { compactNumber, timeAgo } from "@/utils/format";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Comic } from "@/types";
import { useState } from "react";
import { toast } from "sonner";
import { comicApi } from "@/api/comicApi";

export const Route = createFileRoute("/creator/comics")({ component: CreatorComics });

export default function CreatorComics() {
  const [comics, setComics] = useState<Comic[]>(MOCK_COMICS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingComic, setEditingComic] = useState<Comic | null>(null);
  
  // Form states
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [genres, setGenres] = useState("Action, Fantasy");
  const [isPremium, setIsPremium] = useState(false);
  const [status, setStatus] = useState<"ongoing" | "completed" | "hiatus">("ongoing");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openCreateDialog = () => {
    setEditingComic(null);
    setTitle("");
    setAuthor("Mira Yun");
    setDescription("");
    setCoverUrl("https://picsum.photos/seed/new-cover/600/800");
    setBannerUrl("https://picsum.photos/seed/new-banner/1600/600");
    setGenres("Action, Fantasy");
    setIsPremium(false);
    setStatus("ongoing");
    setDialogOpen(true);
  };

  const openEditDialog = (c: Comic) => {
    setEditingComic(c);
    setTitle(c.title);
    setAuthor(c.author);
    setDescription(c.description);
    setCoverUrl(c.coverUrl);
    setBannerUrl(c.bannerUrl);
    setGenres(c.genres.join(", "));
    setIsPremium(!!c.isPremium);
    setStatus(c.status);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setComics(prev => prev.filter(c => c.id !== id));
    toast.success("Comic deleted successfully!");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !description.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    toast.loading(editingComic ? "Updating comic..." : "Creating comic...");

    await new Promise((r) => setTimeout(r, 800)); // Simulate API delay
    toast.dismiss();

    const genresArray = genres.split(",").map(g => g.trim()).filter(Boolean);

    if (editingComic) {
      // Edit mode
      setComics(prev => prev.map(c => {
        if (c.id === editingComic.id) {
          return {
            ...c,
            title,
            author,
            description,
            coverUrl,
            bannerUrl,
            genres: genresArray,
            isPremium,
            status,
            updatedAt: new Date().toISOString()
          };
        }
        return c;
      }));
      toast.success("Comic updated successfully!");
    } else {
      // Create mode
      const newComic: Comic = {
        id: `c-mock-${Date.now()}`,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        author,
        authorId: "a1",
        description,
        coverUrl,
        bannerUrl,
        genres: genresArray,
        tags: ["creator-studio"],
        status,
        totalChapters: 0,
        views: 0,
        likes: 0,
        rating: 5.0,
        isPremium,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setComics(prev => [newComic, ...prev]);
      toast.success("Comic created successfully!");
    }

    setIsSubmitting(false);
    setDialogOpen(false);
  };

  const columns: Column<Comic>[] = [
    {
      key: "title", header: "Title",
      render: (c) => (
        <div className="flex items-center gap-3">
          <img src={c.coverUrl} alt="" className="h-12 w-9 rounded object-cover border border-border" />
          <div className="min-w-0">
            <div className="truncate font-medium">{c.title}</div>
            <div className="text-xs text-muted-foreground">{c.genres.join(" · ")}</div>
          </div>
        </div>
      ),
    },
    { key: "status", header: "Status",
      render: (c) => <Badge variant="secondary" className="capitalize">{c.status}</Badge> },
    { key: "totalChapters", header: "Chapters" },
    { key: "views", header: "Views", render: (c) => compactNumber(c.views) },
    { key: "likes", header: "Likes", render: (c) => compactNumber(c.likes) },
    { key: "updatedAt", header: "Updated", render: (c) => timeAgo(c.updatedAt) },
    {
      key: "actions", header: "", className: "w-12",
      render: (c) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditDialog(c)}>
              <Edit className="mr-2 h-4 w-4" />Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive focus:text-destructive"
              onClick={() => handleDelete(c.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" />Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="px-4 py-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Comics Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">Create, edit, and publish your series.</p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-1.5 h-4 w-4" />New comic
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingComic ? "Edit Comic" : "New Comic Series"}</DialogTitle>
            <DialogDescription>
              Provide cover images, details, and categories for your comic series.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 py-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="comic-title">Comic Title *</Label>
                <Input 
                  id="comic-title" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="e.g. Solo Ascension" 
                  required 
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="comic-author">Author/Pen Name *</Label>
                <Input 
                  id="comic-author" 
                  value={author} 
                  onChange={(e) => setAuthor(e.target.value)} 
                  placeholder="e.g. Mira Yun" 
                  required 
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="comic-desc">Description *</Label>
              <Textarea 
                id="comic-desc" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                placeholder="A short overview of your series..." 
                rows={3} 
                required 
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="comic-cover">Cover Image URL</Label>
                <Input 
                  id="comic-cover" 
                  value={coverUrl} 
                  onChange={(e) => setCoverUrl(e.target.value)} 
                  placeholder="https://..." 
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="comic-banner">Banner Image URL</Label>
                <Input 
                  id="comic-banner" 
                  value={bannerUrl} 
                  onChange={(e) => setBannerUrl(e.target.value)} 
                  placeholder="https://..." 
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 items-center">
              <div className="space-y-1">
                <Label htmlFor="comic-genres">Genres (comma separated)</Label>
                <Input 
                  id="comic-genres" 
                  value={genres} 
                  onChange={(e) => setGenres(e.target.value)} 
                  placeholder="Action, Sci-Fi, Thriller" 
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="comic-status">Status</Label>
                <Select value={status} onValueChange={(val: any) => setStatus(val)}>
                  <SelectTrigger id="comic-status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="hiatus">Hiatus</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-3 bg-zinc-900/10">
              <div className="space-y-0.5">
                <Label htmlFor="comic-premium" className="text-sm font-medium">Premium Series</Label>
                <p className="text-xs text-muted-foreground">Require premium subscription for latest chapters.</p>
              </div>
              <Switch id="comic-premium" checked={isPremium} onCheckedChange={setIsPremium} />
            </div>

            <DialogFooter className="mt-6">
              <Button type="button" variant="ghost" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {editingComic ? "Save changes" : "Create series"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <div className="mt-8">
        <DataTable columns={columns} data={comics} />
      </div>
    </div>
  );
}