import { defineType, defineField } from "sanity";

export default defineType({
  name: "event",
  title: "Événements / Events",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titre", type: "localeString", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title.fr" }, validation: (rule) => rule.required() }),
    defineField({ name: "startDate", title: "Date", type: "date", validation: (rule) => rule.required() }),
    defineField({ name: "location", title: "Lieu", type: "string" }),
  ],
  preview: { select: { title: "title.en", fr: "title.fr", bn: "title.bn", subtitle: "startDate" }, prepare: ({ title, fr, bn, ...rest }) => ({ title: title || fr || bn, ...rest }) },
});
