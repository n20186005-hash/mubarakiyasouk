import type { APIRoute } from 'astro';
import { GUIDE_PAGES, getGuideHref } from '../data/guidePages';

const paths = [
  '/', '/en/', '/privacy/', '/en/privacy/', '/terms/', '/en/terms/',
  '/cookies/', '/en/cookies/',
  ...GUIDE_PAGES.flatMap(({ slug }) => [getGuideHref(slug, 'ar'), getGuideHref(slug, 'en')])
];

export const GET: APIRoute = ({ site, url }) => {
  const entries = paths.map((path) => new URL(path, site ?? url).href)
    .sort().map((location) => `<url><loc>${location.replaceAll('&', '&amp;')}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
