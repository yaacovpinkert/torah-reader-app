import type { Metadata } from "next";

export const metadata: Metadata = { title: "פרשות" };

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-foreground">פרשות השבוע</h1>
      <p className="mt-3 text-muted-foreground">
        לובי הפרשות ייבנה בשלב מאוחר יותר (M3).
      </p>
    </div>
  );
}
