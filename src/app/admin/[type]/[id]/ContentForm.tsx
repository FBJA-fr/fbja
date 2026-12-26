"use client";

import Image from "next/image";
import { startTransition, useActionState, useState } from "react";
import FormField, { control } from "@/components/Field";
import { contentType, defaultHero, fileTypes, imageTypes, languages, type Field, type TypeName } from "@/lib/contentTypes";
import type { Row } from "@/lib/supabase";
import { newsTopics } from "@/lib/topics";
import en from "@/messages/en.json";
import { createUpload, discardDraft, remove, save } from "../../actions";
import { primaryButton, secondaryButton } from "../../styles";

export default function ContentForm({
  type,
  row,
  options,
  today,
}: {
  type: TypeName;
  row?: Row;
  /** Items to pick from, by type. */
  options: Record<string, Row[]>;
  today: string;
}) {
  const [error, action, saving] = useActionState(async (_: string, form: FormData) => {
    const result = await save(type, row?.id ?? null, form);
    if ("error" in result) return result.error;
    // Replaces this page in the history: going back to an empty "new" form would create the item twice.
    window.location.replace(result.preview);
    return "";
  }, "");
  const [uploads, setUploads] = useState(0);
  const { fields, date, slug, single } = contentType(type);
  const text = (name: string) => (row?.data[name] as string | undefined) ?? "";

  return (
    <form
      // Not <form action>: React would empty the fields after an error.
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
        startTransition(() => action(form));
      }}
      className="space-y-7"
    >
      {date && <FormField label={date} name="date" type="date" required defaultValue={row?.date ?? today} />}
      {date === "Publication date" && <p className="-mt-5 text-sm">With a future date, it stays hidden until that day.</p>}

      {fields.map((field) => {
        const { name, label, kind, required } = field;
        if (kind === "localized" || kind === "localizedLong") {
          const value = row?.data[name] as Record<string, string> | undefined;
          return (
            <fieldset key={name} className="space-y-3 border-t border-navy/15 pt-4">
              <legend className="pr-3 font-bold text-navy">{label}</legend>
              {name === "body" && <p className="text-sm">Leave an empty line between paragraphs.</p>}
              {Object.entries(languages).map(([lang, language]) => (
                <FormField
                  key={lang}
                  label={language}
                  name={`${name}.${lang}`}
                  multiline={kind === "localizedLong"}
                  rows={name === "body" ? 12 : 3}
                  defaultValue={value?.[lang]}
                />
              ))}
            </fieldset>
          );
        }
        if (kind === "topic")
          return (
            <fieldset key={name}>
              <legend className="font-bold text-navy">{label}</legend>
              {newsTopics.map((topic) => (
                <label key={topic} className="mr-6 inline-flex min-h-11 items-center gap-2">
                  <input type="radio" name={name} value={topic} required={required} defaultChecked={text(name) === topic} />
                  {en.news.topics[topic]}
                </label>
              ))}
            </fieldset>
          );
        if (kind === "pick" && field.from) {
          const items = options[field.from];
          return (
            <div key={name}>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={`f-${name}`} className="text-sm font-semibold text-navy">{label}</label>
                {/* A new tab, so the choices made here are not lost. */}
                <a href={`/admin/${field.from}/new`} target="_blank" className="inline-flex min-h-11 items-center text-blue underline">
                  Add new<span className="sr-only"> {field.from}, in a new tab</span>
                </a>
              </div>
              <select id={`f-${name}`} name={name} defaultValue={text(name)} className={`${control} min-h-12`}>
                <option value="">{field.from === "event" ? "Automatic: the next event" : "Automatic: the latest"}</option>
                {items.map((item) => {
                  const title = item.data.title as Record<string, string>;
                  return (
                    <option key={item.id} value={item.id}>
                      {title.en || title.fr || title.bn} ({item.date}{field.from !== "event" && item.date! > today ? ", hidden until then" : ""})
                    </option>
                  );
                })}
              </select>
              {!items.length && <p className="mt-1.5 text-sm">Nothing to choose yet. Publish one, then reload this page.</p>}
            </div>
          );
        }
        if (kind === "images") {
          const initial = (row?.data[name] as string[] | undefined) ?? (type === "homepage" ? defaultHero : []);
          return <Upload key={name} field={field} initial={initial} onBusy={(change) => setUploads((n) => n + change)} />;
        }
        if (kind === "image" || kind === "file")
          return <Upload key={name} field={field} initial={text(name) ? [text(name)] : []} onBusy={(change) => setUploads((n) => n + change)} />;
        return <FormField key={name} label={label} name={name} type={kind === "link" ? "url" : "text"} defaultValue={text(name)} />;
      })}

      {single && <p className="text-sm">The other news and events, and the press releases, are always the latest.</p>}

      {slug && <FormField label="Web address (leave empty to make it from the title)" name="slug" defaultValue={row?.slug ?? ""} />}

      <p role="alert" className="font-semibold text-red">{error}</p>
      <div className="flex flex-wrap items-center gap-6">
        {/* First, so that Enter in a field saves a draft and never publishes. */}
        <button name="intent" value="draft" formNoValidate disabled={saving || uploads > 0} className={secondaryButton}>
          Save draft
        </button>
        <button name="intent" value="preview" formNoValidate disabled={saving || uploads > 0} className={secondaryButton}>
          Preview
        </button>
        <button name="intent" value="publish" disabled={saving || uploads > 0} className={primaryButton}>
          {uploads > 0 ? "Uploading…" : saving ? "Saving…" : "Publish"}
        </button>
        {row?.published && row.draft && (
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (confirm("Drop these changes and go back to the published version?")) startTransition(() => discardDraft(type, row.id));
            }}
            className="min-h-12 cursor-pointer underline"
          >
            Discard changes
          </button>
        )}
        {row && !single && (
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (confirm("Delete this item and its files for good?")) startTransition(() => remove(type, row.id));
            }}
            className="min-h-12 cursor-pointer text-red underline"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

/** One file, replaced by the next one chosen, or a list of photos for the kind "images". */
function Upload({ field, initial, onBusy }: { field: Field; initial: string[]; onBusy: (change: 1 | -1) => void }) {
  const [urls, setUrls] = useState(initial);
  const [error, setError] = useState("");
  const many = field.kind === "images";
  const types = field.kind === "file" ? fileTypes : imageTypes;

  async function upload(input: HTMLInputElement) {
    const files = [...(input.files ?? [])];
    setError("");
    if (files.some((f) => !Object.hasOwn(types, f.type))) return setError(`Use one of these: ${Object.values(types).join(", ")}.`);
    if (files.some((f) => f.size > 20 * 1024 * 1024)) return setError("A file can be 20 MB at most.");
    if (field.max && urls.length + files.length > field.max) return setError(`Keep ${field.max} photos at most. Remove one first.`);
    onBusy(1);
    try {
      for (const file of files) {
        const target = await createUpload(file.type);
        if ("error" in target) return setError(target.error);
        const res = await fetch(target.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
        if (!res.ok) throw new Error(String(res.status));
        setUrls((all) => (many ? [...all, target.publicUrl] : [target.publicUrl]));
      }
    } catch {
      setError("Could not upload. Try again.");
    } finally {
      input.value = "";
      onBusy(-1);
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor={`f-${field.name}`} className="block font-bold text-navy">{field.label}</label>
      {many && <p className="text-sm">Shown in this order, {field.max} at most. You can choose several at once. Wide photos work best.</p>}
      <ul className="flex flex-wrap gap-4">
        {urls.map((url, i) => (
          <li key={url}>
            <input type="hidden" name={field.name} value={url} />
            {types === imageTypes ? (
              <Image src={url} alt="" width={240} height={160} className="h-40 w-60 object-cover" />
            ) : (
              <a href={url} target="_blank" className="text-blue underline">Current file</a>
            )}
            {(many || !field.required) && (
              <button
                type="button"
                aria-label={many ? `Remove photo ${i + 1}` : undefined}
                onClick={() => setUrls((all) => all.filter((u) => u !== url))}
                className="block min-h-11 cursor-pointer underline"
              >
                Remove
              </button>
            )}
          </li>
        ))}
      </ul>
      <input
        id={`f-${field.name}`}
        type="file"
        multiple={many}
        accept={Object.keys(types).join(",")}
        onChange={(e) => upload(e.currentTarget)}
        className="block cursor-pointer file:mr-4 file:min-h-11 file:cursor-pointer file:rounded file:border file:border-solid file:border-navy/40 file:bg-white file:px-5 file:font-bold file:text-navy hover:file:bg-mist"
      />
      <p role="alert" className="text-red">{error}</p>
    </div>
  );
}
