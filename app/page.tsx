import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
        לומדים לקרוא בתורה,
        <br />
        בקצב שלכם
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        נגן מסונכרן ברמת הפסוק, מעבר חלק בין ניקוד, טעמי מקרא וכתב סת״ם, ובקרת
        מהירות — כל מה שצריך כדי להתכונן לעלייה לתורה.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/dashboard"
          className="rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          לרשימת הפרשות
        </Link>
        <Link
          href="/login"
          className="rounded-lg border border-border px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted"
        >
          התחברות
        </Link>
      </div>
    </section>
  );
}
