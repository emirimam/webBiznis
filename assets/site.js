(function () {
  var S = window.SITE;
  var UI = {
    bs: {
      direct: "Rezervišite direktno: najbolja cijena, bez provizije platforme",
      about: "O smještaju", amenities: "Sadržaji", availability: "Slobodni termini", location: "Lokacija",
      free: "Slobodno", busy: "Zauzeto", sample: "Primjer zauzetosti (demo)", synced: "Sinhronizovano s Booking.com i Airbnb kalendarom",
      bookTitle: "Pošaljite upit", bookSub: "Odgovor obično stiže brzo. Plaćanje pri dolasku.",
      arrival: "Dolazak", departure: "Odlazak", guests: "Broj gostiju", name: "Vaše ime", note: "Poruka (nije obavezno)",
      send: "Pošalji upit na WhatsApp", call: "Pozovi", viber: "Viber",
      perk: "Gost koji rezerviše direktno dobija najbolju cijenu",
      errDates: "Odaberite datum dolaska i odlaska.", errOrder: "Odlazak mora biti nakon dolaska.", errName: "Upišite ime.",
      msg: "Pozdrav! Zanima me smještaj {name} od {a} do {b}, broj gostiju: {g}. Ime: {n}.",
      demoBar: "Demo stranica pripremljena za {name}. Fotografije i tekstovi su primjer.", demoLink: "Kako ovo funkcioniše",
      photo: "Vaša fotografija", nights: "noćenja", rooms: ["Dnevni boravak", "Spavaća soba", "Kuhinja", "Kupatilo", "Pogled i okolina"],
      dow: ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"],
      footer: "Projekat Udruženja mladih StartITi"
    },
    en: {
      direct: "Book direct: best price, no platform fees",
      about: "About the stay", amenities: "Amenities", availability: "Availability", location: "Location",
      free: "Available", busy: "Booked", sample: "Sample availability (demo)", synced: "Synced with Booking.com and Airbnb calendars",
      bookTitle: "Send an inquiry", bookSub: "Hosts usually reply quickly. Pay on arrival.",
      arrival: "Check-in", departure: "Check-out", guests: "Guests", name: "Your name", note: "Message (optional)",
      send: "Send inquiry on WhatsApp", call: "Call", viber: "Viber",
      perk: "Guests who book direct get the best price",
      errDates: "Choose check-in and check-out dates.", errOrder: "Check-out must be after check-in.", errName: "Enter your name.",
      msg: "Hello! I'm interested in {name} from {a} to {b}, guests: {g}. Name: {n}.",
      demoBar: "Demo page prepared for {name}. Photos and texts are placeholders.", demoLink: "How this works",
      photo: "Your photo", nights: "nights", rooms: ["Living room", "Bedroom", "Kitchen", "Bathroom", "View and surroundings"],
      dow: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      footer: "A project of the StartITi youth association"
    },
    de: {
      direct: "Direkt buchen: bester Preis, keine Plattformgebühren",
      about: "Über die Unterkunft", amenities: "Ausstattung", availability: "Verfügbarkeit", location: "Lage",
      free: "Frei", busy: "Belegt", sample: "Beispiel-Belegung (Demo)", synced: "Synchronisiert mit Booking.com- und Airbnb-Kalender",
      bookTitle: "Anfrage senden", bookSub: "Antwort meist schnell. Zahlung bei Ankunft.",
      arrival: "Anreise", departure: "Abreise", guests: "Gäste", name: "Ihr Name", note: "Nachricht (optional)",
      send: "Anfrage per WhatsApp senden", call: "Anrufen", viber: "Viber",
      perk: "Wer direkt bucht, bekommt den besten Preis",
      errDates: "Bitte An- und Abreisedatum wählen.", errOrder: "Die Abreise muss nach der Anreise liegen.", errName: "Bitte Namen eingeben.",
      msg: "Hallo! Ich interessiere mich für {name} vom {a} bis {b}, Gäste: {g}. Name: {n}.",
      demoBar: "Demo-Seite für {name}. Fotos und Texte sind Platzhalter.", demoLink: "So funktioniert es",
      photo: "Ihr Foto", nights: "Nächte", rooms: ["Wohnzimmer", "Schlafzimmer", "Küche", "Badezimmer", "Aussicht und Umgebung"],
      dow: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      footer: "Ein Projekt des Jugendvereins StartITi"
    }
  };
  var AMEN = {
    parking: { i: "ti-parking", bs: "Besplatan parking", en: "Free parking", de: "Kostenloser Parkplatz" },
    garage: { i: "ti-building-warehouse", bs: "Podzemna garaža", en: "Underground garage", de: "Tiefgarage" },
    wifi: { i: "ti-wifi", bs: "Besplatan WiFi", en: "Free WiFi", de: "Kostenloses WLAN" },
    ac: { i: "ti-air-conditioning", bs: "Klima uređaj", en: "Air conditioning", de: "Klimaanlage" },
    kitchen: { i: "ti-tools-kitchen-2", bs: "Opremljena kuhinja", en: "Equipped kitchen", de: "Ausgestattete Küche" },
    washer: { i: "ti-wash-machine", bs: "Mašina za veš", en: "Washing machine", de: "Waschmaschine" },
    terrace: { i: "ti-sun", bs: "Terasa", en: "Terrace", de: "Terrasse" },
    balcony: { i: "ti-building", bs: "Balkon", en: "Balcony", de: "Balkon" },
    garden: { i: "ti-plant-2", bs: "Bašta", en: "Garden", de: "Garten" },
    playground: { i: "ti-horse-toy", bs: "Dječije igralište", en: "Kids' playground", de: "Spielplatz" },
    lift: { i: "ti-elevator", bs: "Lift", en: "Elevator", de: "Aufzug" },
    accessible: { i: "ti-wheelchair", bs: "Prilagođeno invalidima", en: "Wheelchair accessible", de: "Barrierefrei" },
    view: { i: "ti-building-skyscraper", bs: "Pogled na grad", en: "City view", de: "Stadtblick" },
    shuttle: { i: "ti-plane-departure", bs: "Prevoz do aerodroma", en: "Airport shuttle", de: "Flughafentransfer" },
    family: { i: "ti-users", bs: "Pogodno za porodice", en: "Family friendly", de: "Familienfreundlich" },
    towels: { i: "ti-bath", bs: "Peškiri i toaletni pribor", en: "Towels and toiletries", de: "Handtücher und Pflegeartikel" },
    heating: { i: "ti-temperature", bs: "Grijanje", en: "Heating", de: "Heizung" }
  };

  var lang = "bs";
  try { var saved = localStorage.getItem("lang"); if (saved && UI[saved]) lang = saved; } catch (e) {}
  var navLang = (navigator.language || "").slice(0, 2);
  if (!saved && (navLang === "de" || navLang === "en")) lang = navLang;

  function t(k) { return UI[lang][k]; }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function render() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-ph"))); });
    $$("[data-c]").forEach(function (el) { var v = (S.text[lang] || S.text.bs)[el.getAttribute("data-c")]; if (v) el.textContent = v; });
    var hl = $("#highlights");
    if (hl) hl.innerHTML = (S.highlights[lang] || S.highlights.bs).map(function (h) { return '<li><i class="ti ti-circle-check" aria-hidden="true"></i><span></span></li>'; }).join("");
    if (hl) $$("li span", hl).forEach(function (sp, i) { sp.textContent = (S.highlights[lang] || S.highlights.bs)[i]; });
    var am = $("#amenities");
    if (am) am.innerHTML = S.amenities.filter(function (k) { return AMEN[k]; }).map(function (k) { return '<div><i class="ti ' + AMEN[k].i + '" aria-hidden="true"></i>' + AMEN[k][lang] + "</div>"; }).join("");
    var db = $("#demo-text"); if (db) db.textContent = fill(t("demoBar"), { name: S.name });
    $$(".ph small").forEach(function (el) { el.textContent = t("photo"); });
    $$(".ph b").forEach(function (el, i) { el.textContent = t("rooms")[i] || ""; });
    $$(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    drawCal();
  }

  $$(".langs button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {} render(); });
  });

  var busy = new Set();
  var isSample = true;
  var view = new Date(); view.setDate(1);
  var today = new Date(); today.setHours(0, 0, 0, 0);

  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  function sampleBusy() {
    var seed = 0; for (var i = 0; i < S.slug.length; i++) seed = (seed * 31 + S.slug.charCodeAt(i)) % 9973;
    var d = new Date(today);
    for (var n = 0; n < 75; n++) {
      seed = (seed * 37 + 11) % 9973;
      if (seed % 5 < 2) { var len = 1 + (seed % 3); for (var k = 0; k < len; k++) { busy.add(iso(d)); d.setDate(d.getDate() + 1); n++; } }
      d.setDate(d.getDate() + 1);
    }
  }

  function addRanges(ranges) {
    ranges.forEach(function (r) {
      var d = new Date(r[0] + "T00:00:00"), e = new Date(r[1] + "T00:00:00");
      while (d < e) { busy.add(iso(d)); d.setDate(d.getDate() + 1); }
    });
  }

  function drawCal() {
    var box = $("#cal"); if (!box) return;
    var y = view.getFullYear(), m = view.getMonth();
    var locale = lang === "bs" ? "bs-BA" : lang === "de" ? "de-DE" : "en-GB";
    var title = view.toLocaleDateString(locale, { month: "long", year: "numeric" });
    $("#cal-title").textContent = title;
    var first = (new Date(y, m, 1).getDay() + 6) % 7;
    var days = new Date(y, m + 1, 0).getDate();
    var a = $("#f-a").value, b = $("#f-b").value;
    var html = t("dow").map(function (x) { return '<div class="dow">' + x + "</div>"; }).join("");
    for (var i = 0; i < first; i++) html += "<div></div>";
    for (var dd = 1; dd <= days; dd++) {
      var dt = new Date(y, m, dd), key = iso(dt), cls = "d";
      if (dt < today) cls += " past"; else if (busy.has(key)) cls += " busy";
      if (a && b && key >= a && key < b) cls += " sel";
      html += '<div class="' + cls + '">' + dd + "</div>";
    }
    box.innerHTML = html;
    $("#cal-note-src").textContent = isSample ? t("sample") : t("synced");
  }

  $("#cal-prev").addEventListener("click", function () { var p = new Date(view); p.setMonth(p.getMonth() - 1); if (p >= new Date(today.getFullYear(), today.getMonth(), 1)) { view = p; drawCal(); } });
  $("#cal-next").addEventListener("click", function () { view.setMonth(view.getMonth() + 1); drawCal(); });

  fetch("/api/ical?slug=" + encodeURIComponent(S.slug))
    .then(function (r) { return r.ok ? r.json() : { demo: true }; })
    .then(function (j) { if (j && !j.demo) { isSample = false; addRanges(j.busy || []); } else sampleBusy(); drawCal(); })
    .catch(function () { sampleBusy(); drawCal(); });

  var minDate = iso(today);
  ["#f-a", "#f-b"].forEach(function (id) { var el = $(id); el.min = minDate; el.addEventListener("change", function () { $("#err").textContent = ""; drawCal(); }); });
  $("#f-n").addEventListener("input", function () { $("#err").textContent = ""; });

  function fmt(s) { var p = s.split("-"); return p[2] + "." + p[1] + "." + p[0] + "."; }

  $("#book").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var a = $("#f-a").value, b = $("#f-b").value, g = $("#f-g").value, n = $("#f-n").value.trim(), note = $("#f-note").value.trim();
    var err = $("#err");
    if (!a || !b) { err.textContent = t("errDates"); return; }
    if (b <= a) { err.textContent = t("errOrder"); return; }
    if (!n) { err.textContent = t("errName"); return; }
    var text = fill(t("msg"), { name: S.name, a: fmt(a), b: fmt(b), g: g, n: n }) + (note ? "\n" + note : "");
    window.open("https://wa.me/" + S.phoneDigits + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  render();
})();
