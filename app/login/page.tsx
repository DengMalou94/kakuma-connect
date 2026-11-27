import Link from "next/link";
import { login } from "./actions";
import { AuthShell } from "@/components/auth-shell";
import { Field, Notice, primaryButton } from "@/components/form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { error, notice } = await searchParams;

  return (
    <AuthShell
      title="Log in"
      subtitle="Use the email and password you signed up with."
    >
      <form action={login} className="space-y-4">
        {error && <Notice tone="error">{error}</Notice>}
        {notice && <Notice tone="info">{notice}</Notice>}
        <Field id="email" label="Email" type="email" autoComplete="email" required />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
        />
        <button className={primaryButton}>Log in</button>
      </form>
      <p className="mt-6 text-sm text-muted">
        New to Kakuma Connect?{" "}
        <Link
          href="/signup"
          className="font-medium text-lake underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
