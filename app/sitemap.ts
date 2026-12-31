import type { MetadataRoute } from 'next';
import { projects, services } from '../lib/content';
import { siteUrl } from '../lib/settings';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/services', '/work', '/about', '/founder', '/contact', '/demo', '/planner', '/privacy', '/terms',
    ...services.map(item => '/services/' + item.slug), ...projects.map(item => '/work/' + item.slug)];
  return routes.map(route => ({ url: siteUrl + route }));
}
