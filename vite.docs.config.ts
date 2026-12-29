import path from 'node:path';
import mdx from '@mdx-js/rollup';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * The docs site: `pnpm start` serves it from the library's source, `pnpm build:docs` writes it to `dist`,
 * which Netlify publishes.
 */
export default defineConfig({
  root: path.resolve(import.meta.dirname, 'src/docs'),
  plugins: [
    // Before the React plugin, which is given the JSX it writes
    { enforce: 'pre', ...mdx() },
    react({ include: /\.(mdx|tsx?)$/ }),
  ],
  define: {
    // Read by the development bundle of honey-style up to 9.3.1, where a page has no `process`
    'process.env.VITEST_WORKER_ID': 'undefined',
  },
  build: {
    target: 'es2022',
    outDir: path.resolve(import.meta.dirname, 'dist'),
    // Outside the root, so it is not emptied unless told to
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        // The licence notices of what is bundled, which minifying drops
        comments: { legal: true },
      },
    },
    // One page's worth of script, most of it highlight.js with every language
    chunkSizeWarningLimit: 1500,
  },
  server: {
    port: 8093,
  },
});
