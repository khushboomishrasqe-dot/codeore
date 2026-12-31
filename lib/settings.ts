import 'server-only';

function safeUrl(value: string | undefined, host?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && (!host || url.hostname === host || url.hostname.endsWith('.' + host)) ? url.href : undefined;
  } catch { return undefined; }
}

export const siteUrl = new URL(process.env.SITE_URL || 'http://localhost:3000').origin;
export const indexable = process.env.SITE_INDEXABLE === 'true' && siteUrl.startsWith('https:');
const whatsapp = process.env.PUBLIC_WHATSAPP_NUMBER;
export const channels = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.PUBLIC_CONTACT_EMAIL || '') ? process.env.PUBLIC_CONTACT_EMAIL : undefined,
  whatsapp: whatsapp && /^\d{8,15}$/.test(whatsapp) ? 'https://wa.me/' + whatsapp : undefined,
  instagram: safeUrl(process.env.PUBLIC_INSTAGRAM_URL, 'instagram.com'),
  linkedin: safeUrl(process.env.PUBLIC_LINKEDIN_URL, 'linkedin.com'),
};
export const leadEndpoint = safeUrl(process.env.LEAD_WEBHOOK_URL);
