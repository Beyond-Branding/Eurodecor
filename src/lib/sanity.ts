import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  projectId: "fnxn2v45",
  dataset: "production",
  apiVersion: "2026-11-29",
  useCdn: true,
});
