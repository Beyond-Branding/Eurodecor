import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { category } from "./sanity/category.type";
import { product } from "./sanity/product.type";

export default defineConfig({
  name: "euro-decor",
  title: "Euro Decor",
  projectId: "fnxn2v45",
  dataset: "production",
  plugins: [structureTool()],
  schema: {
    types: [category, product],
  },
});
