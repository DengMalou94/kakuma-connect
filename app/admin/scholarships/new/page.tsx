
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createScholarship } from "../actions";

type PageProps = {
  searchParams: Promise<{
    error?: string;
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

const eligibleGroups = [
  { value: "refugees", label: "Refugees" },
  { value: "host_community", label: "Host community" },
  { value: "women_girls", label: "Women and girls" },
  {
    value: "persons_with_disabilities",
    label: "Persons with disabilities",
  },
  { value: "all_applicants", label: "All applicants" },
];

export default async function NewScholarshipPage({
  searchParams,
}: PageProps) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) redirect("/");

  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#F5F3ED] px-5 py-10">
      <div className="mx-auto max-w-4xl">

        {/* HEADER */}
        <Link
          href="/admin/scholarships"
          className="text-sm font-semibold text-[#159C91] hover:underline"
        >
          ← Back to scholarships
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#159C91]">
            Kakuma Connect / Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#142B45]">
            Add a scholarship
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Create and manage scholarship opportunities for the Kakuma and
            Kalobeyei communities.
          </p>
        </div>

        {/* ERROR MESSAGE */}
        {params.error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {params.error}
          </div>
        )}

        <form action={createScholarship} className="mt-8 space-y-7">

          {/* SECTION 1: BASIC INFORMATION */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-[#142B45]">
                01. Basic information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Enter the scholarship name and the organization offering it.
              </p>
            </div>

            <div className="grid gap-5">
              <div>
                <label htmlFor="title" className="mb-2 block text-sm font-semibold text-gray-700">
                  Scholarship title *
                </label>
                <input
                  id="title"
                  name="title"
                  required
                  placeholder="e.g. Undergraduate Scholarship 2027"
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="provider" className="mb-2 block text-sm font-semibold text-gray-700">
                  Provider / Organization *
                </label>
                <input
                  id="provider"
                  name="provider"
                  required
                  placeholder="Name of the organization offering the scholarship"
                  className="field-input"
                />
              </div>
            </div>
          </section>

          {/* SECTION 2: SUMMARY AND DESCRIPTION */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-[#142B45]">
                02. Scholarship information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Provide a short overview and the complete scholarship details.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label htmlFor="summary" className="mb-2 block text-sm font-semibold text-gray-700">
                  Short summary
                </label>
                <textarea
                  id="summary"
                  name="summary"
                  rows={3}
                  placeholder="Write 2–3 sentences summarizing what this scholarship offers, who it supports and its main benefit."
                  className="field-input"
                />
                <p className="mt-2 text-xs text-gray-500">
                  A short introduction displayed on scholarship listing cards.
                </p>
              </div>

              <div>
                <label htmlFor="description" className="mb-2 block text-sm font-semibold text-gray-700">
                  Full scholarship description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={9}
                  placeholder="Explain the scholarship in detail.

Include:
- Scholarship objectives
- Benefits and financial support
- Eligibility requirements
- Required documents
- Application procedure
- Important conditions"
                  className="field-input"
                />
                <p className="mt-2 text-xs text-gray-500">
                  This is the complete information applicants will read on the
                  scholarship details page.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: EDUCATION LEVELS */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              03. Education levels *
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Select every education level covered by this scholarship.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {educationLevels.map((level) => (
                <label
                  key={level.value}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <input
                    type="checkbox"
                    name="education_levels"
                    value={level.value}
                    className="h-4 w-4 accent-[#159C91]"
                  />
                  {level.label}
                </label>
              ))}
            </div>
          </section>

          {/* SECTION 4: ELIGIBILITY */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              04. Eligible applicant groups
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Select the groups eligible to apply.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {eligibleGroups.map((group) => (
                <label
                  key={group.value}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <input
                    type="checkbox"
                    name="eligible_groups"
                    value={group.value}
                    className="h-4 w-4 accent-[#159C91]"
                  />
                  {group.label}
                </label>
              ))}
            </div>
          </section>

          {/* SECTION 5: ADDITIONAL DETAILS */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              05. Additional details
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add funding, study and location information.
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="funding_type" className="mb-2 block text-sm font-semibold text-gray-700">
                  Funding type
                </label>
                <select id="funding_type" name="funding_type" className="field-input">
                  <option value="">Select funding type</option>
                  <option value="fully_funded">Fully funded</option>
                  <option value="partially_funded">Partially funded</option>
                  <option value="tuition_only">Tuition only</option>
                  <option value="stipend">Stipend</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="study_mode" className="mb-2 block text-sm font-semibold text-gray-700">
                  Study mode
                </label>
                <select id="study_mode" name="study_mode" className="field-input">
                  <option value="">Select study mode</option>
                  <option value="on_campus">On campus</option>
                  <option value="online">Online</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label htmlFor="country" className="mb-2 block text-sm font-semibold text-gray-700">
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  placeholder="e.g. Kenya"
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="deadline" className="mb-2 block text-sm font-semibold text-gray-700">
                  Application deadline
                </label>
                <input
                  id="deadline"
                  name="deadline"
                  type="date"
                  className="field-input"
                />
              </div>
            </div>
          </section>

          {/* SECTION 6: APPLICATION AND CONTACT */}
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              06. Application and contact
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Provide official links and contact information.
            </p>

            <div className="mt-5 grid gap-5">
              <div>
                <label htmlFor="application_url" className="mb-2 block text-sm font-semibold text-gray-700">
                  Application link
                </label>
                <input
                  id="application_url"
                  name="application_url"
                  type="url"
                  placeholder="https://example.org/apply"
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="source_url" className="mb-2 block text-sm font-semibold text-gray-700">
                  Official source link
                </label>
                <input
                  id="source_url"
                  name="source_url"
                  type="url"
                  placeholder="https://example.org/scholarship"
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="contact_email" className="mb-2 block text-sm font-semibold text-gray-700">
                  Contact email
                </label>
                <input
                  id="contact_email"
                  name="contact_email"
                  type="email"
                  placeholder="contact@example.org"
                  className="field-input"
                />
              </div>
            </div>
          </section>

          {/* FORM ACTIONS */}
          <div className="flex flex-wrap justify-end gap-3 pb-8">
            <Link
              href="/admin/scholarships"
              className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              name="status"
              value="draft"
              className="rounded-lg border border-[#142B45] px-5 py-3 text-sm font-semibold text-[#142B45] hover:bg-gray-100"
            >
              Save as draft
            </button>

            <button
              type="submit"
              name="status"
              value="published"
              className="rounded-lg bg-[#159C91] px-5 py-3 text-sm font-semibold text-white hover:bg-[#117F76]"
            >
              Publish scholarship
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
