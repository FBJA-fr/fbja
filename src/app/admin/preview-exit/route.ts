import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { previewCookie } from "@/lib/admin";

/** Ends the preview and returns to the item being edited. */
export async function GET() {
  (await draftMode()).disable();
  const from = (await cookies()).get(previewCookie)?.value;
  redirect(from?.startsWith("/admin/") ? from : "/admin");
}
