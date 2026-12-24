import { defineType, defineField } from "sanity";
import { newsTopics } from "@/lib/topics";
import en from "@/messages/en.json";

export default defineType({
  name: "news",
  title: "Actualités / News",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titre", type: "localeString", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title.fr" },
      validation: (rule) => rule.required(),
    }),
    // A day, not a time: the article appears on the site from that day on.
    defineField({ name: "publishedAt", title: "Date de publication", type: "date", initialValue: () => new Date().toISOString().slice(0, 10), validation: (rule) => rule.required() }),
    defineField({
      name: "topic",
      title: "Sujet / Topic",
      type: "string",
      options: { list: newsTopics.map((value) => ({ value, title: en.news.topics[value] })), layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "coverImage", title: "Image", type: "image", options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Résumé", type: "localeText" }),
    defineField({ name: "body", title: "Contenu", type: "localeBlock" }),
  ],
  preview: { select: { title: "title.en", fr: "title.fr", bn: "title.bn", subtitle: "publishedAt", media: "coverImage" }, prepare: ({ title, fr, bn, ...rest }) => ({ title: title || fr || bn, ...rest }) },
  orderings: [{ title: "Date", name: "date", by: [{ field: "publishedAt", direction: "desc" }] }],
});
