const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.SUPABASE_SECRET_KEY;

export const configured = Boolean(url && key);
export const storageUrl = `${url}/storage/v1`;
export const mediaUrl = `${storageUrl}/object/public/media/`;

export type Version = { slug: string | null; date: string | null; data: Record<string, unknown> };
/** The version on the site when `published`, and the unpublished one in `draft`. */
export type Row = Version & { id: string; published: boolean; draft: Version | null };
export const rowFields = "id,slug,date,data,published,draft";
/** What the admin edits and the preview shows: the draft when there is one. */
export const latest = (row: Row): Row => ({ ...row, ...row.draft });

/** A request with full rights: server only, and in the admin only after isAdmin(). A 409 (slug taken) is left to the caller. */
export async function supabase(path: string, init: RequestInit = {}) {
  const res = await fetch(`${url}${path}`, {
    ...init,
    headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...init.headers },
  });
  if (!res.ok && res.status !== 409) throw new Error(`Supabase ${res.status} on ${path}: ${await res.text()}`);
  return res;
}
