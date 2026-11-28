import { readFile, writeFile, mkdir, readdir, cp, rm } from "node:fs/promises";
import path from "node:path";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DIST = path.join(ROOT, "dist");
const cfg = JSON.parse(await readFile(path.join(ROOT, "config.json"), "utf8"));

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const digits = (p = "") => p.replace(/\D/g, "");

const HEAD = (title, desc) => `<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">
<link rel="stylesheet" href="/assets/style.css">`;

const PH_LABELS = ["Dnevni boravak", "Spavaća soba", "Kuhinja", "Kupatilo", "Pogled i okolina"];
const PH_ICONS = ["ti-sofa", "ti-bed", "ti-tools-kitchen-2", "ti-bath", "ti-trees"];

function gallery(site) {
  const photos = site.photos || [];
  return Array.from({ length: 5 }, (_, i) => {
    if (photos[i]) return `<img class="g${i}" src="${esc(photos[i])}" alt="${esc(site.name)} — fotografija ${i + 1}" loading="${i ? "lazy" : "eager"}">`;
    return `<div class="ph g${i}"><i class="ti ${PH_ICONS[i]}" aria-hidden="true"></i><b>${PH_LABELS[i]}</b><small>Vaša fotografija</small></div>`;
  }).join("");
}

function sitePage(site) {
  const tx = site.text.bs;
  const pd = digits(site.phone);
  const lat = site.lat, lon = site.lon;
  const bbox = [lon - 0.006, lat - 0.0035, lon + 0.006, lat + 0.0035].map((n) => n.toFixed(5)).join(",");
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
  const data = { slug: site.slug, name: site.name, phoneDigits: pd, text: site.text, highlights: site.highlights, amenities: site.amenities };
  const accent = /^#[0-9a-fA-F]{6}$/.test(site.accent || "") ? site.accent : "#1d6f5f";
  const guestsMax = site.maxGuests || 6;

  return `${HEAD(`${site.name} · ${site.city} · Direktna rezervacija`, tx.tagline)}
<style>:root{--accent:${accent}}</style>
</head>
<body>
${site.demo ? `<div class="demo-bar"><div class="wrap"><span id="demo-text">Demo stranica pripremljena za ${esc(site.name)}.</span><a href="/" data-i18n="demoLink">Kako ovo funkcioniše</a></div></div>` : ""}
<header class="top"><div class="wrap">
  <a class="brand" href="#">${esc(site.name)}</a>
  <div class="langs" role="group" aria-label="Jezik / Language">
    <button type="button" data-lang="bs" aria-pressed="true">BS</button>
    <button type="button" data-lang="en" aria-pressed="false">EN</button>
    <button type="button" data-lang="de" aria-pressed="false">DE</button>
  </div>
</div></header>

<main class="wrap">
  <div class="hero">
    <div class="gallery">${gallery(site)}</div>
    <div class="title-row">
      <div>
        <h1>${esc(site.name)}</h1>
        <p class="loc"><i class="ti ti-map-pin" aria-hidden="true"></i>${esc(site.address)}</p>
      </div>
      ${site.rating ? `<div class="rating"><i class="ti ti-star" aria-hidden="true"></i> ${esc(site.rating)}</div>` : ""}
    </div>
    <div class="direct"><i class="ti ti-discount-check" aria-hidden="true"></i><span data-i18n="direct">Rezervišite direktno: najbolja cijena, bez provizije platforme</span></div>
  </div>

  <div class="layout">
    <div>
      <section>
        <h2 data-i18n="about">O smještaju</h2>
        <p class="lead" data-c="tagline">${esc(tx.tagline)}</p>
        <p data-c="description">${esc(tx.description)}</p>
        <ul class="highlights" id="highlights"></ul>
      </section>
      <section>
        <h2 data-i18n="amenities">Sadržaji</h2>
        <div class="amen" id="amenities"></div>
      </section>
      <section id="dostupnost">
        <h2 data-i18n="availability">Slobodni termini</h2>
        <div class="cal-head">
          <button type="button" id="cal-prev" aria-label="Prethodni mjesec"><i class="ti ti-chevron-left" aria-hidden="true"></i></button>
          <span class="cal-title" id="cal-title"></span>
          <button type="button" id="cal-next" aria-label="Sljedeći mjesec"><i class="ti ti-chevron-right" aria-hidden="true"></i></button>
        </div>
        <div class="cal" id="cal"></div>
        <div class="cal-note">
          <span><span class="dot" style="background:#fff;border:1px solid var(--line)"></span><span data-i18n="free">Slobodno</span></span>
          <span><span class="dot" style="background:#f6e7e4;border:1px solid #f0d3cd"></span><span data-i18n="busy">Zauzeto</span></span>
          <span id="cal-note-src"></span>
        </div>
      </section>
      <section>
        <h2 data-i18n="location">Lokacija</h2>
        <p data-c="location">${esc(tx.location)}</p>
        <iframe class="map" title="Karta: ${esc(site.name)}" src="${mapSrc}" loading="lazy"></iframe>
        <p style="font-size:13px;margin-top:6px"><a href="${mapLink}" target="_blank" rel="noopener">OpenStreetMap ↗</a></p>
      </section>
    </div>

    <aside class="book" id="upit">
      <h3 data-i18n="bookTitle">Pošaljite upit</h3>
      <p class="sub" data-i18n="bookSub">Odgovor obično stiže brzo. Plaćanje pri dolasku.</p>
      <form id="book" novalidate>
        <div class="two">
          <div class="field"><label for="f-a" data-i18n="arrival">Dolazak</label><input type="date" id="f-a" required></div>
          <div class="field"><label for="f-b" data-i18n="departure">Odlazak</label><input type="date" id="f-b" required></div>
        </div>
        <div class="two">
          <div class="field"><label for="f-g" data-i18n="guests">Broj gostiju</label>
            <select id="f-g">${Array.from({ length: guestsMax }, (_, i) => `<option${i === 1 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></div>
          <div class="field"><label for="f-n" data-i18n="name">Vaše ime</label><input type="text" id="f-n" autocomplete="name" required></div>
        </div>
        <div class="field"><label for="f-note" data-i18n="note">Poruka (nije obavezno)</label><textarea id="f-note"></textarea></div>
        <p class="err" id="err" role="alert"></p>
        <button class="btn wa" type="submit"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i><span data-i18n="send">Pošalji upit na WhatsApp</span></button>
      </form>
      <div class="alt">
        <a class="btn ghost" href="tel:+${pd}"><i class="ti ti-phone" aria-hidden="true"></i><span data-i18n="call">Pozovi</span></a>
        <a class="btn ghost" href="viber://chat?number=%2B${pd}"><i class="ti ti-brand-viber" aria-hidden="true"></i><span data-i18n="viber">Viber</span></a>
      </div>
      <div class="perk"><i class="ti ti-heart-handshake" aria-hidden="true"></i><span data-i18n="perk">Gost koji rezerviše direktno dobija najbolju cijenu</span></div>
    </aside>
  </div>
</main>

<div class="mobile-cta"><a class="btn wa" href="#upit"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i><span data-i18n="send">Pošalji upit na WhatsApp</span></a></div>

<footer class="foot"><div class="wrap">
  <span>© ${new Date().getFullYear()} ${esc(site.name)} · ${esc(site.city)}</span>
  <span><span data-i18n="footer">Projekat Udruženja mladih StartITi</span></span>
</div></footer>
<script>window.SITE=${JSON.stringify(data).replace(/</g, "\\u003c")};</script>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

function offerPage(sites) {
  const p = cfg.pricing;
  const wa = digits(cfg.contactPhone);
  const contact = wa
    ? `<a class="btn wa" style="max-width:320px" href="https://wa.me/${wa}?text=${encodeURIComponent("Pozdrav, zanima me web stranica za apartman.")}"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i>Javite se na WhatsApp</a>`
    : `<a class="btn wa" style="max-width:320px" href="mailto:${esc(cfg.contactEmail)}?subject=${encodeURIComponent("Web stranica za apartman")}"><i class="ti ti-mail" aria-hidden="true"></i>Pišite nam</a>`;
  return `${HEAD(`${cfg.brand} · Web stranice za direktne rezervacije`, "Web stranica za vaš apartman: direktne rezervacije bez provizije, kalendar povezan s Bookingom i Airbnbom, upiti na WhatsApp.")}
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="/">${esc(cfg.brand)}</a><span style="font-size:13px;color:var(--muted)">${esc(cfg.operator)}</span></div></header>
<main class="wrap">
  <div class="offer-hero">
    <h1>Gosti koji se vraćaju ne trebaju Booking.</h1>
    <p>Napravimo vašem apartmanu vlastitu web stranicu. Gost vidi slobodne termine, pošalje upit na WhatsApp, a vi zadržite cijeli iznos bez provizije platforme.</p>
  </div>

  <div class="cards">
    <div class="card"><i class="ti ti-calendar-check" aria-hidden="true"></i><h3>Kalendar se sam ažurira</h3><p>Povezujemo ga s vašim Booking.com i Airbnb kalendarom. Nema dvostrukih rezervacija.</p></div>
    <div class="card"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i><h3>Upiti direktno vama</h3><p>Gost odabere datume i jednim klikom vam pošalje poruku na WhatsApp ili Viber.</p></div>
    <div class="card"><i class="ti ti-language" aria-hidden="true"></i><h3>Bosanski, engleski, njemački</h3><p>Stranica se prilagodi jeziku gosta, i dijaspori i strancima.</p></div>
    <div class="card"><i class="ti ti-device-mobile" aria-hidden="true"></i><h3>Gotovo za 48 sati</h3><p>Pošaljete fotografije i opis, mi uradimo ostalo. Izmjene su uključene u cijenu.</p></div>
  </div>

  <section>
    <h2>Koliko gubite na proviziji?</h2>
    <div class="calc">
      <label for="n">Noćenja mjesečno: <b id="nv">15</b></label>
      <input type="range" id="n" min="2" max="30" step="1" value="15">
      <label for="c">Cijena noćenja: <b id="cv">90</b> KM</label>
      <input type="range" id="c" min="40" max="300" step="10" value="90">
      <p style="margin:12px 0 2px;color:var(--muted)">Uz proviziju od oko 15 %, platforma uzme mjesečno oko:</p>
      <div class="res" id="res">203 KM</div>
      <p style="margin:6px 0 0;color:var(--muted);font-size:14px">Ako samo četvrtina gostiju rezerviše direktno, ostaje vam oko <b id="save">51 KM</b> mjesečno više.</p>
    </div>
  </section>

  <section>
    <h2>Cijena</h2>
    <div class="price">
      <div class="big">${esc(p.setup)}</div>
      <div>jednokratno, zatim ${esc(p.monthly)} mjesečno${p.firstMonthFree ? " (prvi mjesec gratis)" : ""}</div>
      <ul>
        <li>Stranica s vašim fotografijama i tekstom na 3 jezika</li>
        <li>Kalendar povezan s Bookingom i Airbnbom</li>
        <li>Hosting, sigurnosni certifikat i izmjene teksta i fotografija</li>
        <li>Pomoć oko vlastite domene (npr. vasapartman.ba)</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Kontakt</h2>
    <p>${esc(cfg.contactName)} · ${esc(cfg.operator)}</p>
    ${contact}
  </section>
</main>
<footer class="foot"><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(cfg.operator)}</span><span>${esc(cfg.brand)}</span></div></footer>
<script>
(function(){var n=document.getElementById('n'),c=document.getElementById('c');
function u(){var nn=+n.value,cc=+c.value,f=nn*cc*0.15;document.getElementById('nv').textContent=nn;document.getElementById('cv').textContent=cc;
document.getElementById('res').textContent=Math.round(f)+' KM';document.getElementById('save').textContent=Math.round(f/4)+' KM';}
n.addEventListener('input',u);c.addEventListener('input',u);u();})();
</script>
</body>
</html>`;
}

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await cp(path.join(ROOT, "assets"), path.join(DIST, "assets"), { recursive: true });

const slugs = (await readdir(path.join(ROOT, "sites"), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);
const sites = [];
for (const slug of slugs) {
  const site = JSON.parse(await readFile(path.join(ROOT, "sites", slug, "site.json"), "utf8"));
  if (site.slug !== slug) throw new Error(`slug mismatch in sites/${slug}`);
  for (const l of ["bs", "en", "de"]) {
    if (!site.text?.[l] || !site.highlights?.[l]) throw new Error(`${slug}: missing ${l} texts`);
  }
  sites.push(site);
  await mkdir(path.join(DIST, slug), { recursive: true });
  await writeFile(path.join(DIST, slug, "index.html"), sitePage(site));
}
await writeFile(path.join(DIST, "index.html"), offerPage(sites));
await writeFile(path.join(DIST, "robots.txt"), "User-agent: *\nDisallow: /\n");
console.log(`Built ${sites.length} sites + offer page`);
