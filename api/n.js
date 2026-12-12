export const config = { runtime: 'edge' };
export default async function handler(req) {
  const u = new URL(req.url);
  const m = (u.searchParams.get('m') || 'visit').slice(0, 400);
  const tags = (u.searchParams.get('tags') || 'heart').slice(0, 60);
  const h = (k) => { try { return decodeURIComponent(req.headers.get(k) || ''); } catch (e) { return req.headers.get(k) || ''; } };
  const loc = [h('x-vercel-ip-city'), h('x-vercel-ip-country-region'), h('x-vercel-ip-country')].filter(Boolean).join(', ');
  const body = m + (loc ? ' · ' + loc : '');
  try {
    await fetch('https://ntfy.sh/jammijim-e9a0ee4ca2ca', { method: 'POST', body, headers: { Title: 'jammijim', Tags: tags } });
  } catch (e) {}
  return new Response('ok', { headers: { 'cache-control': 'no-store' } });
}
