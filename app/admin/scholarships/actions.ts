
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

type ScholarshipStatus = "draft" | "published" | "archived";

function getValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getList(formData: FormData, key: string) {
  return formData
    .getAll(key)
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function getStatus(formData: FormData): ScholarshipStatus {
  const status = getValue(formData, "status");

  if (
    status === "published" ||
    status === "archived" ||
    status === "draft"
  ) {
    return status;
  }

  return "draft";
}

async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: admin, error } = await supabase
    .from("admin_users")
    .select("user_id, role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !admin) {
    redirect("/");
  }

  return { supabase, user, admin };
}

function getScholarshipData(formData: FormData) {
  const status = getStatus(formData);

  return {
    title: getValue(formData, "title"),
    provider: getValue(formData, "provider"),
    summary: getValue(formData, "summary") || null,
    description: getValue(formData, "description"),

    education_levels: getList(formData, "education_levels"),
    eligible_groups: getList(formData, "eligible_groups"),

    funding_type: getValue(formData, "funding_type") || null,
    study_mode: getValue(formData, "study_mode") || null,
    country: getValue(formData, "country") || null,
    deadline: getValue(formData, "deadline") || null,

    application_url: getValue(formData, "application_url") || null,
    source_url: getValue(formData, "source_url") || null,
    contact_email: getValue(formData, "contact_email") || null,

    status,
    published_at:
      status === "published" ? new Date().toISOString() : null,
  };
}

function validateScholarship(
  scholarship: ReturnType<typeof getScholarshipData>
) {
  if (
    !scholarship.title ||
    !scholarship.provider ||
    !scholarship.description
  ) {
    return "Title, provider and description are required";
  }

  if (scholarship.education_levels.length === 0) {
    return "Select at least one education level";
  }

  return null;
}

function refreshScholarshipPages(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/scholarships");
  revalidatePath("/scholarships");

  if (id) {
    revalidatePath(`/scholarships/${id}`);
  }
}

// CREATE A SCHOLARSHIP
export async function createScholarship(formData: FormData) {
  const { supabase, user } = await requireAdmin();

  const scholarship = getScholarshipData(formData);
  const validationError = validateScholarship(scholarship);

  if (validationError) {
    redirect(
      `/admin/scholarships/new?error=${encodeURIComponent(validationError)}`
    );
  }

  const { data, error } = await supabase
    .from("scholarships")
    .insert({
      ...scholarship,
      created_by: user.id,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Create scholarship error:", error.message);

    redirect(
      `/admin/scholarships/new?error=${encodeURIComponent(error.message)}`
    );
  }

  refreshScholarshipPages(data.id);

  redirect("/admin/scholarships?success=Scholarship%20created");
}

// UPDATE A SCHOLARSHIP
export async function updateScholarship(formData: FormData) {
  const { supabase } = await requireAdmin();

  const id = getValue(formData, "id");

  if (!id) {
    redirect("/admin/scholarships?error=Missing%20scholarship%20ID");
  }

  const scholarship = getScholarshipData(formData);
  const validationError = validateScholarship(scholarship);

  if (validationError) {
    redirect(
      `/admin/scholarships/${id}/edit?error=${encodeURIComponent(validationError)}`
    );
  }

  // Preserve the original publication date when editing
  // an already published scholarship.
  const { data: existing, error: existingError } = await supabase
    .from("scholarships")
    .select("id, published_at")
    .eq("id", id)
    .maybeSingle();

  if (existingError || !existing) {
    redirect("/admin/scholarships?error=Scholarship%20not%20found");
  }

  const publishedAt =
    scholarship.status === "published"
      ? existing.published_at || new Date().toISOString()
      : null;

  const { error } = await supabase
    .from("scholarships")
    .update({
      ...scholarship,
      published_at: publishedAt,
    })
    .eq("id", id);

  if (error) {
    console.error("Update scholarship error:", error.message);

    redirect(
      `/admin/scholarships/${id}/edit?error=${encodeURIComponent(error.message)}`
    );
  }

  refreshScholarshipPages(id);

  redirect("/admin/scholarships?success=Scholarship%20updated");
}

// PUBLISH, UNPUBLISH OR ARCHIVE A SCHOLARSHIP
export async function updateScholarshipStatus(formData: FormData) {
  const { supabase } = await requireAdmin();

  const id = getValue(formData, "id");
  const status = getValue(formData, "status");

  if (!id) {
    redirect("/admin/scholarships?error=Missing%20scholarship%20ID");
  }

  if (
    status !== "draft" &&
    status !== "published" &&
    status !== "archived"
  ) {
    redirect("/admin/scholarships?error=Invalid%20scholarship%20status");
  }

  const { data: existing, error: existingError } = await supabase
    .from("scholarships")
    .select("id, published_at")
    .eq("id", id)
    .maybeSingle();

  if (existingError || !existing) {
    redirect("/admin/scholarships?error=Scholarship%20not%20found");
  }

  const publishedAt =
    status === "published"
      ? existing.published_at || new Date().toISOString()
      : null;

  const { error } = await supabase
    .from("scholarships")
    .update({
      status,
      published_at: publishedAt,
    })
    .eq("id", id);

  if (error) {
    console.error("Update scholarship status error:", error.message);

    redirect(
      `/admin/scholarships?error=${encodeURIComponent(error.message)}`
    );
  }

  refreshScholarshipPages(id);

  const message =
    status === "published"
      ? "Scholarship published"
      : status === "archived"
        ? "Scholarship archived"
        : "Scholarship moved to drafts";

  redirect(
    `/admin/scholarships?success=${encodeURIComponent(message)}`
  );
}

// PERMANENTLY DELETE A SCHOLARSHIP
export async function deleteScholarship(formData: FormData) {
  const { supabase } = await requireAdmin();

  const id = getValue(formData, "id");

  if (!id) {
    redirect("/admin/scholarships?error=Missing%20scholarship%20ID");
  }

  const { data, error } = await supabase
    .from("scholarships")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Delete scholarship error:", error.message);

    redirect(
      `/admin/scholarships?error=${encodeURIComponent(error.message)}`
    );
  }

  if (!data) {
    redirect(
      "/admin/scholarships?error=Scholarship%20could%20not%20be%20deleted"
    );
  }

  refreshScholarshipPages(id);

  redirect("/admin/scholarships?success=Scholarship%20deleted");
}
