import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signout } from "../login/actions";
import { Brand } from "@/components/brand";

export default async function FeedPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Brand />
          <form action={signout}>
            <button className="text-sm font-medium text-muted hover:text-ink">
              Log out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          Your opportunities
        </h1>
        <p className="mt-1 text-muted">
          Signed in as {profile?.full_name || user.email}
        </p>

        <div className="mt-8 rounded-md border border-line p-6">
          <p className="font-medium">No matches yet</p>
          <p className="mt-1 max-w-xl text-sm text-muted">
            Matches appear once your profile has your education level, skills
            and interests.
          </p>
        </div>
      </main>
    </div>
  );
}
