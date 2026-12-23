import { defineConfig } from 'astro/config';

// Static site. URLs match the Webflow site exactly: /pricing, /post/<slug>,
// with no trailing slash (vercel.json serves /pricing from pricing.html).
export default defineConfig({
  site: 'https://chargeweb3.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Keep the imported markup byte-for-byte; inline scripts depend on it.
  compressHTML: false,
  devToolbar: { enabled: false },
});
