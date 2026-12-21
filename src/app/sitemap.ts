import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { POSTS } from '@/lib/content';
const PAGES = ['', '/product', '/analyst', '/grid', '/integrations', '/platform', '/pricing', '/investing', '/investment-banking', '/legal', '/corporate-finance-strategy', '/customers', '/security', '/about', '/careers', '/blog', '/resources', '/contact', '/partnerships', '/privacy', '/terms-of-service', '/dpa', '/fair-use'];
export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES.map((p) => ({ url: SITE_URL + p })), ...POSTS.map((p) => ({ url: `${SITE_URL}/${p.kind === 'blog' ? 'blog' : 'resources'}/${p.slug}` }))];
}
