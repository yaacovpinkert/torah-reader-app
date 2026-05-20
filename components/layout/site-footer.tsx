export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} לימוד קריאה בתורה</p>
        <p className="font-serif">לזכר מורי ורבי</p>
      </div>
    </footer>
  );
}
