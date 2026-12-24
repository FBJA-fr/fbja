import { localeString, localeText, localeBlock } from "./objects/localeString";
import news from "./news";
import statement from "./statement";
import event from "./event";
import pressItem from "./pressItem";
import galleryImage from "./galleryImage";
import resource from "./resource";

// Members and partners are not listed: the site keeps them in code (lib/committee.ts, lib/sampleData.ts), so editing them here would do nothing.
export const schemaTypes = [
  localeString,
  localeText,
  localeBlock,
  news,
  statement,
  event,
  pressItem,
  galleryImage,
  resource,
];
