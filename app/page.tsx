import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";

const IMG = {
  hero: "https://images.unsplash.com/photo-1701332774516-48309a0e3599",
  horizon: "https://images.unsplash.com/photo-1760629105248-0897c7bad9a8",
  duskVillage: "https://images.unsplash.com/photo-1759338966882-bba191239f6a",
  stoneAlley: "https://images.unsplash.com/photo-1681153998122-8eeb833f4e32",
  coastalPoint: "https://images.unsplash.com/photo-1773158097622-3ca6544e55b2",
  terraceSea: "https://images.unsplash.com/photo-1756680967373-c3205a8a8b31",
  pierBuildings: "https://images.unsplash.com/photo-1760079041522-9cbb0f226f43",
  pierWaves: "https://images.unsplash.com/photo-1780323241787-ca13a4ed23a0",
  grilledSquid: "https://images.unsplash.com/photo-1675377668870-baf9b35763f9",
  harborBoats: "https://images.unsplash.com/photo-1759337776616-249a65942fb2",
  oliveBranch: "https://images.unsplash.com/photo-1684331733995-b0c69118251a",
  seafoodIce: "https://images.unsplash.com/photo-1703756292793-287f082d3a45",
};

function img(url: string, w: number, q = 80) {
  return `${url}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const DISHES = [
  {
    name: "Škampi na buzaru",
    desc: "Škampi kuhani u umaku od rajčice, bijelog vina i češnjaka — gosti ih izdvajaju kao razlog za povratak, s kruhom za umakanje u ostatak umaka.",
    image: IMG.seafoodIce,
  },
  {
    name: "Lignje na žaru",
    desc: "Jednostavno, na žaru, uz malo ulja i limuna — onako kako se riba priprema kad je dnevni ulov blizu i svjež.",
    image: IMG.grilledSquid,
  },
  {
    name: "Ciganski gulaš",
    desc: "Gust, začinjen gulaš koji se u dojmovima gostiju spominje kao iznenađenje na jelovniku pretežno ribljeg mjesta.",
    image: IMG.harborBoats,
  },
];

const ISLAND_FACTS = [
  { label: "Bez automobila", value: "otok se prelazi pješice ili biciklom" },
  { label: "148", value: "stanovnika (popis 2021.)" },
  { label: "2,42 km²", value: "cijeli otok Prvić" },
  { label: "Brodska linija", value: "Šibenik – Zlarin – Prvić Luka – Vodice" },
];

const GALLERY = [
  { src: IMG.terraceSea, alt: "Terasa restorana s pogledom na more u sumrak", tall: true },
  { src: IMG.stoneAlley, alt: "Uska kamena uličica na otoku" },
  { src: IMG.coastalPoint, alt: "Mediteranska mjesta grade se do same ivice mora" },
  { src: IMG.duskVillage, alt: "Selo uz obalu u plavi sat, svjetla u prozorima", wide: true },
  { src: IMG.pierWaves, alt: "Mali gat i valovi na otvorenom moru" },
  { src: IMG.oliveBranch, alt: "Grana masline izbliza" },
  { src: IMG.harborBoats, alt: "Brodice vezane uz sunčanu rivu", wide: true },
];

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />

      {/* HERO */}
      <section className="relative h-screen min-h-[640px] overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <img
            id="heroImg"
            src={img(IMG.hero, 1900)}
            alt="Pogled s rta na otvoreno more oko otoka Prvića"
            className="h-full w-full object-cover scale-[1.14] will-change-transform"
          />
          <div className="absolute inset-0" style={{ background: "var(--hero-vignette)" }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-glow)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
          <span className="text-label reveal block mb-5" style={{ color: "#79C1D6" }}>
            43°43′ N · 15°48′ E — Prvić Luka, otok Prvić
          </span>
          <h1
            className="font-display reveal max-w-[18ch] text-white"
            style={{ fontSize: "var(--hero-title-size)", lineHeight: "var(--hero-title-leading)" }}
          >
            Punta — na rtu gdje selo <em className="italic" style={{ color: "#79C1D6" }}>završava, a more počinje</em>.
          </h1>
          <p className="reveal mt-6 max-w-[46ch] text-[1.05rem]" style={{ color: "rgba(255,255,255,0.82)" }}>
            Restoran na samoj obali Prvić Luke, malog mjesta na otoku bez automobila kraj Šibenika. Stolovi uz vodu, otvoren horizont i dalmatinska kuhinja plodova mora.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#kuhinja"
              className="rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--terracotta)", color: "white" }}
            >
              Pogledaj kuhinju
            </a>
            <a
              href="#dodite"
              className="border-b pb-1 text-[0.9rem] transition-colors hover:text-[#79C1D6] text-white"
              style={{ borderColor: "rgba(255,255,255,0.4)" }}
            >
              Kako doći na otok →
            </a>
          </div>
        </div>
      </section>

      {/* ISLAND FACTS STRIP — honest, verified facts instead of invented review stats */}
      <div className="border-b" style={{ background: "var(--card)", borderColor: "var(--surface-line)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-8 text-center md:grid-cols-4">
          {ISLAND_FACTS.map((f) => (
            <div key={f.label}>
              <div className="font-display text-2xl md:text-3xl" style={{ color: "var(--foreground)" }}>
                {f.label}
              </div>
              <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>
                {f.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MANIFESTO / RT */}
      <section id="rt" className="py-28 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-label reveal block mb-6" style={{ color: "var(--azure)" }}>
            Ime govori samo za sebe
          </span>
          <p className="font-display reveal text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug" style={{ color: "var(--foreground)" }}>
            &ldquo;Punta&rdquo; znači rt — točka na kojoj se kopno sužava i predaje moru.{" "}
            <em className="italic" style={{ color: "var(--terracotta)" }}>
              Stolovi su tu postavljeni uz samu vodu
            </em>
            , tako blizu da je, kažu gosti, dojam kao da večerate u moru.
          </p>
          <div className="horizon-rule reveal mt-10 mx-auto max-w-xs" />
        </div>
      </section>

      {/* KUHINJA */}
      <section id="kuhinja" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-16 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--azure)" }}>
              Kuhinja
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Ono što gosti <em className="italic" style={{ color: "var(--terracotta)" }}>izdvajaju</em>
            </h2>
            <p className="mt-5 max-w-[56ch] mx-auto text-[0.98rem]" style={{ color: "var(--muted-foreground)" }}>
              Nemamo objavljen jelovnik pa ne izmišljamo cijene ni sastojke — prenosimo ono što se najčešće spominje
              u dojmovima gostiju: dalmatinska, moru okrenuta kuhinja, jednostavna i bez suvišnih ukrasa.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {DISHES.map((d, i) => (
              <div
                key={d.name}
                className={`reveal grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
                style={{ background: "var(--card)" }}
              >
                <div className="min-h-[260px] md:min-h-[320px] overflow-hidden">
                  <img src={img(d.image, 900)} alt={d.name} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-col justify-center p-9 md:p-12">
                  <div className="font-display text-2xl mb-3" style={{ color: "var(--foreground)" }}>
                    {d.name}
                  </div>
                  <p className="text-[0.95rem]" style={{ color: "var(--muted-foreground)" }}>
                    {d.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OTOK */}
      <section id="otok" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
          <div className="reveal h-[420px] md:h-[540px] overflow-hidden rounded-2xl">
            <img src={img(IMG.oliveBranch, 1000)} alt="Grana masline na otoku Prviću" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="text-label reveal block mb-5" style={{ color: "var(--azure)" }}>
              Otok Prvić
            </span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-6" style={{ color: "var(--foreground)" }}>
              Mali otok bez <em className="italic" style={{ color: "var(--terracotta)" }}>ceste za automobile</em>
            </h2>
            <p className="reveal mb-4 max-w-[48ch]" style={{ color: "var(--muted-foreground)" }}>
              Prvić Luka je jedno od dva naselja na otoku Prvić, nasuprot Šibenika. Otok je prekriven maslinama i
              vinogradima, a prema drugom naselju, Šepurinama, vodi staza duga oko kilometar — bez automobila, jer
              ih na otoku jednostavno nema.
            </p>
            <p className="reveal mb-4 max-w-[48ch]" style={{ color: "var(--muted-foreground)" }}>
              U Prvić Luci je pokopan Faust Vrančić, renesansni izumitelj i polihistor, po kojem je u selu nazvan i
              spomen-centar. Do otoka se dolazi putničkim brodom s linije koja povezuje Šibenik, Zlarin, Prvić Luku,
              Šepurine i Vodice.
            </p>
            <p className="reveal font-display italic text-lg" style={{ color: "var(--terracotta)" }}>
              — Prvić Luka, otok Prvić
            </p>
          </div>
        </div>
      </section>

      {/* GALERIJA */}
      <section id="galerija" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-14 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--azure)" }}>
              Galerija
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Rt, more i <em className="italic" style={{ color: "var(--terracotta)" }}>selo</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <figure
                key={g.src}
                className={`reveal overflow-hidden rounded-xl ${g.tall ? "row-span-2 h-[220px] md:h-full" : "h-[220px]"} ${
                  g.wide ? "col-span-2" : ""
                }`}
              >
                <img src={img(g.src, 700)} alt={g.alt} className="h-full w-full object-cover" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* DOĐITE */}
      <section id="dodite" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 overflow-hidden rounded-2xl md:grid-cols-2" style={{ background: "var(--background)" }}>
          <div className="p-9 md:p-14">
            <span className="text-label reveal block mb-5" style={{ color: "var(--azure)" }}>
              Kako doći
            </span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-8" style={{ color: "var(--foreground)" }}>
              Do rta se stiže <em className="italic" style={{ color: "var(--terracotta)" }}>morem</em>
            </h2>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--azure)" }}>
                Adresa
              </div>
              <p style={{ color: "var(--muted-foreground)" }}>Prvić Luka, otok Prvić, Hrvatska</p>
            </div>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--azure)" }}>
                Prijevoz
              </div>
              <p className="max-w-[42ch]" style={{ color: "var(--muted-foreground)" }}>
                Otok nema cestu za automobile — do Prvić Luke se dolazi putničkim brodom iz Šibenika ili Vodica.
                Restoran je uz samu rivu, blizu pristana.
              </p>
            </div>

            <div className="reveal mb-8">
              <div className="text-label mb-2" style={{ color: "var(--azure)" }}>
                Kontakt
              </div>
              <p className="max-w-[42ch]" style={{ color: "var(--muted-foreground)" }}>
                Ne raspolažemo potvrđenim telefonom ni e-mailom za ovaj restoran — najpouzdaniji izvor za
                trenutne informacije i poruke je Facebook stranica.
              </p>
              <a
                href="https://www.facebook.com/p/Restoran-Punta-Prvi%C4%87-Luka-100057436900148/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xl mt-2 inline-block"
                style={{ color: "var(--terracotta)" }}
              >
                Restoran Punta na Facebooku →
              </a>
            </div>

            <a
              href="#galerija"
              className="reveal inline-block rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium"
              style={{ background: "var(--terracotta)", color: "white" }}
            >
              Pogledaj galeriju
            </a>
          </div>
          <div className="reveal min-h-[360px]">
            <iframe
              src="https://maps.google.com/maps?q=Restoran+Punta+Prvi%C4%87+Luka&output=embed"
              loading="lazy"
              title="Restoran Punta — Prvić Luka"
              className="h-full w-full min-h-[360px] border-0"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-20 pb-9" style={{ background: "var(--marine)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl mb-4 text-white">
                Pun<span style={{ color: "#79C1D6" }}>t</span>a
              </div>
              <p className="max-w-[34ch] text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                Obiteljski vođen restoran na obali Prvić Luke, otok Prvić. Dalmatinska kuhinja plodova mora,
                stolovi uz more i pogled na otvoreni horizont.
              </p>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "#79C1D6" }}>
                Izbornik
              </h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                <a href="#kuhinja" className="hover:text-white">Kuhinja</a>
                <a href="#otok" className="hover:text-white">Otok Prvić</a>
                <a href="#galerija" className="hover:text-white">Galerija</a>
                <a href="#dodite" className="hover:text-white">Kako doći</a>
              </div>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "#79C1D6" }}>
                Kontakt
              </h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                <a
                  href="https://www.facebook.com/p/Restoran-Punta-Prvi%C4%87-Luka-100057436900148/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Facebook stranica
                </a>
                <p>Prvić Luka, otok Prvić, Hrvatska</p>
                <p className="font-mono-label text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                  43°43′ N · 15°48′ E
                </p>
              </div>
            </div>
          </div>
          <div
            className="flex flex-wrap justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.5)" }}
          >
            <span>© 2026 Restoran Punta · Prvić Luka</span>
            <span>Neslužbena stranica — sadržaj temeljen na javno dostupnim izvorima</span>
          </div>
        </div>
      </footer>
    </>
  );
}
