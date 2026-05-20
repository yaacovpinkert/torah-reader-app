import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { signInWithGoogle } from "./actions";

export const metadata: Metadata = { title: "התחברות" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: { registered?: string; error?: string };
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16">
      <h1 className="text-center font-serif text-3xl font-bold text-foreground">
        ברוכים הבאים
      </h1>
      <p className="mt-2 text-center text-muted-foreground">
        התחברו כדי להמשיך בלימוד
      </p>

      {searchParams.registered && (
        <p className="mt-6 rounded-md bg-green-50 px-3 py-2 text-center text-sm text-green-700">
          נשלח אליכם מייל לאימות. אנא אשרו אותו ואז התחברו.
        </p>
      )}
      {searchParams.error && (
        <p className="mt-6 rounded-md bg-red-50 px-3 py-2 text-center text-sm text-red-700">
          ההתחברות נכשלה, נסו שוב.
        </p>
      )}

      <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <form action={signInWithGoogle}>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 font-medium transition-colors hover:bg-muted"
          >
            המשך עם Google
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          או
          <span className="h-px flex-1 bg-border" />
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
