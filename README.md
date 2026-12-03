# StartITi Web: stranice za direktne rezervacije

Projekat Udruženja mladih StartITi. Jedan kod za sve stranice; svaki vlasnik apartmana je jedan folder u `sites/`.

## Struktura

- `config.json`: naziv usluge, kontakt, cijena (prikazuje se na početnoj stranici s ponudom).
- `sites/<slug>/site.json`: podaci jednog smještaja. Stranica je na `/<slug>`.
- `assets/`: zajednički CSS i JS (jezici BS/EN/DE, kalendar, WhatsApp upit).
- `api/ical.js`: čita Booking.com/Airbnb iCal linkove iz `site.json` i vraća zauzete datume.
- `build.mjs`: pravi `dist/` (Vercel to radi sam pri svakom pushu).
- `outreach/`: poruke za vlasnike. Ne objavljuje se.

## Nova stranica

1. Kopiraj neki folder iz `sites/` i promijeni `slug` (mora biti isti kao ime foldera).
2. Upiši ime, adresu, telefon (međunarodni format), koordinate, sadržaje i tekstove na 3 jezika.
3. `npm run build` lokalno za provjeru, zatim push.

## Kad vlasnik kupi

1. `"demo": false`.
2. Fotografije u `assets/photos/<slug>/` i putanje u `"photos"` (prva je naslovna).
3. iCal linkove (Booking: Kalendar > Sinhronizacija; Airbnb: Dostupnost > Povezivanje kalendara) u `"ical"`.
4. Domena vlasnika: dodati je na Vercel projekat i u `vercel.json` rewrite s `has: host` na `/<slug>`.
5. Ukloniti globalni `noindex` za tu stranicu kad više nije demo.

## Sadržaji (`amenities`)

`parking, garage, wifi, ac, kitchen, washer, terrace, balcony, garden, playground, lift, accessible, view, shuttle, family, towels, heating, ski, fireplace, restaurant`

## Regija i karta

- `"region"`: `tuzla` (zadano), `jahorina` ili `bjelasnica`. Određuje udaljenosti u bloku "Šta je u blizini".
- `"approx": true` kad koordinate nisu tačne (karta se prikaže bez pina).

Commitovi moraju biti potpisani kao `emirimamovice@gmail.com`, inače Vercel ne pušta deploy.
