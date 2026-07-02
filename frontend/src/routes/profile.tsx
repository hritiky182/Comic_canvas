import { createFileRoute } from "@/components/routing-compat";
import { Camera, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Panelverse" }] }),
  component: ProfilePage,
});

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Profile</h1>
      <p className="mt-1 text-sm text-muted-foreground">Update your public profile and account details.</p>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="text-base font-semibold">Avatar</h2>
        <div className="mt-4 flex items-center gap-5">
          <div className="grid h-20 w-20 place-items-center overflow-hidden rounded-full bg-accent text-2xl font-bold text-accent-foreground">
            {(user?.username ?? "U")[0]?.toUpperCase()}
          </div>
          <Button variant="outline"><Camera className="mr-1.5 h-4 w-4" />Upload new photo</Button>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-border bg-card p-6">
        <h2 className="text-base font-semibold">Public profile</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="username">Username</Label>
            <Input id="username" defaultValue={user?.username ?? "demo_user"} />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={user?.email ?? "you@panelverse.app"} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" rows={4} placeholder="Tell other readers what you're into…" />
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-border bg-card p-6">
        <h2 className="text-base font-semibold">Change password</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><Label>Current password</Label><Input type="password" /></div>
          <div><Label>New password</Label><Input type="password" /></div>
        </div>
        <div className="mt-5 flex justify-end"><Button variant="outline">Update password</Button></div>
      </section>

      <section className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge className="gap-1 bg-primary text-primary-foreground"><Crown className="h-3 w-3" />Subscription</Badge>
            <h2 className="mt-2 text-base font-semibold">Free plan</h2>
            <p className="text-sm text-muted-foreground">Upgrade for the full catalog and ad-free reading.</p>
          </div>
          <Button>Upgrade</Button>
        </div>
      </section>
    </div>
  );
}