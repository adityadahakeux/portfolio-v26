import { WORK } from '@/content/work';
import { SITE } from '@/lib/seo';
export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...WORK.filter((w) => w.chapters.length || w.slug === 'moneyware-one' || w.slug === 'las').map((w) => ({
      url: `${SITE}/work/${w.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.8,
    })),
  ];
}
