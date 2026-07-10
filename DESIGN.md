# Design System — "OTVORENI HORIZONT" (Open Horizon)

Marketing stranica za Restoran Punta, Prvić Luka (otok Prvić, kraj Šibenika).
"Punta" = rt/točka na kojoj kopno završava i predaje se otvorenom moru — cijeli
sustav gradi se oko tog motiva: dnevna svjetlost umjesto noćne konobe, otvoren
horizont umjesto zatvorenog vrta, tanka linija umjesto teškog ukrasa.

Namjerno odudara od uobičajenog "tamna konoba + zlatna boja + noćni vrt" obrasca
korištenog kod susjednih projekata u istom lotu (uklj. Konobu Maslinu, koja je
također u Prvić Luci) — ovdje je paleta svijetla, dnevna, s dvije jasno odvojene
akcentne boje umjesto jedne.

## 1. Koncept

Stranica se ponaša kao da stojite na rtu u podne: vapnenačko-bijela pozadina
(sunce na kamenu), duboko pomorsko plavo za tekst i noćne površine, azurno plava
za labele/linkove (more), terakota za jedini "topli" CTA akcent (crijep, sunce).
Signature element: **horizon-rule** — tanka horizontalna linija (gradient-fade)
koja se ponavlja kao razdjelnica, evocirajući liniju gdje se more susreće s
nebom na točki (rtu). Mono koordinate (`43°43′ N · 15°48′ E`) koriste se kao
kartografski detalj u hero i footeru — stvarna lokacija Prvić Luke.

## 2. Boje (tokeni)

| Token                  | Hex       | Uloga                                          |
|-------------------------|-----------|------------------------------------------------|
| `--primitive-color-foam-50`  | `#FBF9F3` | Pozadina — vapnenačko bijela, sunčeva svjetlost |
| `--primitive-color-foam-100` | `#F3EEDF` | Kartice, naizmjenične sekcije                   |
| `--primitive-color-foam-200` | `#E6DEC7` | Rubovi, linije, separatori                      |
| `--primitive-color-marine-950`| `#081C29`| Najtamnija površina — footer, hero vinjeta      |
| `--primitive-color-marine-900`| `#0C2838`| Footer pozadina                                 |
| `--primitive-color-marine-700`| `#1D5A73`| Sekundarni tekst na svijetloj pozadini          |
| `--primitive-color-azure-500` | `#1690B0`| Labele, linkovi, sekundarni akcent (more)       |
| `--primitive-color-terracotta-500` | `#C1622D` | JEDINI "topli" CTA akcent (sunce, crijep) |

Pravilo: dvije akcentne boje s jasnom podjelom uloga — azure je informativni/
kartografski akcent (labele, linkovi, koordinate), terracotta je isključivo
poziv na akciju (gumbi, hover). Nikad se ne miješaju na istom elementu.

## 3. Tipografija

| Uloga     | Font                  | Karakter                                             |
|-----------|-----------------------|-------------------------------------------------------|
| Display   | **Newsreader** (var.) | Editorial serif, optical size, italic za naglaske      |
| Body / UI | **Inter**             | Neutralan sans, visoka čitljivost                      |
| Label/Mono| **IBM Plex Mono**     | Kickeri, koordinate — UPPERCASE, tracking `0.26em`     |

Razlikuje se od Fraunces+Manrope/Geist obrasca korištenog na drugim projektima
u lotu — Newsreader je mirniji, manje dekorativan serif, bolje podnosi svijetlu
pozadinu bez da postane "romantičan/rustikalan".

## 4. Oblik i prostor

- Radius: `0.85rem` na karticama/slikama, `9999px` na gumbima.
- `horizon-rule`: `1px` linija s `linear-gradient` fade na oba kraja — koristi
  se kao razdjelnica umjesto pune `border`.
- Hero: `100svh`, foto s `--hero-vignette` (marine, ne crna) + `--hero-glow`
  (azure radial, vrlo suptilan — motiv sunca/mora na horizontu, ne "žar").

## 5. Motion

- Smooth scroll: **Lenis** (`lerp: 0.1`), globalno.
- Choreografija: **GSAP + ScrollTrigger** — `.reveal` fade+rise, hero parallax
  scrub, identično kao referentni `test-premium` setup.
- `prefers-reduced-motion`: sve animacije se gase, sadržaj odmah vidljiv.

## 6. Implementacija (tri sloja tokena)

- `design/tokens.json` — izvor istine: **primitive → semantic → component**.
- `app/tokens.css` — auto-generirano
  (`node .claude/skills/design-system/scripts/generate-tokens.cjs --config design/tokens.json -o app/tokens.css`).
- `app/globals.css` — mapira semantic tokene u Tailwind `@theme`.
- Fontovi: `next/font` u `app/layout.tsx`.
- Mobile nav: `components/site-header.tsx` — mobilni izbornik je **sibling**
  `<header>`-u (fixed, `z-40`, izvan bloka s `backdrop-blur`), ne dijete —
  izbjegava poznati bug gdje `backdrop-blur` na fiksnom headeru hvata/reže
  ugniježđeni mobilni meni.

## 7. Ton sadržaja — poštenje prije efekta

Restoran nema potvrđen telefon, e-mail ni službenu stranicu (CRM: "Kontakt nije
pronađen"). Četiri ranije verzije ove stranice izmišljale su detalje (lažne
godine osnutka, izmišljena imena jela). Ova verzija toga se odriče:

- Nema izmišljenog jelovnika, cijena ni godine osnutka.
- Jela u sekciji "Kuhinja" izričito su označena kao ono što gosti spominju u
  recenzijama, ne kao službeni jelovnik restorana.
- Statistički "chips" (island facts) su provjerene geografske/demografske
  činjenice o otoku Prvić, ne izmišljene Google ocjene.
- Kontakt sekcija transparentno navodi da telefon/e-mail nisu potvrđeni i
  upućuje na stvarnu Facebook stranicu kao jedini verificirani kanal.
