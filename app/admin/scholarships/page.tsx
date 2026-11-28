
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ScholarshipRowActions } from "./scholarship-row-actions";

type PageProps = {
  searchParams: Promise<{
    success?: string;
    error?: string;
  }>;
};

export default async function ScholarshipsPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) redirect("/feed");

  const { data: scholarships, error } = await supabase
    .from("scholarships")
    .select(
      "id, title, provider, summary, status, deadline, education_levels, created_at"
    )
    .order("created_at", { ascending: false });

  const records = scholarships ?? [];

  const totalCount = records.length;
  const publishedCount = records.filter(
    (item) => item.status === "published"
  ).length;
  const draftCount = records.filter(
    (item) => item.status === "draft"
  ).length;
  const archivedCount = records.filter(
    (item) => item.status === "archived"
  ).length;

  return (
    <main className="min-h-screen bg-[#F5F3ED]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/admin"
            className="text-lg font-bold tracking-tight text-[#142B45]"
          >
            Kakuma Connect
          </Link>

          <Link
            href="/feed"
            className="text-sm font-medium text-gray-600 hover:text-[#159C91]"
          >
            View public platform
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/admin"
          className="text-sm font-medium text-[#159C91] hover:underline"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#159C91]">
              CONTENT MANAGEMENT
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#142B45]">
              Scholarships
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Review, edit and manage verified scholarship opportunities.
            </p>
          </div>

          <Link
            href="/admin/scholarships/new"
            className="rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#159C91]"
          >
            + Add scholarship
          </Link>
        </div>

        {params.success && (
          <div className="mt-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-800">
            {params.success}
          </div>
        )}

        {params.error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {params.error}
          </div>
        )}

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total scholarships" value={totalCount} />
          <StatCard label="Published" value={publishedCount} />
          <StatCard label="Drafts" value={draftCount} />
          <StatCard label="Archived" value={archivedCount} />
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="border-b border-gray-100 px-6 py-5">
            <h2 className="font-bold text-[#142B45]">
              All scholarships
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage all scholarship records stored in Supabase.
            </p>
          </div>

          {error ? (
            <div className="p-6 text-sm text-red-600">
              Could not load scholarships: {error.message}
            </div>
          ) : records.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {records.map((scholarship) => (
                <div
                  key={scholarship.id}
                  className="px-6 py-6"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-semibold text-[#142B45]">
                          {scholarship.title}
                        </h3>

                        <StatusBadge status={scholarship.status} />
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        {scholarship.provider || "Provider not specified"}
                      </p>

                      {scholarship.summary && (
                        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                          {scholarship.summary}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                        {scholarship.education_levels?.map(
                          (level: string) => (
                            <span
                              key={level}
                              className="rounded-full bg-gray-100 px-3 py-1 capitalize"
                            >
                              {level}
                            </span>
                          )
                        )}

                        {scholarship.deadline && (
                          <span className="rounded-full bg-gray-100 px-3 py-1">
                            Deadline: {scholarship.deadline}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="lg:max-w-[440px]">
                      <ScholarshipRowActions
                        id={scholarship.id}
                        status={scholarship.status}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-16 text-center">
              <h3 className="font-semibold text-[#142B45]">
                No scholarships yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Start by adding your first scholarship opportunity.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    published: "bg-green-100 text-green-700",
    draft: "bg-amber-100 text-amber-700",
    archived: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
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
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-[#142B45]">{value}</p>
    </div>
  );
}
