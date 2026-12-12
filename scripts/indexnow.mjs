// Avisa a Bing (y al resto de buscadores con IndexNow: Yandex, Seznam, Naver...) de todas las
// páginas del sitemap. Lo ejecuta GitHub Actions después de cada despliegue a producción.
// Uso manual: node scripts/indexnow.mjs [https://www.xtechconsultant.com]

const SITE = (process.argv[2] || process.env.SITE_URL || 'https://www.xtechconsultant.com').replace(/\/$/, '');
const KEY = '67774f5989ad8ecc4ebe7963cdf18c45'; // también está en public/67774f5989ad8ecc4ebe7963cdf18c45.txt

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urlList.length) {
  console.error('No hay URLs en el sitemap');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} · ${urlList.length} URLs`);
// 200 y 202 son correctos (202 = recibido, pendiente de validar la clave).
if (![200, 202].includes(res.status)) process.exit(1);
