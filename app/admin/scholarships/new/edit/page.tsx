
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateScholarship } from "../../actions";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

const educationLevels = [
  { value: "primary", label: "Primary education" },
  { value: "secondary", label: "Secondary education" },
  { value: "undergraduate", label: "Undergraduate" },
  { value: "postgraduate", label: "Postgraduate" },
  { value: "vocational", label: "Vocational / Technical" },
  { value: "other", label: "Other" },
];

const eligibleGroups = [
  { value: "refugees", label: "Refugees" },
  { value: "asylum_seekers", label: "Asylum seekers" },
  { value: "host_community", label: "Host community" },
  { value: "women", label: "Women and girls" },
  { value: "persons_with_disabilities", label: "Persons with disabilities" },
  { value: "all", label: "All applicants" },
];

export default async function EditScholarshipPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const { error: formError } = await searchParams;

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

  if (!admin) redirect("/feed");

  const { data: scholarship, error } = await supabase
    .from("scholarships")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !scholarship) notFound();

  return (
    <main className="min-h-screen bg-[#F5F3ED]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/admin"
            className="text-lg font-bold text-[#142B45]"
          >
            Kakuma Connect
          </Link>

          <Link
            href="/admin/scholarships"
            className="text-sm font-medium text-gray-600 hover:text-[#159C91]"
          >
            Back to scholarships
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link
          href="/admin/scholarships"
          className="text-sm font-medium text-[#159C91] hover:underline"
        >
          ← All scholarships
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold text-[#159C91]">
            CONTENT MANAGEMENT
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#142B45]">
            Edit scholarship
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Update the scholarship information below.
          </p>
        </div>

        {formError && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {formError}
          </div>
        )}

        <form action={updateScholarship} className="mt-8 space-y-8">
          <input type="hidden" name="id" value={scholarship.id} />

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Basic information
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Scholarship title" required>
                <input
                  name="title"
                  required
                  defaultValue={scholarship.title}
                  className="field-input"
                />
              </Field>

              <Field label="Provider / Organization" required>
                <input
                  name="provider"
                  required
                  defaultValue={scholarship.provider}
                  className="field-input"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Scholarship information
            </h2>

            <div className="mt-5 space-y-5">
              <Field label="Short summary">
                <textarea
                  name="summary"
                  rows={3}
                  defaultValue={scholarship.summary ?? ""}
                  className="field-input"
                />
              </Field>

              <Field label="Full description" required>
                <textarea
                  name="description"
                  required
                  rows={8}
                  defaultValue={scholarship.description}
                  className="field-input"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Education levels
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Select all applicable education levels.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {educationLevels.map((level) => (
                <label
                  key={level.value}
                  className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    name="education_levels"
                    value={level.value}
                    defaultChecked={(
                      scholarship.education_levels ?? []
                    ).includes(level.value)}
                    className="h-4 w-4 shrink-0 accent-[#159C91]"
                  />
                  <span>{level.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Eligible applicant groups
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {eligibleGroups.map((group) => (
                <label
                  key={group.value}
                  className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    name="eligible_groups"
                    value={group.value}
                    defaultChecked={(
                      scholarship.eligible_groups ?? []
                    ).includes(group.value)}
                    className="h-4 w-4 shrink-0 accent-[#159C91]"
                  />
                  <span>{group.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Additional details
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Funding type">
                <select
                  name="funding_type"
                  defaultValue={scholarship.funding_type ?? ""}
                  className="field-input"
                >
                  <option value="">Select funding type</option>
                  <option value="fully_funded">Fully funded</option>
                  <option value="partially_funded">Partially funded</option>
                  <option value="tuition_only">Tuition only</option>
                  <option value="stipend">Stipend</option>
                  <option value="other">Other</option>
                </select>
              </Field>

              <Field label="Study mode">
                <select
                  name="study_mode"
                  defaultValue={scholarship.study_mode ?? ""}
                  className="field-input"
                >
                  <option value="">Select study mode</option>
                  <option value="on_campus">On campus</option>
                  <option value="online">Online</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="other">Other</option>
                </select>
              </Field>

              <Field label="Country">
                <input
                  name="country"
                  defaultValue={scholarship.country ?? ""}
                  className="field-input"
                />
              </Field>

              <Field label="Application deadline">
                <input
                  type="date"
                  name="deadline"
                  defaultValue={scholarship.deadline ?? ""}
                  className="field-input"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Application and contact
            </h2>

            <div className="mt-5 space-y-5">
              <Field label="Application URL">
                <input
                  type="url"
                  name="application_url"
                  defaultValue={scholarship.application_url ?? ""}
                  className="field-input"
                />
              </Field>

              <Field label="Official source URL">
                <input
                  type="url"
                  name="source_url"
                  defaultValue={scholarship.source_url ?? ""}
                  className="field-input"
                />
              </Field>

              <Field label="Contact email">
                <input
                  type="email"
                  name="contact_email"
                  defaultValue={scholarship.contact_email ?? ""}
                  className="field-input"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#142B45]">
              Publication status
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Current status:{" "}
              <span className="font-semibold capitalize">
                {scholarship.status}
              </span>
            </p>

            <label className="mt-5 block text-sm font-medium text-gray-700">
              Choose status
            </label>

            <select
              name="status"
              defaultValue={scholarship.status}
              className="field-input mt-2"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </section>

          <div className="flex flex-wrap justify-end gap-3">
            <Link
              href="/admin/scholarships"
              className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="rounded-lg bg-[#142B45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#159C91]"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}
