import { createFileRoute } from "@/components/routing-compat";
import { Plus, GripVertical, Upload, Crown, FileText, Trash2, ArrowUp, ArrowDown, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { MOCK_CHAPTERS } from "@/utils/mockData";
import { Badge } from "@/components/ui/badge";
import { timeAgo } from "@/utils/format";
import { useState, useRef } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/creator/chapters")({ component: CreatorChapters });

export default function CreatorChapters() {
  const [pages, setPages] = useState<string[]>(MOCK_CHAPTERS[0].pages);
  const [chapterNumber, setChapterNumber] = useState(25);
  const [comicName, setComicName] = useState("Solo Ascension");
  const [chapterTitle, setChapterTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [isPremium, setIsPremium] = useState(false);
  const [isDraft, setIsDraft] = useState(true);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      const newUrls = filesArray.map((file) => URL.createObjectURL(file));
      setPages((prev) => [...prev, ...newUrls]);
      toast.success(`Uploaded ${filesArray.length} pages successfully!`);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const deletePage = (index: number) => {
    setPages((prev) => prev.filter((_, i) => i !== index));
    toast.success(`Deleted Page ${index + 1}`);
  };

  const movePage = (index: number, direction: "up" | "down") => {
    const swapWith = index + (direction === "up" ? -1 : 1);
    if (swapWith < 0 || swapWith >= pages.length) return;
    
    setPages((prev) => {
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[swapWith];
      updated[swapWith] = temp;
      return updated;
    });
  };

  const handleSave = async (publish = false) => {
    if (!chapterTitle.trim()) {
      toast.error("Please enter a chapter title");
      return;
    }
    if (pages.length === 0) {
      toast.error("Please upload at least one page image");
      return;
    }

    const actionText = publish ? "Publishing" : "Saving Draft";
    toast.loading(`${actionText} chapter...`);
    
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 1000));
    toast.dismiss();

    toast.success(
      publish 
        ? `Chapter ${chapterNumber} published successfully!`
        : `Chapter ${chapterNumber} saved as draft.`
    );
  };

  const resetForm = () => {
    setPages([]);
    setChapterNumber(prev => prev + 1);
    setChapterTitle("");
    setNotes("");
    setIsPremium(false);
    setIsDraft(true);
    setIsScheduled(false);
    setScheduleDate("");
    setScheduleTime("");
  };

  return (
    <div className="px-4 py-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Chapters Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">Upload pages, set premium, and schedule drops.</p>
        </div>
        <Button onClick={resetForm} variant="outline">
          <Plus className="mr-1.5 h-4 w-4" />New chapter
        </Button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-xl border border-border bg-card p-6 space-y-6">
          <h2 className="text-lg font-bold">Chapter Details</h2>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ch-number">Chapter number</Label>
              <Input 
                id="ch-number" 
                type="number" 
                value={chapterNumber} 
                onChange={(e) => setChapterNumber(Number(e.target.value))} 
              />
            </div>
            <div>
              <Label htmlFor="ch-comic">Comic</Label>
              <Input 
                id="ch-comic" 
                value={comicName} 
                onChange={(e) => setComicName(e.target.value)} 
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="ch-title">Title</Label>
              <Input 
                id="ch-title" 
                placeholder="e.g. The Long Way Down" 
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="ch-notes">Notes (optional)</Label>
              <Textarea 
                id="ch-notes" 
                rows={3} 
                placeholder="Author notes..." 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Chapter Settings</Label>
            
            <div className="flex items-center justify-between rounded-lg border border-border bg-background p-3">
              <div className="flex items-center gap-3">
                <Crown className="h-4 w-4 text-primary" />
                <div>
                  <div className="text-sm font-medium">Premium chapter</div>
                  <div className="text-xs text-muted-foreground">Only subscribers can read this.</div>
                </div>
              </div>
              <Switch checked={isPremium} onCheckedChange={setIsPremium} />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-background p-3">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium">Save as draft</div>
                  <div className="text-xs text-muted-foreground">Keep this private until you're ready.</div>
                </div>
              </div>
              <Switch checked={isDraft} onCheckedChange={setIsDraft} />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-background p-3">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium">Schedule publishing</div>
                  <div className="text-xs text-muted-foreground">Schedule release for a future date.</div>
                </div>
              </div>
              <Switch checked={isScheduled} onCheckedChange={setIsScheduled} />
            </div>

            {isScheduled && (
              <div className="grid gap-3 sm:grid-cols-2 p-3 border border-border rounded-lg bg-zinc-900/30">
                <div>
                  <Label className="text-xs">Release Date</Label>
                  <Input type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} />
                </div>
                <div>
                  <Label className="text-xs">Release Time</Label>
                  <Input type="time" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} />
                </div>
              </div>
            )}
          </div>

          <div>
            <Label>Pages ({pages.length})</Label>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              multiple 
              accept="image/*" 
              className="hidden" 
            />
            
            <div 
              onClick={handleBrowseClick}
              className="mt-2 grid place-items-center rounded-xl border-2 border-dashed border-border bg-background px-6 py-10 text-center cursor-pointer hover:border-primary/50 transition-colors"
            >
              <Upload className="h-6 w-6 text-muted-foreground animate-bounce" />
              <div className="mt-3 text-sm font-medium">Click to select page images</div>
              <div className="text-xs text-muted-foreground mt-1">PNG, JPG, WEBP · up to 10MB each</div>
              <Button type="button" variant="outline" size="sm" className="mt-4">Browse files</Button>
            </div>

            <ul className="mt-5 space-y-2">
              {pages.map((p: string, i: number) => (
                <li key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background p-2 pr-3">
                  <div className="flex flex-col gap-1">
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6" 
                      onClick={() => movePage(i, "up")}
                      disabled={i === 0}
                    >
                      <ArrowUp className="h-3 w-3" />
                    </Button>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6" 
                      onClick={() => movePage(i, "down")}
                      disabled={i === pages.length - 1}
                    >
                      <ArrowDown className="h-3 w-3" />
                    </Button>
                  </div>
                  <img src={p} alt="" className="h-14 w-12 rounded object-cover border border-border" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium">Page {i + 1}</div>
                    <div className="truncate text-xs text-muted-foreground">page-{String(i + 1).padStart(2, "0")}.jpg</div>
                  </div>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-destructive hover:bg-destructive/10"
                    onClick={() => deletePage(i)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="ghost" onClick={() => handleSave(false)}>
              Save draft
            </Button>
            <Button type="button" onClick={() => handleSave(true)}>
              Publish chapter
            </Button>
          </div>
        </section>

        <aside className="space-y-6">
          <h2 className="text-lg font-bold">Recent chapters</h2>
          <ul className="space-y-2">
            {MOCK_CHAPTERS.slice(0, 8).map((ch) => (
              <li key={ch.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-2 hover:bg-zinc-900/30 transition-colors">
                <img src={ch.thumbnailUrl} alt="" className="h-12 w-10 rounded object-cover border border-border" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-foreground">Ch. {ch.number} · {ch.title}</div>
                  <div className="text-xs text-muted-foreground">{timeAgo(ch.publishedAt)}</div>
                </div>
                {ch.isPremium && <Badge className="bg-primary text-primary-foreground">Premium</Badge>}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}