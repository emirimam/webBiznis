(function () {
  var S = window.SITE;
  var UI = {
    bs: {
      arrival: "Dolazak", departure: "Odlazak", guests: "Gosti", send: "Pošalji upit",
      direct: "Direktna rezervacija, bez provizije platforme", reply: "Odgovor na WhatsApp, plaćanje pri dolasku",
      about: "O smještaju", photos: "Fotografije", amenities: "Sadržaji", availability: "Slobodni termini", near: "Šta je u blizini", host: "Vaš domaćin",
      hostSub: "Javite se direktno, bez posrednika.", call: "Pozovi", viber: "Viber", whatsapp: "WhatsApp",
      pick: "Kliknite datum dolaska, pa datum odlaska.", sample: "Prikazana zauzetost je primjer. Na pravoj stranici kalendar se sam ažurira iz Bookinga i Airbnba.", synced: "Kalendar se sam ažurira iz Bookinga i Airbnba.",
      errDates: "Odaberite datum dolaska i odlaska.", errOrder: "Odlazak mora biti nakon dolaska.", errBusy: "Neki od odabranih dana su zauzeti.",
      nights: function (n) { return n + (n === 1 ? " noćenje" : " noćenja"); },
      msg: "Pozdrav! Zanima me {name} od {a} do {b} ({n}), broj gostiju: {g}. Je li slobodno?",
      walk: "pješice", drive: "autom", min: "min",
      landmarks: { lakes: "Panonska jezera", square: "Trg slobode i Stari grad", airport: "Međunarodni aerodrom Tuzla", jahCentre: "Centar Jahorine", poljice: "Žičara Poljice", sarajevo: "Baščaršija, Sarajevo", sjjAirport: "Aerodrom Sarajevo", babinDo: "Ski centar Babin Do", igman: "Igman, Veliko polje", babanovac: "Ski centar Babanovac", travnik: "Centar Travnika", kupresCentre: "Centar Kupresa", cajusa: "Ski centar \u010caju\u0161a" },
      rooms: ["Dnevni boravak", "Spavaća soba", "Kuhinja", "Detalj", "Spavaća soba"],
      illus: "Fotografije su ilustracija. Ovdje idu fotografije vašeg apartmana.",
      notice: "Ovo je demo stranica pripremljena za {name}.", how: "Kako ovo funkcioniše",
      dow: ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"], footer: "Projekat Udruženja mladih StartITi",
      noPhone: "Ovo je primjer stranice, upit se ne šalje."
    },
    en: {
      arrival: "Check-in", departure: "Check-out", guests: "Guests", send: "Send inquiry",
      direct: "Book direct, no platform fees", reply: "Reply on WhatsApp, pay on arrival",
      about: "About the stay", photos: "Photos", amenities: "Amenities", availability: "Availability", near: "What's nearby", host: "Your host",
      hostSub: "Get in touch directly, no middleman.", call: "Call", viber: "Viber", whatsapp: "WhatsApp",
      pick: "Tap your check-in date, then your check-out date.", sample: "Availability shown is a sample. On the live site the calendar syncs from Booking and Airbnb.", synced: "Calendar syncs automatically from Booking and Airbnb.",
      errDates: "Choose check-in and check-out dates.", errOrder: "Check-out must be after check-in.", errBusy: "Some of the selected days are booked.",
      nights: function (n) { return n + (n === 1 ? " night" : " nights"); },
      msg: "Hello! I'm interested in {name} from {a} to {b} ({n}), guests: {g}. Is it available?",
      walk: "on foot", drive: "by car", min: "min",
      landmarks: { lakes: "Pannonian salt lakes", square: "Freedom Square and Old Town", airport: "Tuzla International Airport", jahCentre: "Jahorina centre", poljice: "Poljice chairlift", sarajevo: "Baščaršija, Sarajevo", sjjAirport: "Sarajevo Airport", babinDo: "Babin Do ski centre", igman: "Igman, Veliko polje", babanovac: "Babanovac ski centre", travnik: "Travnik centre", kupresCentre: "Kupres centre", cajusa: "\u010caju\u0161a ski centre" },
      rooms: ["Living room", "Bedroom", "Kitchen", "Detail", "Bedroom"],
      illus: "Photos are placeholders. Your apartment's photos go here.",
      notice: "This is a demo page prepared for {name}.", how: "How this works",
      dow: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], footer: "A project of the StartITi youth association",
      noPhone: "This is a sample page, no inquiry is sent."
    },
    de: {
      arrival: "Anreise", departure: "Abreise", guests: "Gäste", send: "Anfrage senden",
      direct: "Direkt buchen, ohne Plattformgebühr", reply: "Antwort per WhatsApp, Zahlung bei Ankunft",
      about: "Über die Unterkunft", photos: "Fotos", amenities: "Ausstattung", availability: "Verfügbarkeit", near: "In der Nähe", host: "Ihr Gastgeber",
      hostSub: "Melden Sie sich direkt, ohne Vermittler.", call: "Anrufen", viber: "Viber", whatsapp: "WhatsApp",
      pick: "Tippen Sie auf das Anreise- und dann auf das Abreisedatum.", sample: "Die gezeigte Belegung ist ein Beispiel. Auf der echten Seite wird der Kalender aus Booking und Airbnb synchronisiert.", synced: "Der Kalender wird automatisch aus Booking und Airbnb synchronisiert.",
      errDates: "Bitte An- und Abreisedatum wählen.", errOrder: "Die Abreise muss nach der Anreise liegen.", errBusy: "Einige gewählte Tage sind belegt.",
      nights: function (n) { return n + (n === 1 ? " Nacht" : " Nächte"); },
      msg: "Hallo! Ich interessiere mich für {name} vom {a} bis {b} ({n}), Gäste: {g}. Ist es frei?",
      walk: "zu Fuß", drive: "mit dem Auto", min: "Min.",
      landmarks: { lakes: "Pannonische Salzseen", square: "Freiheitsplatz und Altstadt", airport: "Flughafen Tuzla", jahCentre: "Zentrum Jahorina", poljice: "Sessellift Poljice", sarajevo: "Baščaršija, Sarajevo", sjjAirport: "Flughafen Sarajevo", babinDo: "Skizentrum Babin Do", igman: "Igman, Veliko polje", babanovac: "Skizentrum Babanovac", travnik: "Zentrum Travnik", kupresCentre: "Zentrum Kupres", cajusa: "Skizentrum \u010caju\u0161a" },
      rooms: ["Wohnzimmer", "Schlafzimmer", "Küche", "Detail", "Schlafzimmer"],
      illus: "Die Fotos sind Platzhalter. Hier kommen die Fotos Ihrer Wohnung hin.",
      notice: "Dies ist eine Demo-Seite für {name}.", how: "So funktioniert es",
      dow: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], footer: "Ein Projekt des Jugendvereins StartITi",
      noPhone: "Dies ist eine Beispielseite, es wird keine Anfrage gesendet."
    }
  };
  var AMEN = {
    parking: ["ti-parking", "Besplatan parking", "Free parking", "Kostenloser Parkplatz"],
    garage: ["ti-building-warehouse", "Podzemna garaža", "Underground garage", "Tiefgarage"],
    wifi: ["ti-wifi", "Brzi WiFi", "Fast WiFi", "Schnelles WLAN"],
    ac: ["ti-air-conditioning", "Klima uređaj", "Air conditioning", "Klimaanlage"],
    kitchen: ["ti-tools-kitchen-2", "Opremljena kuhinja", "Equipped kitchen", "Ausgestattete Küche"],
    washer: ["ti-wash-machine", "Mašina za veš", "Washing machine", "Waschmaschine"],
    terrace: ["ti-sun", "Terasa", "Terrace", "Terrasse"],
    balcony: ["ti-building", "Balkon", "Balcony", "Balkon"],
    garden: ["ti-plant-2", "Bašta", "Garden", "Garten"],
    playground: ["ti-horse-toy", "Dječije igralište", "Kids' playground", "Spielplatz"],
    lift: ["ti-elevator", "Lift", "Elevator", "Aufzug"],
    accessible: ["ti-wheelchair", "Pristup za invalidska kolica", "Wheelchair access", "Barrierefrei"],
    view: ["ti-eye", "Lijep pogled", "Great view", "Schöne Aussicht"],
    shuttle: ["ti-plane-departure", "Prevoz do aerodroma", "Airport shuttle", "Flughafentransfer"],
    family: ["ti-users", "Pogodno za porodice", "Family friendly", "Familienfreundlich"],
    towels: ["ti-bath", "Peškiri i pribor", "Towels and toiletries", "Handtücher und Pflegeartikel"],
    heating: ["ti-temperature", "Grijanje", "Heating", "Heizung"],
    ski: ["ti-snowflake", "Blizu ski staze", "Close to the ski slopes", "Nahe der Skipiste"],
    fireplace: ["ti-flame", "Kamin", "Fireplace", "Kamin"],
    restaurant: ["ti-tools-kitchen-2", "Restoran u objektu", "On-site restaurant", "Restaurant im Haus"]
  };
  var LI = { bs: 1, en: 2, de: 3 };
  var MONTHS = {
    bs: ["Januar", "Februar", "Mart", "April", "Maj", "Juni", "Juli", "August", "Septembar", "Oktobar", "Novembar", "Decembar"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]
  };
  if (window.self !== window.top) document.documentElement.classList.add("embedded");

  var lang = "bs", saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved && UI[saved]) lang = saved;
  else { var nl = (navigator.language || "").slice(0, 2); if (nl === "de" || nl === "en") lang = nl; }

  function t(k) { return UI[lang][k]; }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function travel(km) {
    if (km <= 2.5) return Math.max(1, Math.round(km * 1300 / 80)) + " " + t("min") + " " + t("walk");
    return Math.max(3, Math.round(km * 1.35 / 40 * 60)) + " " + t("min") + " " + t("drive");
  }

  function render() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    $$("[data-c]").forEach(function (el) { var v = (S.text[lang] || S.text.bs)[el.getAttribute("data-c")]; if (v) el.textContent = v; });
    var hl = (S.highlights[lang] || S.highlights.bs);
    $("#facts").innerHTML = hl.map(function (h, i) { return '<li><i class="ti ' + (["ti-map-pin-check", "ti-heart-handshake", "ti-key"][i] || "ti-check") + '" aria-hidden="true"></i>' + esc(h) + "</li>"; }).join("");
    $("#amenities").innerHTML = S.amenities.filter(function (k) { return AMEN[k]; }).map(function (k) { return '<div><i class="ti ' + AMEN[k][0] + '" aria-hidden="true"></i>' + AMEN[k][LI[lang]] + "</div>"; }).join("");
    $$(".gallery .tag").forEach(function (el, i) { el.textContent = t("rooms")[i] || ""; });
    var n = $("#notice-text"); if (n) n.textContent = fill(t("notice"), { name: S.name });
    var d = $("#dist");
    if (d) d.innerHTML = S.near.map(function (x) {
      var dist = x.km < 1 ? Math.round(x.km * 1000 / 10) * 10 + " m" : x.km.toFixed(1).replace(".", lang === "en" ? "." : ",") + " km";
      return "<li><span>" + esc(t("landmarks")[x.key]) + "<small>" + dist + "</small></span><b>" + travel(x.km) + "</b></li>";
    }).join("");
    $$(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    drawCal(); updateSummary();
  }
  $$(".langs button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {} render(); });
  });

  var busy = new Set(), isSample = true;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var view = new Date(today.getFullYear(), today.getMonth() + (today.getDate() > 20 ? 1 : 0), 1);
  var A = $("#f-a"), B = $("#f-b");
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parse(s) { return new Date(s + "T00:00:00"); }

  function sampleBusy() {
    var seed = 7; for (var i = 0; i < S.slug.length; i++) seed = (seed * 31 + S.slug.charCodeAt(i)) % 9973;
    var d = new Date(today); d.setDate(d.getDate() + 2);
    for (var n = 0; n < 80; n++) {
      seed = (seed * 37 + 11) % 9973;
      if (seed % 6 < 2) { var len = 2 + (seed % 3); for (var k = 0; k < len; k++) { busy.add(iso(d)); d.setDate(d.getDate() + 1); } n += len; }
      d.setDate(d.getDate() + 1);
    }
  }
  function addRanges(r) { r.forEach(function (x) { var d = parse(x[0]), e = parse(x[1]); while (d < e) { busy.add(iso(d)); d.setDate(d.getDate() + 1); } }); }

  function monthHTML(base) {
    var y = base.getFullYear(), m = base.getMonth();
    var title = MONTHS[lang][m] + " " + y;
    var first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    var a = A.value, b = B.value;
    var h = '<div class="month"><h3>' + title + '</h3><div class="cal">' + t("dow").map(function (x) { return '<div class="dow">' + x + "</div>"; }).join("");
    for (var i = 0; i < first; i++) h += "<div></div>";
    for (var dd = 1; dd <= days; dd++) {
      var dt = new Date(y, m, dd), k = iso(dt), cls = "", dis = "";
      if (dt < today) { cls = "past"; dis = " disabled"; }
      else if (busy.has(k)) { cls = "busy"; dis = " disabled"; }
      if (k === a || k === b) cls += " sel"; else if (a && b && k > a && k < b) cls += " mid";
      h += '<button type="button" class="' + cls + '" data-d="' + k + '"' + dis + ">" + dd + "</button>";
    }
    return h + "</div></div>";
  }
  function drawCal() {
    var box = $("#cal-wrap"); if (!box) return;
    box.innerHTML = monthHTML(view) + monthHTML(new Date(view.getFullYear(), view.getMonth() + 1, 1));
    $("#cal-note").textContent = t("pick") + " " + (isSample ? t("sample") : t("synced"));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".cal button[data-d]");
    if (!b || b.disabled) return;
    var k = b.dataset.d;
    if (!A.value || B.value || k <= A.value) { A.value = k; B.value = ""; } else B.value = k;
    $("#err").textContent = ""; drawCal(); updateSummary();
  });
  $("#cal-prev").addEventListener("click", function () { var p = new Date(view.getFullYear(), view.getMonth() - 1, 1); if (p >= new Date(today.getFullYear(), today.getMonth(), 1)) { view = p; drawCal(); } });
  $("#cal-next").addEventListener("click", function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); drawCal(); });

  fetch("/api/ical?slug=" + encodeURIComponent(S.slug))
    .then(function (r) { return r.ok ? r.json() : { demo: true }; })
    .then(function (j) { if (j && !j.demo) { isSample = false; addRanges(j.busy || []); } else sampleBusy(); drawCal(); })
    .catch(function () { sampleBusy(); drawCal(); });

  A.min = B.min = iso(today);
  [A, B].forEach(function (el) { el.addEventListener("change", function () { $("#err").textContent = ""; drawCal(); updateSummary(); }); });

  function nightsCount() { if (!A.value || !B.value) return 0; return Math.round((parse(B.value) - parse(A.value)) / 864e5); }
  function updateSummary() { var n = nightsCount(); var el = $("#nights"); if (el) el.textContent = n > 0 ? t("nights")(n) : ""; }
  function fmt(s) { var p = s.split("-"); return p[2] + "." + p[1] + "." + p[0] + "."; }

  $("#book").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var a = A.value, b = B.value, err = $("#err");
    if (!a || !b) { err.textContent = t("errDates"); return; }
    if (b <= a) { err.textContent = t("errOrder"); return; }
    for (var d = parse(a); d < parse(b); d.setDate(d.getDate() + 1)) { if (busy.has(iso(d))) { err.textContent = t("errBusy"); return; } }
    if (!S.phoneDigits) { err.textContent = t("noPhone"); return; }
    var text = fill(t("msg"), { name: S.name, a: fmt(a), b: fmt(b), n: t("nights")(nightsCount()), g: $("#f-g").value });
    window.open("https://wa.me/" + S.phoneDigits + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  var lb = $("#lb");
  $$(".gallery button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!lb || !lb.showModal) return;
      var img = $("img", lb); img.src = btn.dataset.full; img.alt = $("img", btn).alt; lb.showModal();
    });
  });
  if (lb) { $("button", lb).addEventListener("click", function () { lb.close(); }); lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); }); }

  var sticky = $(".sticky-cta"), form = $("#book");
  if (sticky && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { sticky.classList.toggle("hide", es[0].isIntersecting); }).observe(form);
  }

  render();
})();
