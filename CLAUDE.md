# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

SaaS platform for learning Torah reading (קריאה בתורה) and haftarot, Hebrew/RTL, Israeli market first. Core experience: an interactive audio player where the current verse highlights as the teacher's recording plays, with three switchable display modes and a freemium purchase model. The full design and roadmap live in `C:\Users\user\.claude\plans\delegated-growing-pancake.md`.

## Commands

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # production build — also the type/lint gate (run before declaring work done)
npm run lint     # eslint (next/core-web-vitals)
```

There is no test runner configured yet.

Regenerate Supabase types after any schema migration (overwrites the placeholder in `lib/supabase/types.ts`):

```bash
npx supabase gen types typescript --project-id <id> > lib/supabase/types.ts
```

When previewing with the Claude Preview MCP, use `.claude/launch.json` (config name `torah-reader-dev`); it owns port 3000. Don't also run `npm run dev` manually — the port will conflict.

## Environment

Copy `.env.example` → `.env.local` and fill in Supabase values. Until `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set, the public site still renders: `SiteHeader` and `lib/supabase/middleware.ts` both guard on these vars and skip auth/session handling when absent. Auth itself requires a real project.

## Architecture

**Verse-anchored sync is the central design idea.** All audio↔text synchronization keys off `pasuk_id`, never off text content. Each verse is a DOM node carrying its `pasuk_id`; the alignment JSON maps `pasuk_id → {start_sec, end_sec}`. This is what makes the three display modes work identically:

- **full** (nikud + taamim), **nikud-only**, **STA"M** (Torah-scribe script, no marks) are the *same verses with the same IDs* — only the text string differs. Display mode is therefore pure UI state (Zustand), never an audio reload or refetch. Highlight, click-to-seek, and auto-scroll behave the same in every mode.
- The three text variants (`text_full` / `text_nikud` / `text_stam`) are precomputed in the content pipeline and stored per verse, so nothing strips Unicode marks at runtime. Nikud = U+05B0–U+05C7, taamim = U+0591–U+05AF; STA"M strips both and shows ketiv.

**Freemium gating = RLS + signed URLs.** Content metadata (parashot/aliyot/psukim) is public-read. Audio and alignment files are NOT served directly: a Next.js route (`app/api/audio/[trackId]`) checks `aliyah.is_free OR an entitlement row exists`, then returns a short-lived Supabase Storage signed URL. The free tier is the first aliyah ("ראשון") + the maftir aliyah and its haftarah; everything else needs an entitlement. `entitlements` are denormalized to one row per (user, parasha) for fast RLS checks.

**Pricing is computed server-side, never trusted from the client.** The DB stores facts (products, base prices, purchases, entitlements); a Supabase Edge Function computes the price at checkout. Two rules, configurable via the `pricing_rules` table (JSONB) so they can change without a deploy: *upgrade offset* (bought a parasha, then a chumash containing it → pay the difference) and *sibling discount* (owning a prior parasha grants a standing discount). On a successful chumash/full-Torah purchase, insert one entitlement row per parasha in `product_contents`, atomically inside the payment webhook handler.

**Generic content hierarchy for future scale.** `books.type` is an enum (`torah`/`megillah`/`prophets`); adding the five megillot later is new rows, not a schema change.

**Payments:** Tranzila / Cardcom (Israeli provider) — hosted page + webhook.

**Content pipeline (`tools/alignment/`, Python):** pulls a parasha from the Sefaria API → produces the 3 text variants → Faster-Whisper forced alignment at **verse level** (Whisper is unreliable on biblical Hebrew with cantillation, so word-level is out for the MVP) → JSON. A web admin tool (role-gated) will let an admin drag verse boundaries to correct timestamps.

## Conventions / gotchas

- **Supabase clients:** `lib/supabase/client.ts` (browser), `lib/supabase/server.ts` (server components/actions/routes), `lib/supabase/middleware.ts` (session refresh, wired via root `middleware.ts`). This is Next.js **14**, so `cookies()` is synchronous — `createClient()` in `server.ts` is NOT async (do not `await cookies()`).
- **RTL & i18n:** root layout sets `lang="he" dir="rtl"`. UI text is Hebrew. Use Tailwind logical spacing (`ms-*`/`me-*`) rather than `ml-*`/`mr-*` so RTL stays correct.
- **Fonts are self-hosted via `@fontsource`, not `next/font/google`.** `next/font/google` fetches at build time and fails in this environment with `SELF_SIGNED_CERT_IN_CHAIN`. Heebo (UI) and Frank Ruhl Libre (serif) are imported in `app/layout.tsx`; CSS vars `--font-sans`/`--font-serif` in `globals.css` feed Tailwind's `font-sans`/`font-serif`. STA"M/taamim use `--font-stam`/`--font-taamim` (Tailwind `font-stam`/`font-taamim`) with `@font-face` slots pointing at `/public/fonts/*.woff2` — those binary files (Stam Ashkenaz CLM, Taamey Frank CLM) are not in the repo yet; they fall back to serif until added in the player work.
- **Theme:** warm parchment palette with a tekhelet (deep blue) accent, defined as CSS vars in `globals.css` and exposed as Tailwind colors (`background`, `foreground`, `muted`, `border`, `card`, `primary`, `accent`).

## Status

Roadmap milestones: **M0** foundation → **M1** content pipeline + seed → **M2** player (core) → **M3** catalog + gating → **M4** payments + pricing engine → **M-Admin** alignment-correction tool → **M5** marketing + teacher memorial page → **M6** polish + launch.

**Done — M0 (foundation):** Next.js 14 + TS + Tailwind RTL scaffold; self-hosted Hebrew fonts + font slots; Supabase client/server/middleware + env + types placeholder; auth (email/password + Google OAuth) with login page, `app/auth/callback`, `app/auth/signout`; RTL header (with responsive mobile menu) + footer; placeholder `/`, `/dashboard`, `/memorial` pages. Build is clean.

**Not built yet:** the DB schema/migrations, the Python pipeline, the player, gating, payments — everything M1 onward. `lib/supabase/types.ts` is a hand-written placeholder until the schema exists.
