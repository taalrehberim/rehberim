'use strict';
// No Cache Storage, no API interception, no stored student data.
// All portal content remains online, with a simple offline navigation notice.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
const offline='<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>TAAL REHBERİM • Bağlantı gerekiyor</title><style>body{font:16px/1.6 system-ui,sans-serif;background:#14254b;color:white;padding:24px;display:grid;place-items:center;min-height:80vh}main{max-width:520px}a{display:inline-block;background:#e8c77f;color:#14254b;padding:12px 18px;border-radius:12px;font-weight:bold;text-decoration:none}</style><main><h1>İnternet bağlantısı gerekiyor</h1><p>REHBERİM güncel bilgileri ve anketleri güvenle sunmak için internet bağlantısıyla çalışır. Bağlantını kontrol ettikten sonra tekrar dene.</p><a href="/rehberim/">Ana sayfayı aç</a></main></html>';
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==self.location.origin||!u.pathname.startsWith('/rehberim/'))return;
 event.respondWith(fetch(r).catch(()=>new Response(offline,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
