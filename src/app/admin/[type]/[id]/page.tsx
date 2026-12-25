import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { contentType, isId, isType } from "@/lib/contentTypes";
import { latest, rowFields, supabase, type Row } from "@/lib/supabase";
import ContentForm from "./ContentForm";

export default async function EditPage({ params, searchParams }: PageProps<"/admin/[type]/[id]">) {
  await requireAdmin();
  const { type, id } = await params;
  if (!isType(type)) notFound();
  let row: Row | undefined;
  if (id !== "new") {
    if (!isId(id)) notFound();
    const res = await supabase(`/rest/v1/content?id=eq.${id}&type=eq.${type}&select=${rowFields}`, { cache: "no-store" });
    [row] = (await res.json()) as Row[];
    if (!row) notFound();
  }
  const { label, single, fields } = contentType(type);

  const sources = [...new Set(fields.flatMap((f) => f.from ?? []))];
  const options: Record<string, Row[]> = Object.fromEntries(
    await Promise.all(
      sources.map(async (from) => {
        const res = await supabase(`/rest/v1/content?type=eq.${from}&published=is.true&order=date.desc,id&select=id,slug,date,data`, { cache: "no-store" });
        return [from, await res.json()];
      }),
    ),
  );

  const saved = Boolean((await searchParams).saved);

  return (
    <>
      <h1 className="mb-6 text-3xl text-navy">{single ? label : `${label}: ${row ? "edit" : "new"}`}</h1>
      {(saved || row?.draft) && (
        <p role="status" className="mb-6 bg-mist px-4 py-3 font-semibold text-navy">
          {!row?.draft
            ? "Published."
            : `${saved ? "Draft saved. " : ""}${row.published ? "These changes are not on the site yet: it still shows the published version." : "This is a draft, not on the site yet."}`}
        </p>
      )}
      <ContentForm key={`${id} ${Boolean(row?.draft)}`} type={type} row={row && latest(row)} options={options} today={new Date().toISOString().slice(0, 10)} />
    </>
  );
}
