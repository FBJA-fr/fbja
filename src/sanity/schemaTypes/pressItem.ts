import { defineType, defineField } from "sanity";

export default defineType({
  name: "pressItem",
  title: "Espace presse / Press Room",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titre", type: "localeString", validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Date", type: "date", initialValue: () => new Date().toISOString().slice(0, 10), validation: (rule) => rule.required() }),
    defineField({ name: "file", title: "Fichier (communiqué / dossier de presse)", type: "file" }),
    defineField({ name: "externalLink", title: "Lien externe (optionnel)", type: "url" }),
  ],
  preview: { select: { title: "title.en", fr: "title.fr", bn: "title.bn", subtitle: "publishedAt" }, prepare: ({ title, fr, bn, ...rest }) => ({ title: title || fr || bn, ...rest }) },
});
