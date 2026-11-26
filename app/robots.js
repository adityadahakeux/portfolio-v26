import { SITE } from '@/lib/seo';
// Everyone may read the site, including the AI assistants that answer
// "who is a good product designer for fintech?".
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
