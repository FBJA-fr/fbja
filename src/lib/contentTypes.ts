import { newsTopics } from "./topics.ts";

export type Field = {
  name: string;
  label: string;
  kind: "localized" | "localizedLong" | "text" | "link" | "topic" | "image" | "images" | "file" | "pick";
  required?: boolean;
  /** For "pick": the type to choose an item from. */
  from?: "news" | "statement" | "event";
  /** For "images": the most it takes. */
  max?: number;
};

/** `path`: where the site shows it, with the slug added when there is one. `single`: one item, opened directly instead of through a list. */
type ContentType = { label: string; path: string; date?: string; slug?: boolean; single?: boolean; fields: Field[] };

/** Hero photos until others are chosen in the admin. */
export const defaultHero = ["/images/wide-marseille-charter.jpg", "/images/wide-cameras.jpg", "/images/wide-studio-mic.jpg"];

const title: Field = { name: "title", label: "Title", kind: "localized", required: true };

/** What the admin manages. The same names are listed in supabase/schema.sql. */
export const contentTypes = {
  homepage: {
    label: "Homepage",
    path: "",
    single: true,
    fields: [
      { name: "hero", label: "Large photos at the top", kind: "images", required: true, max: 6 }, // more slide buttons do not fit on a phone
      { name: "statement", label: "Statement", kind: "pick", from: "statement" },
      { name: "news", label: "Main news, shown large", kind: "pick", from: "news" },
      { name: "event", label: "Main event, shown large", kind: "pick", from: "event" },
    ],
  },
  news: {
    label: "News",
    path: "/news",
    date: "Publication date",
    slug: true,
    fields: [
      title,
      { name: "topic", label: "Topic", kind: "topic", required: true },
      { name: "image", label: "Photo", kind: "image", required: true },
      { name: "excerpt", label: "Summary", kind: "localizedLong" },
      { name: "body", label: "Text", kind: "localizedLong" },
    ],
  },
  statement: {
    label: "Statements",
    path: "/news/statements",
    date: "Publication date",
    slug: true,
    fields: [
      title,
      { name: "body", label: "Text", kind: "localizedLong" },
      { name: "scan", label: "Signed letter, as an image", kind: "image" },
      { name: "pdf", label: "PDF document", kind: "file" },
    ],
  },
  event: { label: "Events", path: "/events", date: "Event date", fields: [title, { name: "location", label: "Place", kind: "text" }, { name: "image", label: "Photo", kind: "image" }] },
  pressItem: {
    label: "Press releases",
    path: "/press",
    date: "Publication date",
    fields: [title, { name: "file", label: "File", kind: "file" }, { name: "link", label: "Or a web link", kind: "link" }],
  },
  galleryImage: {
    label: "Gallery",
    path: "/gallery",
    slug: true,
    fields: [
      { ...title, label: "Folder name" },
      { name: "details", label: "Place and date", kind: "localized" },
      { name: "images", label: "Photos", kind: "images", required: true, max: 100 },
    ],
  },
  resource: {
    label: "Resources",
    path: "/resources",
    fields: [title, { name: "file", label: "File", kind: "file" }, { name: "link", label: "Or a web link", kind: "link" }],
  },
} satisfies Record<string, ContentType>;

export type TypeName = keyof typeof contentTypes;
export const isType = (name: string): name is TypeName => Object.hasOwn(contentTypes, name);
export const isId = (id: string) => /^[0-9a-f-]{36}$/i.test(id);
export const contentType = (name: TypeName): ContentType => contentTypes[name];

export const languages = { fr: "Français", en: "English", bn: "বাংলা" };

/** Accepted uploads and the extension each is stored under. */
export const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};
export const fileTypes: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

export const slugify = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

/** Puts the picked item first; the order stays when nothing is picked, or the pick is gone or hidden. */
export function pickFirst<T extends { id?: string }>(items: T[], id: string | undefined): T[] {
  const picked = id && items.find((x) => x.id === id);
  return picked ? [picked, ...items.filter((x) => x !== picked)] : items;
}

/** Checks a submitted form and turns it into a row, or says what is wrong. A draft may still miss anything, but what is there must be safe. */
export function parseContent(
  type: TypeName,
  form: FormData,
  mediaUrl: string,
  draft = false,
): { error: string } | { row: { type: TypeName; slug: string | null; date: string | null; data: Record<string, unknown> } } {
  // Browsers send textarea line breaks as CRLF; the pages split paragraphs on one empty line.
  const text = (name: string) =>
    String(form.get(name) ?? "").replace(/\r\n?/g, "\n").replace(/\n[ \t]*(\n[ \t]*)+/g, "\n\n").trim();
  const { fields, date: dateLabel, slug, single } = contentType(type);
  const data: Record<string, unknown> = {};

  for (const { name, label, kind, required, max = Infinity } of fields) {
    if (kind === "localized" || kind === "localizedLong") {
      const value = { fr: text(`${name}.fr`), en: text(`${name}.en`), bn: text(`${name}.bn`) };
      if (required && !draft && !value.fr && !value.en && !value.bn) return { error: `${label}: fill in at least one language.` };
      data[name] = value;
      continue;
    }
    if (kind === "images") {
      const urls = form.getAll(name).map(String);
      if (!urls.length && !draft) return { error: `${label}: add at least one.` };
      if (urls.length > max) return { error: `${label}: keep ${max} at most.` };
      if (!urls.every((u) => u.startsWith(mediaUrl) || defaultHero.includes(u))) return { error: `${label}: upload the photos again.` };
      data[name] = urls;
      continue;
    }
    const value = text(name);
    if (!value) {
      if (required && !draft) return { error: `${label} is missing.` };
      continue;
    }
    if (kind === "pick" && !isId(value)) return { error: `${label}: choose again.` };
    if (kind === "topic" && !newsTopics.some((t) => t === value)) return { error: "Choose a topic." };
    if (kind === "link" && !/^https?:\/\/\S+$/i.test(value)) return { error: `${label}: start with https://` };
    if ((kind === "image" || kind === "file") && !value.startsWith(mediaUrl)) return { error: `${label}: upload the file again.` };
    data[name] = value;
  }

  const date = (dateLabel && text("date")) || null;
  if (date ? !/^\d{4}-\d{2}-\d{2}$/.test(date) : dateLabel && !draft) return { error: `${dateLabel} is missing.` };

  const titles = data.title as Record<string, string> | undefined;
  return {
    row: {
      type,
      date,
      // A title only in Bengali leaves nothing to make an address from.
      slug: slug ? slugify(text("slug")) || slugify(titles?.fr || titles?.en || "") || crypto.randomUUID().slice(0, 8) : single ? type : null, // a fixed slug keeps it to one row
      data,
    },
  };
}
