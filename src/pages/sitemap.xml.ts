import type { APIRoute } from 'astro';

export const prerender = true;

const SITE_URL = 'https://ogrody-relaks.pl';

const PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/uslugi/', changefreq: 'weekly', priority: '0.9' },
  { path: '/realizacje/', changefreq: 'weekly', priority: '0.9' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = PAGES.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
