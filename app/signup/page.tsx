import Link from "next/link";
import { signup } from "../login/actions";
import { AuthShell } from "@/components/auth-shell";
import { Field, Notice, primaryButton } from "@/components/form";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <AuthShell
      title="Create your account"
      subtitle="It takes under a minute. You can add your profile after."
    >
      <form action={signup} className="space-y-4">
        {error && <Notice tone="error">{error}</Notice>}
        <Field id="full_name" label="Full name" autoComplete="name" required />
        <Field id="email" label="Email" type="email" autoComplete="email" required />
        <Field
          id="password"
          label="Password (6 or more characters)"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
        />
        <button className={primaryButton}>Create account</button>
      </form>
      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-lake underline underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
