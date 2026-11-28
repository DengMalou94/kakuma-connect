
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Scholarship = {
  id: string;
  title: string;
  provider: string | null;
  summary: string | null;
  education_levels: string[] | null;
  funding_type: string | null;
  country: string | null;
  deadline: string | null;
};

function formatLabel(value: string) {
  return value.replaceAll("_", " ");
}

export default async function ScholarshipsPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("scholarships")
    .select(
      "id, title, provider, summary, education_levels, funding_type, country, deadline"
    )
    .eq("status", "published")
    .order("created_at", { ascending: false });

  const scholarships = (data ?? []) as Scholarship[];

  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#142B45]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#142B45]"
          >
            Kakuma Connect
          </Link>

          <nav className="flex items-center gap-4 text-sm font-semibold sm:gap-6">
            <Link
              href="/"
              className="text-gray-700 transition hover:text-[#11665F]"
            >
              Home
            </Link>

            <Link
              href="/login"
              className="text-gray-700 transition hover:text-[#11665F]"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-lg bg-[#142B45] px-4 py-2.5 text-white transition hover:bg-[#11665F]"
            >
              Join community
            </Link>
          </nav>
        </div>
      </header>

      <section className="bg-[#142B45] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.2em] text-[#F2C66D]">
            EDUCATION & OPPORTUNITY
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Your next opportunity starts here.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white sm:text-lg">
            Discover scholarship opportunities for students and learners in
            Kakuma, Kalobeyei and beyond. Find opportunities that can help
            you take the next step in your education.
          </p>

          <a
            href="#available-scholarships"
            className="mt-9 inline-flex rounded-lg bg-[#F2C66D] px-6 py-3 text-sm font-bold text-[#142B45] transition hover:bg-white"
          >
            Explore scholarships
          </a>
        </div>
      </section>

      <section
        id="available-scholarships"
        className="mx-auto max-w-7xl px-6 py-16 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold tracking-wider text-[#11665F]">
              OPPORTUNITY DIRECTORY
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#142B45] sm:text-4xl">
              Available scholarships
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-700">
              Explore published scholarship opportunities and find the
              information you need before applying.
            </p>
          </div>

          <p className="text-sm font-semibold text-gray-700">
            {scholarships.length}{" "}
            {scholarships.length === 1 ? "opportunity" : "opportunities"}
          </p>
        </div>

        {error ? (
          <div className="mt-10 rounded-xl border border-red-200 bg-red-50 p-6 text-sm font-medium leading-7 text-red-800">
            We could not load scholarships at the moment. Please try again
            later.
          </div>
        ) : scholarships.length > 0 ? (
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scholarships.map((scholarship) => (
              <article
                key={scholarship.id}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#11665F] hover:shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold tracking-wider text-[#11665F]">
                    SCHOLARSHIP
                  </span>

                  {scholarship.funding_type && (
                    <span className="rounded-full bg-[#EAF4F2] px-3 py-1 text-xs font-semibold capitalize text-[#115D57]">
                      {formatLabel(scholarship.funding_type)}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-[#142B45] transition group-hover:text-[#11665F]">
                  {scholarship.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-gray-700">
                  {scholarship.provider || "Provider not specified"}
                </p>

                <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-700">
                  {scholarship.summary ||
                    "View the full scholarship details to learn more about this opportunity."}
                </p>

                {scholarship.education_levels &&
                  scholarship.education_levels.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {scholarship.education_levels.map((level) => (
                        <span
                          key={level}
                          className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium capitalize text-gray-700"
                        >
                          {formatLabel(level)}
                        </span>
                      ))}
                    </div>
                  )}

                <div className="mt-auto border-t border-gray-200 pt-5">
                  {scholarship.country && (
                    <p className="mb-2 text-sm text-gray-700">
                      <span className="font-semibold text-[#142B45]">
                        Location:
                      </span>{" "}
                      {scholarship.country}
                    </p>
                  )}

                  <p className="text-sm text-gray-700">
                    <span className="font-semibold text-[#142B45]">
                      Deadline:
                    </span>{" "}
                    {scholarship.deadline || "Not specified"}
                  </p>

                  <Link
                    href={`/scholarships/${scholarship.id}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#11665F] transition hover:text-[#142B45]"
                  >
                    View scholarship details
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white px-6 py-20 text-center shadow-sm">
            <p className="text-xs font-bold tracking-[0.18em] text-[#11665F]">
              SCHOLARSHIP DIRECTORY
            </p>

            <h3 className="mt-4 text-2xl font-bold text-[#142B45]">
              No published scholarships yet
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-700">
              New scholarship opportunities will appear here once they have
              been reviewed and published by the Kakuma Connect team. Please
              check back for updates.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#11665F]"
            >
              Return to homepage
            </Link>
          </div>
        )}
      </section>

      <footer className="border-t border-gray-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-gray-700 sm:flex-row">
          <p>© {new Date().getFullYear()} Kakuma Connect</p>
          <p>Connecting people to opportunities.</p>
        </div>
      </footer>
    </main>
  );
}
