import type { Metadata } from "next";

export const metadata: Metadata = { title: "לזכרו" };

export default function MemorialPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="font-serif text-3xl font-bold text-foreground">לזכר מורי ורבי</h1>
      <p className="mt-3 text-muted-foreground">
        דף ההנצחה ייבנה בשלב מאוחר יותר (M5).
      </p>
    </div>
  );
}
