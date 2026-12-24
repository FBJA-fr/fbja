import { createClient } from "next-sanity";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2025-01-01";

export const client = createClient({
  projectId: projectId || "unset", // createClient throws on an empty id; content.ts makes no requests without one
  dataset,
  apiVersion,
  useCdn: true,
});
