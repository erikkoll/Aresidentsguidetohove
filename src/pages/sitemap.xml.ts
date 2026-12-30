import type { APIRoute } from 'astro';
import { CHAPTERS } from '../data/navigation';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || 'https://residentsguidetohove.uk/').replace(/\/$/, '');
  const urls = [
    { loc: `${origin}/`, priority: '1.0', changefreq: 'monthly' },
    ...CHAPTERS.map((c) => ({
      loc: `${origin}${c.slug}`,
      priority: c.isLive ? '0.9' : '0.8',
      changefreq: c.isLive ? 'weekly' : 'monthly',
    })),
  ];

  const lastmod = new Date().toISOString().split('T')[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
