import { defineConfig, type Plugin } from 'vite';

/**
 * When the site is built on a host that exposes its public URL
 * (Netlify sets `URL`, or pass `SITE_URL`), inject the absolute
 * canonical + social-card metadata. Local builds stay tag-free until
 * a domain exists, so nothing points at a placeholder domain.
 */
function siteMeta(): Plugin {
  const raw = process.env.SITE_URL ?? process.env.URL ?? '';
  const siteUrl = raw.replace(/\/+$/, '');

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const tags = `
    <link rel="canonical" href="${siteUrl}/" />
    <meta property="og:url" content="${siteUrl}/" />
    <meta property="og:image" content="${siteUrl}/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${siteUrl}/og.png" />`;
      return html.replace('</head>', `${tags}\n  </head>`);
    },
  };
}

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    cssMinify: true,
  },
  plugins: [siteMeta()],
});
