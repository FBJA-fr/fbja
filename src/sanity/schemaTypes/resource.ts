import { defineType, defineField } from "sanity";

export default defineType({
  name: "resource",
  title: "Ressources / Resources",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titre", type: "localeString", validation: (rule) => rule.required() }),
    defineField({ name: "file", title: "Fichier (optionnel)", type: "file" }),
    defineField({ name: "externalLink", title: "Lien externe (optionnel)", type: "url" }),
  ],
  preview: { select: { title: "title.en", fr: "title.fr", bn: "title.bn" }, prepare: ({ title, fr, bn }) => ({ title: title || fr || bn }) },
});
