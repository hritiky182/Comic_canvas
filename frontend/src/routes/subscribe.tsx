import { createFileRoute } from "@/components/routing-compat";
import { Check, Crown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_PLANS } from "@/utils/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/subscribe")({
  head: () => ({
    meta: [
      { title: "Premium plans — Panelverse" },
      { name: "description", content: "Unlock the full catalog with Panelverse Premium." },
    ],
  }),
  component: SubscribePage,
});

export default function SubscribePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <Badge className="gap-1 bg-primary text-primary-foreground"><Crown className="h-3 w-3" />Premium</Badge>
        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Read everything, support creators</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          One subscription, unlimited chapters, no ads, early drops. Cancel anytime.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {MOCK_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "relative rounded-2xl border bg-card p-7 transition",
              plan.highlighted
                ? "border-primary/60 shadow-[0_0_0_1px_var(--color-primary)/30] ring-1 ring-primary/30"
                : "border-border",
            )}
          >
            {plan.highlighted && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">Most popular</Badge>
            )}
            <h3 className="text-lg font-bold">{plan.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-black">${plan.price}</span>
              <span className="text-sm text-muted-foreground">/ {plan.period}</span>
            </div>
            <Button className="mt-5 w-full" variant={plan.highlighted ? "default" : "outline"}>
              {plan.id === "free" ? "Continue free" : "Choose plan"}
            </Button>
            <ul className="mt-6 space-y-2.5 text-sm">
              {plan.features.map((f) => (
                <li key={f.label} className={cn("flex items-start gap-2", !f.included && "text-muted-foreground")}>
                  {f.included
                    ? <Check className="mt-0.5 h-4 w-4 text-primary" />
                    : <X className="mt-0.5 h-4 w-4 text-muted-foreground" />}
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center text-xs text-muted-foreground">
        Prices in USD. Taxes calculated at checkout. Frontend demo — no actual charges are made.
      </div>
    </div>
  );
}