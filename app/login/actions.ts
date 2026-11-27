"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function back(path: string, key: "error" | "notice", message: string): never {
  redirect(`${path}?${key}=${encodeURIComponent(message)}`);
}

export async function login(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });
  if (error) {
    back(
      "/login",
      "error",
      error.message === "Invalid login credentials"
        ? "Email or password is incorrect. If you are new, create an account."
        : error.message
    );
  }
  redirect("/feed");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
    options: { data: { full_name: String(formData.get("full_name") ?? "") } },
  });
  if (error) back("/signup", "error", error.message);
  if (!data.session) {
    back("/login", "notice", "Account created. Confirm your email, then log in.");
  }
  redirect("/feed");
}

export async function signout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
