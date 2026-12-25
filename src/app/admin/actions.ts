"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { cookieName, isAdmin, ready, requireAdmin, sessionSecret } from "@/lib/admin";
import { contentType, fileTypes, imageTypes, isId, isType, parseContent } from "@/lib/contentTypes";
import { createSession, same, sessionDays } from "@/lib/session";
import { mediaUrl, storageUrl, supabase, type Row } from "@/lib/supabase";

const signedOut = "You were signed out. Sign in again in another tab, then come back here: your text is still in the form.";

export async function login(_: string, form: FormData): Promise<string> {
  if (!ready) return "The admin is not set up yet.";
  if (!same(String(form.get("password") ?? ""), process.env.ADMIN_PASSWORD!)) return "Wrong password.";
  (await cookies()).set(cookieName, createSession(sessionSecret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: sessionDays * 86_400,
  });
  redirect("/admin/news");
}

export async function logout() {
  (await cookies()).delete({ name: cookieName, path: "/admin" });
  (await draftMode()).disable();
  redirect("/admin/login");
}

/**
 * Creates the item, or updates it when there is an id. The form's `intent` is "publish", "draft" or "preview":
 * the last two leave what the site shows alone. Returns what went wrong, so the form keeps the text, or the preview to open.
 */
export async function save(type: string, id: string | null, form: FormData): Promise<{ error: string } | { preview: string }> {
  if (!(await isAdmin())) return { error: signedOut };
  if (!isType(type) || (id !== null && !isId(id))) return { error: "Unknown item." };
  const intent = form.get("intent");
  const publish = intent === "publish";
  const parsed = parseContent(type, form, mediaUrl, !publish);
  if ("error" in parsed) return parsed;
  const { slug, date, data } = parsed.row;
  const { single } = contentType(type);

  let row: Row;
  try {
    const res = await supabase(`/rest/v1/content${id ? `?id=eq.${id}&type=eq.${type}` : ""}`, {
      method: id ? "PATCH" : "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(
        publish
          ? { type, slug, date, data, published: true, draft: null }
          : // The fixed slug of a single item is set from the first draft on, so there is never a second one.
            { type, ...(single && { slug }), draft: { slug, date, data } },
      ),
    });
    if (res.status === 409)
      return { error: single ? "Someone else saved this meanwhile. Reload the page." : "Another item already has this web address. Change it." };
    [row] = (await res.json()) as Row[];
    if (!row) return { error: "This item was deleted meanwhile. Copy your text into a new one." };
  } catch (error) {
    console.error(error);
    return { error: "Could not save. Try again in a moment." };
  }
  if (intent === "preview") return { preview: `/admin/preview?type=${type}&id=${row.id}` };
  if (publish) updateTag("content");
  redirect(publish && !single ? `/admin/${type}` : `/admin/${type}/${row.id}?saved=1`);
}

/** Goes back to the version on the site. */
export async function discardDraft(type: string, id: string) {
  await requireAdmin();
  if (!isType(type) || !isId(id)) return;
  await supabase(`/rest/v1/content?id=eq.${id}&type=eq.${type}&published=is.true`, { method: "PATCH", body: JSON.stringify({ draft: null }) });
  redirect(`/admin/${type}`);
}

export async function remove(type: string, id: string) {
  await requireAdmin();
  if (!isType(type) || !isId(id)) return;
  const res = await supabase(`/rest/v1/content?id=eq.${id}&type=eq.${type}`, {
    method: "DELETE",
    headers: { Prefer: "return=representation" },
  });
  const [row] = (await res.json()) as Row[];
  // shortcut: only a deleted item takes its files along, clean up replaced ones too if storage fills up
  const prefixes = [row?.data, row?.draft?.data].flatMap((data) => Object.values(data ?? {})).flat().flatMap((v) =>
    typeof v === "string" && v.startsWith(mediaUrl) ? [v.slice(mediaUrl.length)] : [],
  );
  if (prefixes.length)
    await supabase("/storage/v1/object/media", { method: "DELETE", body: JSON.stringify({ prefixes }) }).catch(console.error);
  updateTag("content");
  redirect(`/admin/${type}`);
}

/** A one-time address the browser sends the file to, past the size limit on actions. */
export async function createUpload(mime: string): Promise<{ error: string } | { uploadUrl: string; publicUrl: string }> {
  if (!(await isAdmin())) return { error: signedOut };
  const types = { ...imageTypes, ...fileTypes };
  if (!Object.hasOwn(types, mime)) return { error: "This kind of file is not accepted." };
  const path = `${randomUUID()}.${types[mime]}`;
  try {
    const res = await supabase(`/storage/v1/object/upload/sign/media/${path}`, { method: "POST", body: "{}" });
    const { url } = (await res.json()) as { url: string };
    return { uploadUrl: `${storageUrl}${url}`, publicUrl: `${mediaUrl}${path}` };
  } catch (error) {
    console.error(error);
    return { error: "Could not upload. Try again in a moment." };
  }
}
