import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

export default defineConfig({
  name: "euro-decor",
  title: "Euro Decor",
  projectId: "fnxn2v45",
  dataset: "production",
  plugins: [structureTool()],
  schema: {
    types: [],
  },
});
