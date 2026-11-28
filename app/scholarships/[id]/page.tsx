
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ id: string }>;
};

type Scholarship = {
  id: string;
  title: string;
  provider: string | null;
  summary: string | null;
  description: string;
  education_levels: string[] | null;
  eligible_groups: string[] | null;
  funding_type: string | null;
  study_mode: string | null;
  country: string | null;
  deadline: string | null;
  application_url: string | null;
  source_url: string | null;
  contact_email: string | null;
};

function formatLabel(value: string) {
  return value.replaceAll("_", " ");
}

function formatDate(value: string | null) {
  if (!value) return "Not specified";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-b border-gray-200 py-4 last:border-0">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold capitalize text-[#142B45]">
        {value}
      </p>
    </div>
  );
}

export default async function ScholarshipDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("scholarships")
    .select(
      "id, title, provider, summary, description, education_levels, eligible_groups, funding_type, study_mode, country, deadline, application_url, source_url, contact_email"
    )
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) {
    notFound();
  }

  const scholarship = data as Scholarship;

  const deadlinePassed = scholarship.deadline
    ? new Date(`${scholarship.deadline}T23:59:59Z`) < new Date()
    : false;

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
              href="/scholarships"
              className="text-gray-700 transition hover:text-[#11665F]"
            >
              Scholarships
            </Link>

            <Link
              href="/login"
              className="text-gray-700 transition hover:text-[#11665F]"
            >
              Login
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <Link
          href="/scholarships"
          className="text-sm font-bold text-[#11665F] hover:underline"
        >
          ← Back to scholarships
        </Link>

        <section className="mt-7 rounded-2xl bg-[#142B45] px-7 py-10 text-white sm:px-10 sm:py-14">
          <p className="text-xs font-bold tracking-[0.2em] text-[#F2C66D]">
            SCHOLARSHIP OPPORTUNITY
          </p>

          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight sm:text-5xl">
            {scholarship.title}
          </h1>

          <p className="mt-4 text-base font-medium text-white">
            Offered by {scholarship.provider || "Provider not specified"}
          </p>

          {scholarship.summary && (
            <p className="mt-6 max-w-3xl text-sm leading-8 text-white sm:text-base">
              {scholarship.summary}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {scholarship.application_url && !deadlinePassed ? (
              <a
                href={scholarship.application_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#F2C66D] px-6 py-3 text-sm font-bold text-[#142B45] transition hover:bg-white"
              >
                Apply for this scholarship →
              </a>
            ) : (
              <span className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#142B45]">
                {deadlinePassed
                  ? "Application deadline has passed"
                  : "Application link not yet available"}
              </span>
            )}

            {scholarship.deadline && (
              <p className="text-sm font-medium text-white">
                Deadline: {formatDate(scholarship.deadline)}
              </p>
            )}
          </div>
        </section>

        <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-xl font-bold text-[#142B45]">
                About this scholarship
              </h2>

              <div className="mt-5 whitespace-pre-line text-sm leading-8 text-gray-700">
                {scholarship.description}
              </div>
            </section>

            {scholarship.education_levels &&
              scholarship.education_levels.length > 0 && (
                <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
                  <h2 className="text-xl font-bold text-[#142B45]">
                    Education levels
                  </h2>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {scholarship.education_levels.map((level) => (
                      <span
                        key={level}
                        className="rounded-lg border border-[#B8D8D3] bg-[#EAF4F2] px-4 py-2 text-sm font-medium capitalize text-[#115D57]"
                      >
                        {formatLabel(level)}
                      </span>
                    ))}
                  </div>
                </section>
              )}

            {scholarship.eligible_groups &&
              scholarship.eligible_groups.length > 0 && (
                <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
                  <h2 className="text-xl font-bold text-[#142B45]">
                    Who can apply?
                  </h2>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {scholarship.eligible_groups.map((group) => (
                      <span
                        key={group}
                        className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium capitalize text-gray-800"
                      >
                        {formatLabel(group)}
                      </span>
                    ))}
                  </div>
                </section>
              )}

            <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-[#142B45]">
                Application information
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-700">
                Review the eligibility requirements and application
                instructions carefully before submitting your application.
                Use the official application link or contact information
                provided by the scholarship organization.
              </p>

              {scholarship.application_url && !deadlinePassed && (
                <a
                  href={scholarship.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-lg bg-[#11665F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#142B45]"
                >
                  Continue to official application →
                </a>
              )}

              {scholarship.source_url && (
                <p className="mt-5 text-sm">
                  <a
                    href={scholarship.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#11665F] underline-offset-4 hover:underline"
                  >
                    Visit official source
                  </a>
                </p>
              )}
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <h2 className="text-lg font-bold text-[#142B45]">
              Scholarship overview
            </h2>

            <div className="mt-4">
              <DetailRow
                label="Provider"
                value={scholarship.provider || "Not specified"}
              />

              <DetailRow
                label="Funding type"
                value={
                  scholarship.funding_type
                    ? formatLabel(scholarship.funding_type)
                    : "Not specified"
                }
              />

              <DetailRow
                label="Study mode"
                value={
                  scholarship.study_mode
                    ? formatLabel(scholarship.study_mode)
                    : "Not specified"
                }
              />

              <DetailRow
                label="Country"
                value={scholarship.country || "Not specified"}
              />

              <DetailRow
                label="Deadline"
                value={formatDate(scholarship.deadline)}
              />
            </div>

            {scholarship.contact_email && (
              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Questions?
                </p>

                <a
                  href={`mailto:${scholarship.contact_email}`}
                  className="mt-2 block break-all text-sm font-bold text-[#11665F] underline-offset-4 hover:underline"
                >
                  Contact scholarship provider
                </a>
              </div>
            )}

            <p className="mt-6 text-xs leading-6 text-gray-700">
              Always confirm scholarship requirements and deadlines with the
              official provider before applying.
            </p>
          </aside>
        </div>
      </div>

      <footer className="mt-16 border-t border-gray-200 bg-white px-6 py-8">
        <div className="mx-auto max-w-7xl text-sm text-gray-700">
          © {new Date().getFullYear()} Kakuma Connect. Connecting people to
          opportunities.
        </div>
      </footer>
    </main>
  );
}
