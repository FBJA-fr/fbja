import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { contentType, isType } from "@/lib/contentTypes";
import { latest, rowFields, supabase, type Row } from "@/lib/supabase";
import { primaryButton } from "../styles";

export default async function ListPage({ params }: PageProps<"/admin/[type]">) {
  await requireAdmin();
  const { type } = await params;
  if (!isType(type)) notFound();
  const { label, date, single } = contentType(type);
  const order = date ? "date.desc,id" : "created_at.desc";
  const res = await supabase(`/rest/v1/content?type=eq.${type}&order=${order}&select=${rowFields}`, { cache: "no-store" });
  const rows = (await res.json()) as Row[];
  if (single) redirect(`/admin/${type}/${rows[0]?.id ?? "new"}`);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl text-navy">{label}</h1>
        <Link href={`/admin/${type}/new`} className={primaryButton}>Add</Link>
      </div>
      {rows.length === 0 && <p className="mt-6">Nothing here yet.{type !== "galleryImage" && " The site shows sample items until you publish the first one."}</p>}
      <ul className="mt-6 divide-y divide-navy/15">
        {rows.map(latest).map((row) => {
          const name = row.data.title as Record<string, string> | undefined;
          return (
            <li key={row.id}>
              <Link href={`/admin/${type}/${row.id}`} className="flex min-h-12 items-center justify-between gap-4 py-3 hover:underline">
                <span className="font-semibold text-navy">{name?.en || name?.fr || name?.bn || "Untitled"}</span>
                <span className="flex shrink-0 items-center gap-4 text-sm">
                  {row.draft && (
                    <span className="rounded bg-mist px-2.5 py-1 font-semibold text-navy">{row.published ? "Unpublished changes" : "Draft"}</span>
                  )}
                  {row.date}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
