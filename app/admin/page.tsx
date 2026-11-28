
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Brand } from "@/components/brand";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Confirm that the logged-in user is an administrator.
  const { data: admin } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) {
    return (
      <main className="min-h-screen bg-[#F5F3ED] p-6">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm">
          <Brand />
          <h1 className="mt-8 text-2xl font-bold text-[#142B45]">
            Admin access required
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            Your account is signed in, but it has not yet been registered as
            a Kakuma Connect administrator.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            Account: {user.email}
          </p>
        </div>
      </main>
    );
  }

  // Load scholarship statistics.
  const [
    { count: totalScholarships },
    { count: publishedScholarships },
    { count: draftScholarships },
    { data: recentScholarships },
  ] = await Promise.all([
    supabase
      .from("scholarships")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("scholarships")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),

    supabase
      .from("scholarships")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft"),

    supabase
      .from("scholarships")
      .select("id, title, provider, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return (
    <main className="min-h-screen bg-[#F5F3ED]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Brand />
          <div className="text-right">
            <p className="text-xs text-gray-500">Signed in as</p>
            <p className="text-sm font-medium text-[#142B45]">
              {user.email}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div>
          <p className="text-sm font-semibold text-[#159C91]">
            ADMINISTRATION
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#142B45]">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Manage and publish verified information for the Kakuma community.
          </p>
        </div>

        <section className="mt-8 grid gap-5 sm:grid-cols-3">
          <StatCard
            label="Total scholarships"
            value={totalScholarships ?? 0}
          />
          <StatCard
            label="Published"
            value={publishedScholarships ?? 0}
          />
          <StatCard
            label="Drafts"
            value={draftScholarships ?? 0}
          />
        </section>

        <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#142B45]">
                Scholarship management
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Create, review and publish scholarship opportunities.
              </p>
            </div>

            <Link
              href="/admin/scholarships"
              className="rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#159C91]"
            >
              Manage scholarships
            </Link>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-[#142B45]">
            Recently added scholarships
          </h2>

          {recentScholarships && recentScholarships.length > 0 ? (
            <div className="mt-5 divide-y divide-gray-100">
              {recentScholarships.map((scholarship) => (
                <div
                  key={scholarship.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                >
                  <div>
                    <p className="font-semibold text-[#142B45]">
                      {scholarship.title}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {scholarship.provider}
                    </p>
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-600">
                    {scholarship.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm text-gray-500">
              No scholarships have been added yet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-3 text-3xl font-bold text-[#142B45]">{value}</p>
    </div>
  );
}
