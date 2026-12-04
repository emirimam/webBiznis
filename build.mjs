import { readFile, writeFile, mkdir, readdir, cp, rm } from "node:fs/promises";
import path from "node:path";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DIST = path.join(ROOT, "dist");
const cfg = JSON.parse(await readFile(path.join(ROOT, "config.json"), "utf8"));

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const digits = (p = "") => p.replace(/\D/g, "");
const year = new Date().getFullYear();

// Free-to-use interior photos (Pexels license) used as placeholders in demos.
const px = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const LIVING = [6588599, 6436746, 6527029, 6312353, 6934189, 7147293, 7195537];
const BED = [6636262, 5998039, 5998132, 7060822, 6636298, 4857765, 3933240];
const KITCHEN = [7535076, 7031214, 6447390, 7147288];
const ALT = ["Dnevni boravak", "Spavaća soba", "Kuhinja", "Detalj enterijera", "Spavaća soba"];

// Tuzla photo, Wikimedia Commons, CC BY-SA 3.0
const LAKE = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Panonsko_jezero.JPG?width=1400",
  credit: 'Panonsko jezero, foto: Edinwiki, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, Wikimedia Commons'
};

const LANDMARKS = [
  { key: "lakes", lat: 44.53952, lon: 18.68057 },
  { key: "square", lat: 44.5386, lon: 18.6762 },
  { key: "airport", lat: 44.4587, lon: 18.7248 }
];
// Region-specific nearby points. "tuzla" is the default; mountain regions have no stock photo.
const REGIONS = {
  tuzla: { landmarks: LANDMARKS, figure: true },
  jahorina: { figure: false, landmarks: [
    { key: "jahCentre", lat: 43.7370, lon: 18.5650 },
    { key: "poljice", lat: 43.7267, lon: 18.5725 }
  ] },
  bjelasnica: { figure: false, landmarks: [
    { key: "babinDo", lat: 43.7189, lon: 18.2840 }
  ] },
  vlasic: { figure: false, landmarks: [
    { key: "babanovac", lat: 44.3080, lon: 17.5800 },
    { key: "travnik", lat: 44.2264, lon: 17.6655 }
  ] },
  kupres: { figure: false, landmarks: [
    { key: "kupresCentre", lat: 43.9906, lon: 17.2800 },
    { key: "cajusa", lat: 43.9750, lon: 17.2890 }
  ] }
};
function km(a, b) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const HEAD = (title, desc, extra = "", index = false) => `<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${index ? "index, follow, max-image-preview:large" : "noindex, nofollow"}">
<meta name="theme-color" content="#12343b">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">
<link rel="stylesheet" href="/assets/style.css">
${extra}`;

function photosFor(site, idx) {
  if (site.photos?.length) return site.photos.map((p) => ({ thumb: p, full: p }));
  const i = site.photoSet ?? idx;
  const ids = [LIVING[i % LIVING.length], BED[i % BED.length], KITCHEN[i % KITCHEN.length], LIVING[(i + 3) % LIVING.length], BED[(i + 4) % BED.length]];
  return ids.map((id, n) => ({ thumb: px(id, n === 0 ? 1400 : 700), full: px(id, 1800), hero: px(id, 2200) }));
}


// SEO for live client sites: canonical, hreflang, Open Graph and schema.org.
function siteUrl(site) {
  return site.domain ? `https://${site.domain}/` : `${cfg.baseUrl}/${site.slug}`;
}
function seoHead(site, photos) {
  const url = siteUrl(site);
  const img = photos[0]?.hero || photos[0]?.full || "";
  const abs = (u) => (/^https?:/.test(u) ? u : `${site.domain ? `https://${site.domain}` : cfg.baseUrl}${u}`);
  const ld = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: site.name,
    ...(site.alternateNames?.length ? { alternateName: site.alternateNames } : {}),
    url,
    description: site.text.bs.tagline,
    image: photos.slice(0, 5).map((p) => abs(p.full)),
    ...(site.phone ? { telephone: "+" + digits(site.phone) } : {}),
    address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "BA" },
    geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lon },
    amenityFeature: (site.amenities || []).map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
    ...(site.links?.length ? { sameAs: site.links } : {})
  };
  return `<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="bs" href="${url}?lang=bs"><link rel="alternate" hreflang="en" href="${url}?lang=en"><link rel="alternate" hreflang="de" href="${url}?lang=de"><link rel="alternate" hreflang="x-default" href="${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(site.name)}"><meta property="og:description" content="${esc(site.text.bs.tagline)}"><meta property="og:url" content="${url}">${img ? `<meta property="og:image" content="${esc(abs(img))}">` : ""}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;
}

function sitePage(site, idx) {
  const tx = site.text.bs;
  const pd = digits(site.phone);
  const photos = photosFor(site, idx);
  const isPlaceholder = !site.photos?.length;
  const { lat, lon } = site;
  const bbox = [lon - 0.008, lat - 0.004, lon + 0.008, lat + 0.004].map((n) => n.toFixed(5)).join(",");
  const region = REGIONS[site.region] || REGIONS.tuzla;
  const near = site.approx ? [] : region.landmarks.map((l) => ({ key: l.key, km: Math.max(0.01, Math.round(km(site, l) * 1000) / 1000) })).sort((a, b) => a.km - b.km);
  const data = { slug: site.slug, name: site.name, phoneDigits: pd, text: site.text, highlights: site.highlights, amenities: site.amenities, near };
  const accent = /^#[0-9a-fA-F]{6}$/.test(site.accent || "") ? site.accent : "#2e7d86";
  const initials = site.name.replace(/^(apartmani|apartman|apartments|studio|pansion)\s+/i, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const notice = site.demo
    ? `<div class="notice"><div class="wrap"><span id="notice-text">Ovo je demo stranica pripremljena za ${esc(site.name)}.</span><a href="/" data-i18n="how">Kako ovo funkcioniše</a></div></div>`
    : site.showcase ? `<div class="notice"><div class="wrap"><span>Primjer stranice koju izrađuje ${esc(cfg.brand)}. Apartman je izmišljen.</span><a href="/">Naručite svoju</a></div></div>` : "";

  const live = !site.demo && !site.showcase;
  const title = live ? `${site.name}, apartman ${site.city} | direktna rezervacija` : `${site.name} · ${site.city}`;
  return `${HEAD(title, tx.tagline + " " + tx.description.slice(0, 90), `<link rel="preload" as="image" href="${photos[0].hero || photos[0].full}">${live ? seoHead(site, photos) : ""}`, live)}
<style>:root{--accent:${accent}}</style>
</head>
<body>
${notice}
<header class="hero">
  <img src="${photos[0].hero || photos[0].full}" alt="${esc(site.name)}">
  <div class="hero-top"><div class="wrap">
    <a class="mark" href="#">${esc(site.name)}</a>
    <div class="langs" role="group" aria-label="Jezik">
      <button type="button" data-lang="bs" aria-pressed="true">BS</button><button type="button" data-lang="en" aria-pressed="false">EN</button><button type="button" data-lang="de" aria-pressed="false">DE</button>
    </div>
  </div></div>
  <div class="wrap hero-copy">
    <h1>${esc(site.name)}</h1>
    <p class="place"><i class="ti ti-map-pin" aria-hidden="true"></i>${esc(site.address)}</p>
    <p class="tagline" data-c="tagline">${esc(tx.tagline)}</p>
  </div>
</header>

<div class="wrap bookbar">
  <form id="book" novalidate>
    <div class="f"><label for="f-a" data-i18n="arrival">Dolazak</label><input type="date" id="f-a"></div>
    <div class="f"><label for="f-b" data-i18n="departure">Odlazak</label><input type="date" id="f-b"></div>
    <div class="f f-g"><label for="f-g" data-i18n="guests">Gosti</label><select id="f-g">${Array.from({ length: site.maxGuests || 4 }, (_, i) => `<option${i === 1 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></div>
    <button class="btn btn-wa" type="submit"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i><span data-i18n="send">Pošalji upit</span></button>
  </form>
  <div class="bookbar-foot">
    <span class="direct"><b>0 %</b><span data-i18n="direct">Direktna rezervacija, bez provizije platforme</span></span>
    <span><span id="nights"></span> <span class="err" id="err" role="alert"></span></span>
    <span data-i18n="reply">Odgovor na WhatsApp, plaćanje pri dolasku</span>
  </div>
</div>

<main class="wrap">
  <section class="block intro">
    <div>
      <h2 data-i18n="about">O smještaju</h2>
      <p class="lead" data-c="tagline">${esc(tx.tagline)}</p>
      <p class="desc" data-c="description">${esc(tx.description)}</p>
    </div>
    <ul class="facts" id="facts"></ul>
  </section>

  <section class="block">
    <h2 data-i18n="photos">Fotografije</h2>
    <div class="gallery">${photos.slice(0, 5).map((p, i) => `<button type="button" data-full="${p.full}" aria-label="${ALT[i]}"><img src="${p.thumb}" alt="${ALT[i]}" loading="${i ? "lazy" : "eager"}"><span class="tag">${ALT[i]}</span></button>`).join("")}</div>
    ${isPlaceholder ? `<p class="ill"><i class="ti ti-photo" aria-hidden="true"></i><span data-i18n="illus">Fotografije su ilustracija. Ovdje idu fotografije vašeg apartmana.</span></p>` : ""}
  </section>

  <section class="block">
    <h2 data-i18n="amenities">Sadržaji</h2>
    <div class="amen" id="amenities"></div>
  </section>

  <section class="block" id="dostupnost">
    <div class="cal-head">
      <h2 data-i18n="availability">Slobodni termini</h2>
      <div class="cal-nav"><button type="button" id="cal-prev" aria-label="Prethodni mjesec"><i class="ti ti-chevron-left" aria-hidden="true"></i></button><button type="button" id="cal-next" aria-label="Sljedeći mjesec"><i class="ti ti-chevron-right" aria-hidden="true"></i></button></div>
    </div>
    <div class="cal-wrap" id="cal-wrap"></div>
    <p class="cal-note" id="cal-note"></p>
  </section>

  <section class="block">
    <h2 data-i18n="near">Šta je u blizini</h2>
    <div class="near${region.figure ? "" : " near-solo"}">
      ${region.figure ? `<figure><img src="${LAKE.src}" alt="Panonska slana jezera u Tuzli" loading="lazy"><figcaption>${LAKE.credit}</figcaption></figure>` : ""}
      <div>
        <p data-c="location">${esc(tx.location)}</p>
        <ul class="dist" id="dist"></ul>
      </div>
    </div>
    <iframe class="map" title="Karta" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${site.approx ? "" : `&marker=${lat},${lon}`}"></iframe>
  </section>

  <section class="block">
    <div class="host">
      <div class="avatar" aria-hidden="true">${esc(initials || "A")}</div>
      <div><h3 data-i18n="host">Vaš domaćin</h3><p data-i18n="hostSub">Javite se direktno, bez posrednika.</p></div>
      <div class="host-actions">
        ${pd ? `<a class="btn btn-line" href="tel:+${pd}"><i class="ti ti-phone" aria-hidden="true"></i><span data-i18n="call">Pozovi</span></a>
        <a class="btn btn-line" href="viber://chat?number=%2B${pd}"><i class="ti ti-brand-viber" aria-hidden="true"></i><span data-i18n="viber">Viber</span></a>
        <a class="btn btn-wa" href="https://wa.me/${pd}"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i><span data-i18n="whatsapp">WhatsApp</span></a>` : `<a class="btn btn-wa" href="/">Naručite ovakvu stranicu</a>`}
      </div>
    </div>
  </section>
</main>

<footer class="site-foot"><div class="wrap"><span>© ${year} ${esc(site.name)}, ${esc(site.city)}</span><span data-i18n="footer">Projekat Udruženja mladih StartITi</span></div></footer>
<div class="sticky-cta"><a class="btn btn-wa" href="#book"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i><span data-i18n="send">Pošalji upit</span></a></div>
<dialog class="lb" id="lb"><img src="" alt=""><button type="button" aria-label="Zatvori"><i class="ti ti-x" aria-hidden="true"></i></button></dialog>
<script>window.SITE=${JSON.stringify(data).replace(/</g, "\\u003c")};</script>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

function offerPage() {
  const p = cfg.pricing;
  const wa = digits(cfg.contactPhone);
  const contactBtn = wa
    ? `<a class="btn btn-wa" href="https://wa.me/${wa}?text=${encodeURIComponent("Pozdrav, zanima me web stranica za apartman.")}"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i>Pišite nam na WhatsApp</a>`
    : `<a class="btn btn-ink" href="mailto:${esc(cfg.contactEmail)}?subject=${encodeURIComponent("Web stranica za apartman")}"><i class="ti ti-mail" aria-hidden="true"></i>Pišite nam</a>`;
  const check = (s) => `<li><i class="ti ti-circle-check" aria-hidden="true"></i><span>${s}</span></li>`;
  const cross = (s) => `<li><i class="ti ti-circle-minus" aria-hidden="true"></i><span>${s}</span></li>`;
  return `${HEAD(`${cfg.brand}: web stranice za apartmane`, "Web stranica za vaš apartman s kalendarom, fotografijama i upitom na WhatsApp. Direktne rezervacije bez provizije.", `<link rel="canonical" href="${cfg.baseUrl}/">`, true)}
</head>
<body>
<header class="o-head"><div class="wrap">
  <a class="o-brand" href="/">${esc(cfg.brand)}<small>${esc(cfg.operator)}</small></a>
  <a class="btn btn-line" href="#kontakt">Kontakt</a>
</div></header>

<main>
  <section class="wrap o-hero">
    <div>
      <h1>Stalni gosti mogu rezervisati direktno kod vas.</h1>
      <p class="sub">Napravimo vašem apartmanu web stranicu s fotografijama, kalendarom slobodnih termina i upitom koji stiže na vaš WhatsApp. Za te rezervacije ne plaćate proviziju.</p>
      <div class="o-cta">
        <a class="btn btn-ink" href="/primjer"><i class="ti ti-eye" aria-hidden="true"></i>Otvorite primjer</a>
        <a class="btn btn-line" href="#cijena">Cijena</a>
      </div>
      <p class="promise"><i class="ti ti-shield-check" aria-hidden="true"></i>Ne plaćate ništa dok stranica nije gotova i dok vam se ne sviđa.</p>
    </div>
    <div class="phone-col">
      <div class="phone"><iframe src="/primjer" title="Primjer stranice apartmana" loading="eager"></iframe></div>
      <p class="phone-cap">Primjer uživo. Probajte kalendar i jezike.</p>
    </div>
  </section>

  <section class="o-band">
    <div class="wrap">
      <h2>Booking vam dovodi nove goste. Stalne goste ne morate dijeliti s njim.</h2>
      <div class="vs">
        <div class="them"><h3>Oglas na Bookingu</h3><ul>
          ${cross("Provizija 12 do 15 % na svaku rezervaciju, i kad vam se gost vraća peti put")}
          ${cross("Odmah ispod vašeg oglasa gost vidi konkurenciju")}
          ${cross("Komunikacija i pravila idu preko platforme")}
        </ul></div>
        <div class="us"><h3>Vaša stranica</h3><ul>
          ${check("Bez provizije na rezervacije koje dođu preko stranice")}
          ${check("Na stranici je samo vaš smještaj")}
          ${check("Upit stiže direktno na vaš WhatsApp ili Viber")}
          ${check("Booking i Airbnb ostaju: kalendar se sinhronizuje, nema dvostrukih rezervacija")}
        </ul></div>
      </div>
    </div>
  </section>

  <section class="wrap o-sec">
    <h2>Kako ide</h2>
    <ol class="steps">
      <li><h3>Besplatan demo</h3><p>Napravimo primjer stranice s imenom i lokacijom vašeg smještaja. Pogledate na mobitelu.</p></li>
      <li><h3>Pošaljete materijal</h3><p>Fotografije, kratak opis i link kalendara s Bookinga ili Airbnba. Pomažemo oko svega.</p></li>
      <li><h3>Za 48 sati online</h3><p>Stranica na tri jezika, s vašim kontaktom i kalendarom koji se sam ažurira.</p></li>
      <li><h3>Plaćate kad ste zadovoljni</h3><p>Tek kad odobrite stranicu. Izmjene teksta i fotografija su uključene.</p></li>
    </ol>
  </section>

  <section class="wrap o-sec two-col" id="cijena">
    <div class="calc">
      <h2>Koliko odlazi na proviziju?</h2>
      <label for="n"><span>Noćenja mjesečno</span><b id="nv">15</b></label>
      <input type="range" id="n" min="2" max="30" step="1" value="15">
      <label for="c"><span>Cijena noćenja</span><b><span id="cv">90</span> KM</b></label>
      <input type="range" id="c" min="40" max="300" step="10" value="90">
      <div class="res" id="res">162 KM</div>
      <p class="note">mjesečno uz osnovnu proviziju od oko 12 %. Ako svaki peti gost rezerviše direktno, ostaje vam oko <b id="save">32 KM</b> mjesečno više, a stalni gosti obično dolaze više puta godišnje.</p>
    </div>
    <div class="prices">
      <div class="price pilot">
        <span class="free">Prva ${esc(p.pilotSlots)} apartmana</span>
        <div class="big">${esc(p.pilotSetup)}</div>
        <p class="per">za izradu, zatim ${esc(p.monthly)} mjesečno. Zauzvrat vas smijemo navesti kao referencu.</p>
      </div>
      <div class="price std">
        <h3>Standardno</h3>
        <div class="big">${esc(p.setup)}</div>
        <p class="per">za izradu, zatim ${esc(p.monthly)} mjesečno.</p>
      </div>
    </div>
  </section>

  <section class="wrap">
    <ul class="incl">
      ${check("Stranica na bosanskom, engleskom i njemačkom")}
      ${check("Kalendar povezan s Bookingom i Airbnbom")}
      ${check("Upit na WhatsApp, Viber ili poziv jednim dodirom")}
      ${check("Hosting, sigurnosni certifikat i izmjene uključeni")}
    </ul>
  </section>

  <section class="wrap o-sec faq">
    <h2>Pitanja</h2>
    <details><summary>Moram li ugasiti oglas na Bookingu?</summary><p>Ne. Stranica radi uz Booking i Airbnb. Kalendar povlači njihove rezervacije pa se termini ne preklapaju.</p></details>
    <details><summary>Kako gost plaća?</summary><p>Kao i do sada: pri dolasku ili kako se dogovorite. Stranica šalje upit vama, ne naplaćuje ništa.</p></details>
    <details><summary>Treba li mi vlastita domena?</summary><p>Nije obavezno. Ako želite adresu poput vasapartman.ba, pomažemo oko registracije, a godišnji trošak domene plaćate vi.</p></details>
    <details><summary>Šta ako odustanem?</summary><p>Pretplatu možete otkazati za sljedeći mjesec. Fotografije i tekstovi ostaju vaši.</p></details>
    <details><summary>Ko stoji iza ovoga?</summary><p>${esc(cfg.operator)} iz Lukavca, mladi programeri iz Tuzlanskog kantona. Radimo i QR turistički vodič za Turističku zajednicu Lukavac.</p></details>
  </section>

  <section class="wrap" id="kontakt">
    <div class="o-contact">
      <div><h2>Želite vidjeti svoj apartman ovako?</h2><p>Javite nam ime smještaja i za dan-dva dobijate besplatan demo.</p></div>
      ${contactBtn}
    </div>
  </section>
</main>
<footer class="site-foot"><div class="wrap"><span>© ${year} ${esc(cfg.operator)}</span><span>${esc(cfg.brand)}</span></div></footer>
<script>
(function(){var n=document.getElementById('n'),c=document.getElementById('c');
function u(){var nn=+n.value,cc=+c.value,f=nn*cc*0.12;document.getElementById('nv').textContent=nn;document.getElementById('cv').textContent=cc;
document.getElementById('res').textContent=Math.round(f)+' KM';document.getElementById('save').textContent=Math.round(f/5)+' KM';}
n.addEventListener('input',u);c.addEventListener('input',u);u();})();
</script>
</body>
</html>`;
}

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await cp(path.join(ROOT, "assets"), path.join(DIST, "assets"), { recursive: true });

const slugs = (await readdir(path.join(ROOT, "sites"), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
let idx = 0;
const live = [];
for (const slug of slugs) {
  const site = JSON.parse(await readFile(path.join(ROOT, "sites", slug, "site.json"), "utf8"));
  if (site.slug !== slug) throw new Error(`slug mismatch in sites/${slug}`);
  for (const l of ["bs", "en", "de"]) if (!site.text?.[l] || !site.highlights?.[l]) throw new Error(`${slug}: missing ${l} texts`);
  await mkdir(path.join(DIST, slug), { recursive: true });
  if (!site.demo && !site.showcase) live.push(site);
  await writeFile(path.join(DIST, slug, "index.html"), sitePage(site, idx++));
}
await writeFile(path.join(DIST, "index.html"), offerPage());
// Demo pages stay out of Google through their noindex meta tag, not robots.txt,
// so their names are not listed publicly here.
await writeFile(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.baseUrl}/sitemap.xml\n`);
const urls = [`${cfg.baseUrl}/`, ...live.filter((l) => !l.domain).map((l) => `${cfg.baseUrl}/${l.slug}`)];
await writeFile(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Built ${slugs.length} sites + offer page`);
