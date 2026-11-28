
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type PageProps = {
  searchParams: Promise<{
    search?: string;
    level?: string;
  }>;
};

const educationLevels = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "undergraduate", label: "Undergraduate" },
  { value: "postgraduate", label: "Postgraduate" },
  { value: "vocational", label: "Vocational / Technical" },
  { value: "other", label: "Other" },
];

function formatDeadline(deadline: string | null) {
  if (!deadline) return "Not specified";

  return new Date(`${deadline}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatFunding(value: string | null) {
  if (!value) return "Funding details unavailable";

  const labels: Record<string, string> = {
    fully_funded: "Fully funded",
    partially_funded: "Partially funded",
    tuition_only: "Tuition only",
    stipend: "Stipend",
    other: "Other funding",
  };

  return labels[value] ?? value.replaceAll("_", " ");
}

export default async function ScholarshipsPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;
  const search = params.search?.trim() ?? "";
  const level = params.level ?? "";

  const supabase = await createClient();

  let query = supabase
    .from("scholarships")
    .select(
      "id, title, provider, summary, education_levels, funding_type, country, deadline"
    )
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (search) {
    const safeSearch = search.replace(/[,%()]/g, " ").trim();

    if (safeSearch) {
      query = query.or(
        `title.ilike.%${safeSearch}%,provider.ilike.%${safeSearch}%`
      );
    }
  }

  if (level) {
    query = query.contains("education_levels", [level]);
  }

  const { data: scholarships, error } = await query;

  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#172B43]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-30 border-b border-[#E7EAF0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B45] text-lg font-bold text-white">
              K
            </span>
            <span className="text-lg font-bold tracking-tight text-[#142B45]">
              Kakuma <span className="text-[#167F78]">Connect</span>
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="hidden text-[#64748B] transition hover:text-[#167F78] sm:block">
              Home
            </Link>
            <Link href="/scholarships" className="text-[#167F78]">
              Scholarships
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-[#142B45] px-5 py-2.5 text-white transition hover:bg-[#203F60]"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142B45]">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-[370px] w-[370px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-[-180px] left-[45%] h-[400px] w-[400px] rounded-full bg-[#167F78]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.4fr_0.6fr] lg:px-8 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D9A441]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DCE6EE]">
                Education opportunities
              </span>
            </div>

            <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Your next opportunity
              <span className="block text-[#D9A441]">starts here.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#C5D0DC] sm:text-lg">
              Access scholarship opportunities that open doors to education,
              personal growth and a brighter future for communities in Kakuma,
              Kalobeyei and beyond.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#opportunities"
                className="rounded-lg bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#142B45] transition hover:bg-[#E9BB61]"
              >
                Explore scholarships
              </a>
              <span className="text-sm text-[#C5D0DC]">
                Discover. Apply. Advance.
              </span>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-8 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A441]">
                The power of education
              </p>
              <p className="mt-6 text-3xl font-semibold leading-snug text-white">
                Every opportunity can change a future.
              </p>
              <div className="mt-8 h-px bg-white/15" />
              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-[#C5D0DC]">
                  Connecting communities
                </span>
                <span className="text-sm font-semibold text-[#D9A441]">
                  Kakuma Connect
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORY */}
      <section id="opportunities" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#167F78]">
              Find your opportunity
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142B45] sm:text-4xl">
              Scholarship directory
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B]">
              Explore verified opportunities and find funding that matches
              your educational goals.
            </p>
          </div>

          <div className="text-sm text-[#64748B]">
            Open opportunities for the community
          </div>
        </div>

        {/* SEARCH */}
        <form
          action="/scholarships"
          method="GET"
          className="mt-10 grid gap-3 rounded-2xl border border-[#E4E8EE] bg-white p-4 shadow-[0_8px_30px_rgba(20,43,69,0.04)] sm:grid-cols-[1fr_240px_auto]"
        >
          <div>
            <label htmlFor="search" className="mb-2 block text-xs font-semibold text-[#64748B]">
              SEARCH OPPORTUNITIES
            </label>
            <input
              id="search"
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Scholarship title or provider"
              className="w-full rounded-lg border border-[#E3E8EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#142B45] outline-none transition placeholder:text-[#94A3B8] focus:border-[#167F78] focus:ring-2 focus:ring-[#167F78]/10"
            />
          </div>

          <div>
            <label htmlFor="level" className="mb-2 block text-xs font-semibold text-[#64748B]">
              EDUCATION LEVEL
            </label>
            <select
              id="level"
              name="level"
              defaultValue={level}
              className="w-full rounded-lg border border-[#E3E8EE] bg-[#F8FAFC] px-4 py-3 text-sm text-[#142B45] outline-none transition focus:border-[#167F78] focus:ring-2 focus:ring-[#167F78]/10"
            >
              <option value="">All education levels</option>
              {educationLevels.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-lg bg-[#142B45] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#203F60] sm:w-auto"
            >
              Search
            </button>
          </div>
        </form>

        {/* RESULTS */}
        <div className="mt-10">
          {error ? (
            <div className="rounded-2xl border border-red-200 bg-white p-10 text-center">
              <h3 className="text-lg font-semibold text-[#142B45]">
                Unable to load scholarships
              </h3>
              <p className="mt-2 text-sm text-[#64748B]">
                Please try again later.
              </p>
            </div>
          ) : scholarships && scholarships.length > 0 ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-[#64748B]">
                  Showing{" "}
                  <span className="font-semibold text-[#142B45]">
                    {scholarships.length}
                  </span>{" "}
                  published opportunities
                </p>

                {(search || level) && (
                  <Link
                    href="/scholarships"
                    className="text-sm font-semibold text-[#167F78] hover:underline"
                  >
                    Clear filters
                  </Link>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {scholarships.map((scholarship) => (
                  <article
                    key={scholarship.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E8EE] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#B7D8D3] hover:shadow-[0_18px_45px_rgba(20,43,69,0.09)]"
                  >
                    <div className="h-1 bg-[#167F78]" />

                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex items-start justify-between gap-3">
                        <span className="rounded-md bg-[#E9F4F2] px-3 py-1.5 text-xs font-semibold text-[#167F78]">
                          {formatFunding(scholarship.funding_type)}
                        </span>
                        <span className="text-xs font-medium text-[#94A3B8]">
                          {scholarship.country || "Location unspecified"}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-semibold leading-snug text-[#142B45] transition group-hover:text-[#167F78]">
                        {scholarship.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-[#167F78]">
                        {scholarship.provider}
                      </p>

                      <p className="mt-4 line-clamp-3 text-sm leading-7 text-[#64748B]">
                        {scholarship.summary ||
                          "Explore this opportunity and review the full scholarship information, eligibility and application requirements."}
                      </p>

                      <div className="mt-7 space-y-4 border-t border-[#EDF0F3] pt-5">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#94A3B8]">
                            Education level
                          </p>
                          <p className="mt-1.5 text-sm text-[#334155]">
                            {scholarship.education_levels?.length
                              ? scholarship.education_levels
                                  .map(
                                    (value: string) =>
                                      educationLevels.find(
                                        (item) => item.value === value
                                      )?.label ?? value
                                  )
                                  .join(", ")
                              : "Not specified"}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#94A3B8]">
                            Application deadline
                          </p>
                          <p className="mt-1.5 text-sm font-medium text-[#334155]">
                            {formatDeadline(scholarship.deadline)}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/scholarships/${scholarship.id}`}
                        className="mt-7 flex items-center justify-between rounded-lg border border-[#142B45] px-5 py-3.5 text-sm font-semibold text-[#142B45] transition hover:bg-[#142B45] hover:text-white"
                      >
                        View opportunity
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-[#E4E8EE] bg-white px-6 py-20 text-center shadow-[0_8px_30px_rgba(20,43,69,0.03)]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F4F2] text-2xl text-[#167F78]">
                <span aria-hidden="true">✦</span>
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#167F78]">
                Scholarship directory
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#142B45]">
                No opportunities available yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#64748B]">
                We are building a reliable collection of scholarship
                opportunities for the community. Please check back as new
                opportunities are published.
              </p>

              {(search || level) && (
                <Link
                  href="/scholarships"
                  className="mt-7 inline-flex rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#203F60]"
                >
                  Clear search and filters
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-16 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#EAEFEF] px-7 py-10 sm:px-12 sm:py-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#167F78]">
                Stay connected
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#142B45] sm:text-3xl">
                Your next opportunity could be closer than you think.
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">
                Keep exploring Kakuma Connect for education, opportunities
                and community information.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#142B45] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#203F60]"
            >
              Explore Kakuma Connect →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E4E8EE] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center lg:px-8">
          <Link href="/" className="font-bold tracking-tight text-[#142B45]">
            Kakuma <span className="text-[#167F78]">Connect</span>
          </Link>

          <p className="text-[#94A3B8]">
            © {new Date().getFullYear()} Kakuma Connect. Connecting communities
            to opportunities.
          </p>

          <Link href="/" className="font-medium text-[#64748B] transition hover:text-[#167F78]">
            Back to home
          </Link>
        </div>
      </footer>
    </main>
  );
}
