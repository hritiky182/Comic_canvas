import { Link } from "@/components/routing-compat";
import { APP_NAME } from "@/constants";
import { BookOpen } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold">{APP_NAME}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            A home for vertical comics — read, subscribe, and publish your own.
          </p>
        </div>
        <FooterCol title="Read" items={[["/explore", "Explore"], ["/subscribe", "Premium"], ["/library", "Library"]]} />
        <FooterCol title="Create" items={[["/creator", "Creator Studio"], ["/creator/analytics", "Analytics"]]} />
        <FooterCol title="Company" items={[["/", "About"], ["/", "Terms"], ["/", "Privacy"]]} />
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map(([to, label]) => (
          <li key={label}><Link to={to} className="hover:text-foreground">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}