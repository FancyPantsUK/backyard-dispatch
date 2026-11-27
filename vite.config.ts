import { reactRouter } from "@react-router/dev/vite";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import glsl from "vite-plugin-glsl";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig, type Plugin } from "vite";

/** MDX compiler for `*.mdx` imports. Imports with a query (`*.mdx?raw`, used for the archive search index) are left to Vite. */
function mdxWithoutQueries(): Plugin {
  const base = mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter], providerImportSource: "@mdx-js/react" }) as Plugin;
  const transform = base.transform as (this: unknown, code: string, id: string) => Promise<{ code: string; map?: unknown } | null | undefined>;
  return { ...base, enforce: "pre", transform(code, id) { return id.includes("?") ? null : (transform.call(this, code, id) as never); } };
}

export default defineConfig({
  plugins: [
    mdxWithoutQueries(),
    glsl({ include: ["**/*.glsl", "**/*.vert", "**/*.frag"] }),
    reactRouter(),
    tsconfigPaths(),
  ],
  build: {
    chunkSizeWarningLimit: 1200,
  },
  server: { host: "127.0.0.1", port: 5190, strictPort: true },
});
