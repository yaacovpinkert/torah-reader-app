import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { UserMenu } from "./user-menu";
import { MobileNav } from "./mobile-nav";

export async function SiteHeader() {
  let user = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = createClient();
    user = (await supabase.auth.getUser()).data.user;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="whitespace-nowrap font-serif text-base font-bold text-primary sm:text-xl">
            לימוד קריאה בתורה
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex lg:gap-2">
          <Link
            href="/dashboard"
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            פרשות
          </Link>
          <Link
            href="/memorial"
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            לזכרו
          </Link>
          <UserMenu email={user?.email ?? null} />
        </nav>

        <MobileNav email={user?.email ?? null} />
      </div>
    </header>
  );
}
