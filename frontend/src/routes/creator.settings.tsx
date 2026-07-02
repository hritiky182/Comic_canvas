import { createFileRoute } from "@/components/routing-compat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/creator/settings")({ component: CreatorSettings });

export default function CreatorSettings() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Studio settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Manage your creator profile and notifications.</p>

      <div className="mt-8 max-w-2xl space-y-6">
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Creator profile</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><Label>Pen name</Label><Input defaultValue="Mira Yun" /></div>
            <div><Label>Studio</Label><Input defaultValue="Yun Studio" /></div>
            <div className="sm:col-span-2"><Label>About</Label><Textarea rows={4} defaultValue="Drawing things that take too long." /></div>
          </div>
        </section>
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Notifications</h2>
          {[
            ["New subscribers", "Get notified when readers subscribe."],
            ["New comments", "Hear about every reader comment."],
            ["Weekly digest", "Performance summary every Monday."],
          ].map(([t, d]) => (
            <div key={t} className="mt-4 flex items-center justify-between rounded-lg border border-border bg-background p-3">
              <div><div className="text-sm font-medium">{t}</div><div className="text-xs text-muted-foreground">{d}</div></div>
              <Switch defaultChecked />
            </div>
          ))}
        </section>
        <div className="flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </div>
    </div>
  );
}