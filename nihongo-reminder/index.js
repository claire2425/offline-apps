// 雪日語每日提醒：保存推播訂閱，每小時檢查一次，在對方當地的設定時間送出一則今日單字。
const APP = 'https://claire2425.github.io/offline-apps/nihongo/';
const ORIGIN = 'https://claire2425.github.io';
const HOSTS = /(^|\.)(push\.apple\.com|googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const MAX = 40; // 免費方案一次最多 50 個對外請求
const enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const hkdf = async (salt, ikm, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));

// RFC 8291：用訂閱者的公鑰加密內容，只有那支手機解得開
export async function seal(text, sub, kp, salt) {
  const ua = un(sub.p), auth = un(sub.a), EC = { name: 'ECDH', namedCurve: 'P-256' };
  kp ||= await crypto.subtle.generateKey(EC, true, ['deriveBits']);
  salt ||= crypto.getRandomValues(new Uint8Array(16));
  const as = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
  const pub = await crypto.subtle.importKey('raw', ua, EC, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: pub }, kp.privateKey, 256));
  const ikm = await hkdf(auth, ecdh, cat(enc.encode('WebPush: info\0'), ua, as), 32);
  const key = await crypto.subtle.importKey('raw', await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, cat(enc.encode(text), Uint8Array.of(2))));
  return cat(salt, Uint8Array.of(0, 0, 16, 0, as.length), as, body);
}
// RFC 8292：證明這則推播是由這個服務送出的
// 金鑰在第一次打開服務網址（或第一次排程）時自動產生，私鑰只留在這個帳號的 KV 裡
async function keys(env, make) {
  let j = await env.SUBS.get('vapid', 'json');
  if (!j && make) {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const { kty, crv, x, y, d } = await crypto.subtle.exportKey('jwk', k.privateKey);
    await env.SUBS.put('vapid', JSON.stringify(j = { kty, crv, x, y, d }));
  }
  return j;
}
const pubkey = j => b64(cat(Uint8Array.of(4), un(j.x), un(j.y)));
async function vapid(endpoint, env) {
  const jwk = await keys(env), key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const j = o => b64(enc.encode(JSON.stringify(o)));
  const t = j({ typ: 'JWT', alg: 'ES256' }) + '.' + j({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: APP });
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(t));
  return `vapid t=${t}.${b64(sig)}, k=${pubkey(jwk)}`;
}
const local = (tz, d = new Date()) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit' }).formatToParts(d).map(x => [x.type, x.value])); return { h: +p.hour, day: Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 864e5) }; };

async function note(lv, day) {
  try {
    const r = await fetch(`${APP}push/${lv}.json`, { cf: { cacheTtl: 3600 } });
    const L = await r.json(), [w, k, m, ex, ez] = L[day % L.length];
    return { title: `今日單字：${w}${k ? `（${k}）` : ''}`, body: `${m}\n${ex}\n${ez}` };
  } catch (e) { return { title: '今天也坐一站吧', body: '點開打卡，學幾個新單字。' }; }
}
async function send(s, n, env) {
  // web_push: 8030 是 iOS 18.4 之後的格式，舊版由 sw.js 顯示同一份內容
  const msg = JSON.stringify({ web_push: 8030, notification: { ...n, lang: 'zh-TW', navigate: APP, tag: 'daily' } });
  const r = await fetch(s.e, { method: 'POST', body: await seal(msg, s), headers: { Authorization: await vapid(s.e, env), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '21600', Urgency: 'normal' } });
  if (!r.ok) console.log('push', r.status, new URL(s.e).host, (await r.text()).slice(0, 200));
  return r.status;
}
function clean(b) {
  const u = new URL(b.e);
  if (u.protocol !== 'https:' || u.port || !HOSTS.test(u.hostname) || b.e.length > 1000) throw 0;
  const p = un(b.p); if (p.length !== 65 || p[0] !== 4 || un(b.a).length !== 16) throw 0;
  if (!Number.isInteger(b.h) || b.h < 0 || b.h > 23 || !/^N[1-5]$/.test(b.lv) || typeof b.tz !== 'string' || b.tz.length > 60) throw 0;
  local(b.tz);
  return { e: b.e, p: b.p, a: b.a, h: b.h, tz: b.tz, lv: b.lv };
}
const id = async e => 's:' + b64(await crypto.subtle.digest('SHA-256', enc.encode(e)));

export default {
  async fetch(q, env) {
    const H = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
    const out = (o, status = 200) => Response.json(o, { status, headers: H });
    const path = new URL(q.url).pathname;
    if (q.method === 'GET') {
      if (path === '/') { await keys(env, true); return new Response('雪日語每日提醒：運作中', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
      if (path === '/key') { const j = await keys(env); return j ? out({ key: pubkey(j) }) : out({ error: 'not ready' }, 503); }
      return out({ error: 'not found' }, 404);
    }
    if (q.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    if (q.method !== 'POST' || q.headers.get('Origin') !== ORIGIN) return out({ error: 'not allowed' }, 403);
    let b; try { const t = await q.text(); if (t.length > 3000) throw 0; b = JSON.parse(t); } catch (e) { return out({ error: 'bad request' }, 400); }
    if (path === '/off') { if (typeof b.e !== 'string') return out({ error: 'bad request' }, 400); await env.SUBS.delete(await id(b.e)); return out({ ok: true }); }
    let s; try { s = clean(b); } catch (e) { return out({ error: 'bad request' }, 400); }
    if (path === '/on') {
      const k = await id(s.e);
      if (!await env.SUBS.get(k) && (await env.SUBS.list({ prefix: 's:', limit: MAX })).keys.length >= MAX) return out({ error: 'full' }, 409);
      await env.SUBS.put(k, JSON.stringify(s));
      return out({ ok: true });
    }
    if (path === '/test') { const c = await send(s, await note(s.lv, local(s.tz).day), env); return out({ ok: c < 300, status: c }, c < 300 ? 200 : 502); }
    return out({ error: 'not found' }, 404);
  },
  async scheduled(ev, env) {
    await keys(env, true);
    const now = new Date(ev.scheduledTime), L = await env.SUBS.list({ prefix: 's:', limit: MAX });
    const r = await Promise.allSettled(L.keys.map(async ({ name }) => {
      const s = JSON.parse(await env.SUBS.get(name)), t = local(s.tz, now);
      if (t.h !== s.h) return;
      const c = await send(s, await note(s.lv, t.day), env);
      if (c === 404 || c === 410) await env.SUBS.delete(name); // 已移除 App 或關掉通知
      return c;
    }));
    console.log('sent', r.map(x => x.status === 'fulfilled' ? x.value : String(x.reason)).filter(Boolean).join(' ') || 'none');
  }
};
