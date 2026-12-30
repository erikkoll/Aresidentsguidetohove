import type { APIRoute } from 'astro';
import { CHAPTERS, UTILITY_LINKS } from '../data/navigation';
import { QUESTIONS } from '../data/questions';
import { WORKS_PROJECTS } from '../data/works';
import { SITE_URL } from '../config/site';

export const GET: APIRoute = () => {
  const origin = SITE_URL.replace(/\/$/, '');
  const urls = [
    { loc: `${origin}/`, priority: '1.0', changefreq: 'daily' },
    ...CHAPTERS.map((c) => ({
      loc: `${origin}${c.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...QUESTIONS.map((q) => ({
      loc: `${origin}${q.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...WORKS_PROJECTS.map((w) => ({
      loc: `${origin}/works/${w.slug}/`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
    ...UTILITY_LINKS.map((u) => ({
      loc: `${origin}${u.slug}`,
      priority: '0.5',
      changefreq: 'monthly',
    })),
    { loc: `${origin}/closures/february-2027/`, priority: '0.8', changefreq: 'weekly' },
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
