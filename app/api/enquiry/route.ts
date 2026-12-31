import { NextResponse } from 'next/server';
import { enquirySchema } from '../../../lib/enquiry';
import { leadEndpoint } from '../../../lib/settings';

const buckets = new Map<string, { count: number; until: number }>();
const windowMs = 10 * 60 * 1000;
const maximumBody = 16_384;

function acceptRequest(key: string) {
  const now = Date.now();
  const existing = buckets.get(key);
  if (existing && existing.until > now) return ++existing.count <= 5;
  if (buckets.size > 1_000) {
    for (const [address, bucket] of buckets) if (bucket.until <= now) buckets.delete(address);
    if (buckets.size > 1_000) return false;
  }
  buckets.set(key, { count: 1, until: now + windowMs });
  return true;
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const originHost = request.headers.get('host');
  try {
    if (!origin || new URL(origin).host !== originHost) {
      return NextResponse.json({ message: 'Open the enquiry form on this website and try again.' }, { status: 403 });
    }
  } catch { return NextResponse.json({ message: 'Invalid request origin.' }, { status: 403 }); }
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return NextResponse.json({ message: 'Expected an enquiry in JSON format.' }, { status: 415 });
  }

  let body: unknown;
  const reader = request.body?.getReader();
  if (!reader) return NextResponse.json({ message: 'The enquiry was empty.' }, { status: 400 });
  try {
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let length = 0;
    let text = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maximumBody) {
        await reader.cancel();
        return NextResponse.json({ message: 'The enquiry is too large.' }, { status: 413 });
      }
      text += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(text + decoder.decode());
  } catch { return NextResponse.json({ message: 'The enquiry could not be read.' }, { status: 400 }); }
  finally { reader.releaseLock(); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: 'Check your contact information and required fields, then try again.' }, { status: 422 });
  const { companyWebsite, ...enquiry } = parsed.data;
  if (companyWebsite) return NextResponse.json({ message: 'This enquiry could not be accepted.' }, { status: 422 });
  if (!leadEndpoint) return NextResponse.json({ message: 'Online delivery isn’t configured. Download your enquiry to keep a copy.' }, { status: 503 });
  const header = process.env.TRUSTED_CLIENT_IP_HEADER;
  const address = header && /^[a-z0-9-]+$/i.test(header) ? request.headers.get(header)?.slice(0, 128) : undefined;
  if (!acceptRequest(address || 'shared')) {
    return NextResponse.json({ message: 'Too many recent attempts. Wait a few minutes or download your enquiry.' }, { status: 429, headers: { 'Retry-After': '600' } });
  }
  try {
    const token = process.env.LEAD_WEBHOOK_TOKEN;
    const response = await fetch(leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      body: JSON.stringify(enquiry),
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return NextResponse.json({ message: 'Your enquiry was accepted. Thank you for getting in touch.' });
  } catch {}
  return NextResponse.json({ message: 'Delivery couldn’t be confirmed. You can download your enquiry or try again.' }, { status: 502 });
}
