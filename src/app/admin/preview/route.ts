import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { previewCookie, requireAdmin } from "@/lib/admin";
import { contentType, isId, isType } from "@/lib/contentTypes";
import { latest, rowFields, supabase, type Row } from "@/lib/supabase";

/** Turns the preview on in this browser and opens the page that shows the item. */
export async function GET(request: NextRequest) {
  await requireAdmin();
  const type = request.nextUrl.searchParams.get("type") ?? "";
  const id = request.nextUrl.searchParams.get("id") ?? "";
  if (!isType(type) || !isId(id)) redirect("/admin");
  const res = await supabase(`/rest/v1/content?id=eq.${id}&type=eq.${type}&select=${rowFields}`, { cache: "no-store" });
  const [row] = (await res.json()) as Row[];
  if (!row) redirect(`/admin/${type}`);

  (await draftMode()).enable();
  (await cookies()).set(previewCookie, `/admin/${type}/${id}`, { httpOnly: true, sameSite: "lax", path: "/admin" });

  const { path, slug } = contentType(type);
  const version = latest(row);
  const text = (version.data.title ?? version.data.caption) as Record<string, string> | undefined;
  const locale = ["fr", "en", "bn"].find((l) => text?.[l]) ?? "fr";
  redirect(`/${locale}${path}${slug ? `/${version.slug}` : ""}`);
}
