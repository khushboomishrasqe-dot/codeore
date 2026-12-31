import type { MetadataRoute } from 'next';
import { siteUrl, indexable } from '../lib/settings';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', ...(indexable ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) }, sitemap: siteUrl + '/sitemap.xml' };
}
