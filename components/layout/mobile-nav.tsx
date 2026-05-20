"use client";

import { useState } from "react";
import Link from "next/link";

export function MobileNav({ email }: { email: string | null }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="תפריט"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted"
      >
        <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-16 border-b border-border bg-card shadow-md">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              פרשות
            </Link>
            <Link
              href="/memorial"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              לזכרו
            </Link>
            {email ? (
              <form action="/auth/signout" method="post" className="pt-1">
                <button
                  type="submit"
                  className="w-full rounded-md border border-border px-3 py-2 text-right text-sm font-medium hover:bg-muted"
                >
                  יציאה
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground"
              >
                התחברות
              </Link>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
