import { defineType, defineField } from "sanity";

export default defineType({
  name: "galleryImage",
  title: "Galerie / Gallery",
  type: "document",
  fields: [
    defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: "caption", title: "Légende", type: "localeString" }),
  ],
  preview: { select: { title: "caption.en", fr: "caption.fr", bn: "caption.bn", media: "image" }, prepare: ({ title, fr, bn, media }) => ({ title: title || fr || bn, media }) },
});
