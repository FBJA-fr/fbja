import { defineType, defineField } from "sanity";

export default defineType({
  name: "statement",
  title: "Communiqués / Statements",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titre", type: "localeString", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title.fr" }, validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Date", type: "date", initialValue: () => new Date().toISOString().slice(0, 10), validation: (rule) => rule.required() }),
    defineField({ name: "body", title: "Contenu", type: "localeBlock" }),
    defineField({ name: "scan", title: "Lettre signée, en image (optionnel)", type: "image" }),
    defineField({ name: "pdf", title: "Document PDF (optionnel)", type: "file" }),
  ],
  preview: { select: { title: "title.en", fr: "title.fr", bn: "title.bn", subtitle: "publishedAt", media: "scan" }, prepare: ({ title, fr, bn, ...rest }) => ({ title: title || fr || bn, ...rest }) },
});
