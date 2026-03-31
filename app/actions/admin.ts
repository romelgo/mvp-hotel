"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getAdminUsers() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_admin_users");

  if (error) {
    console.error("Error fetching users via RPC:", error);
    throw new Error("Failed to fetch users");
  }

  return data;
}

export async function updateUserRole(userId: string, newRole: "admin" | "user") {
  const supabase = await createClient();

  const { error } = await supabase.rpc("set_user_role", {
    target_user_id: userId,
    new_role: newRole,
  });

  if (error) {
    console.error("Error updating user role:", error.message, error.details);
    throw new Error(error.message || "Failed to update role");
  }

  revalidatePath("/admin/users");
  return { success: true };
}
