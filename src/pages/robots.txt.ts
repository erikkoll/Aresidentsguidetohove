import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';

// /report/ and /broadband/ stay disallowed until the editor confirms going live
// and moves off Vercel's free non-commercial plan.
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\nDisallow: /report/\nDisallow: /broadband/\n\nSitemap: ${SITE_URL.replace(/\/$/, '')}/sitemap.xml\n`,
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    }
  );
