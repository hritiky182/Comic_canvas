import { createFileRoute } from "@/components/routing-compat";
import { Calendar as CalendarIcon, Clock, Send, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const Route = createFileRoute("/creator/schedule")({ component: CreatorSchedule });

export default function CreatorSchedule() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Scheduling</h1>
      <p className="mt-1 text-sm text-muted-foreground">Choose when your next chapter goes live.</p>

      <div className="mt-8 max-w-2xl rounded-xl border border-border bg-card p-6">
        <RadioGroup defaultValue="publish" className="space-y-3">
          <Choice value="publish" icon={<Send className="h-4 w-4" />} title="Publish now" desc="Goes live as soon as you confirm." />
          <Choice value="draft" icon={<FileText className="h-4 w-4" />} title="Save as draft" desc="Keep working privately." />
          <Choice value="schedule" icon={<CalendarIcon className="h-4 w-4" />} title="Schedule release" desc="Set a specific date and time." />
        </RadioGroup>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div><Label>Release date</Label><Input type="date" /></div>
          <div><Label>Release time</Label><Input type="time" /></div>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          Times shown in your local timezone.
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Confirm</Button>
        </div>
      </div>
    </div>
  );
}

function Choice({ value, icon, title, desc }: { value: string; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <label htmlFor={`opt-${value}`} className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-background p-3 hover:border-primary/60">
      <RadioGroupItem value={value} id={`opt-${value}`} className="mt-1" />
      <span className="grid h-8 w-8 place-items-center rounded-md bg-accent text-accent-foreground">{icon}</span>
      <div className="min-w-0">
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
    </label>
  );
}