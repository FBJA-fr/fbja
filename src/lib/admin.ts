import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { validSession } from "@/lib/session";
import { configured } from "@/lib/supabase";

export const cookieName = "fbja-admin";
/** The edit page a preview was opened from. */
export const previewCookie = "fbja-preview-from";

const password = process.env.ADMIN_PASSWORD ?? "";
/** Sign-in attempts are not limited, so a password short enough to guess is refused. */
export const ready = configured && password.length >= 16;
/** Includes the password, so changing it signs everyone out. */
export const sessionSecret = `${password}:${process.env.SUPABASE_SECRET_KEY}`;

export const isAdmin = async () => ready && validSession((await cookies()).get(cookieName)?.value, sessionSecret);

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
