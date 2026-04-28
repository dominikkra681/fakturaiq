import { WaitlistForm } from "@/components/WaitlistForm";

export default function HomePage() {
  return (
    <main className="relative z-10">
      {/* ═══ NAVBAR ═══ */}
      <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[color:var(--color-ink)]/70 border-b border-[color:var(--color-ink-line)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PillarLogo />
            <span className="font-[family-name:var(--font-display)] text-xl tracking-tight">
              Filar
            </span>
          </div>
          <div className="flex items-center gap-8 text-sm">
            <a href="#problem" className="hidden md:inline text-[color:var(--color-paper-soft)] hover:text-[color:var(--color-amber)] transition-colors">
              Problem
            </a>
            <a href="#funkcje" className="hidden md:inline text-[color:var(--color-paper-soft)] hover:text-[color:var(--color-amber)] transition-colors">
              Funkcje
            </a>
            <a href="#cennik" className="hidden md:inline text-[color:var(--color-paper-soft)] hover:text-[color:var(--color-amber)] transition-colors">
              Cennik
            </a>
            <a
              href="#waitlist"
              className="px-4 py-2 bg-[color:var(--color-amber)] text-[color:var(--color-ink)] font-medium rounded hover:bg-[color:var(--color-amber-bright)] transition-colors"
            >
              Zapisz się
            </a>
          </div>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="pt-40 pb-32 px-6 max-w-7xl mx-auto relative">
        {/* Górny pasek meta — jak nagłówek gazety */}
        <div className="rise flex items-center gap-4 mb-12 text-xs uppercase tracking-[0.2em] text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)]">
          <span className="w-8 h-px bg-[color:var(--color-amber)]" />
          <span>Edycja 01 — Kwiecień 2026</span>
          <span className="text-[color:var(--color-ink-line)]">·</span>
          <span className="text-[color:var(--color-amber)]">Wczesny dostęp</span>
        </div>

        <h1 className="rise font-[family-name:var(--font-display)] text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-tight mb-8" style={{ animationDelay: "0.1s" }}>
          Inteligentna<br />
          warstwa nad <em className="text-[color:var(--color-amber)] not-italic">KSeF.</em>
        </h1>

        <div className="rise grid md:grid-cols-12 gap-8 mb-16" style={{ animationDelay: "0.2s" }}>
          <div className="md:col-span-7">
            <p className="text-xl md:text-2xl text-[color:var(--color-paper-soft)] leading-relaxed font-light">
              2,8 miliona polskich firm wystawia faktury w KSeF.{" "}
              <span className="text-[color:var(--color-paper)]">Filar mówi Ci, co te dane oznaczają</span>
              {" "}— alerty, terminy, kontrahenci, cash flow. Bez zmiany programu do faktur.
            </p>
          </div>
          <div className="md:col-span-5 md:pl-8 md:border-l border-[color:var(--color-ink-line)] flex flex-col justify-end">
            <p className="text-sm text-[color:var(--color-paper-muted)] mb-2 font-[family-name:var(--font-mono)] uppercase tracking-wider">
              Status
            </p>
            <p className="text-base text-[color:var(--color-paper-soft)]">
              Budujemy. Zapisz się na listę oczekujących, by dostać wczesny dostęp i 30% rabatu na pierwsze 6 miesięcy.
            </p>
          </div>
        </div>

        <div className="rise flex flex-wrap items-center gap-6" style={{ animationDelay: "0.3s" }}>
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-[color:var(--color-paper)] text-[color:var(--color-ink)] font-medium rounded-sm hover:bg-[color:var(--color-amber-bright)] transition-colors"
          >
            Zapisz się na wczesny dostęp
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M1 8h14m0 0L9 2m6 6l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
          </a>
          <a href="#funkcje" className="text-sm text-[color:var(--color-paper-soft)] underline decoration-[color:var(--color-ink-line)] underline-offset-4 hover:decoration-[color:var(--color-amber)] transition-colors">
            Zobacz, jak to działa
          </a>
        </div>

        {/* Dolny pasek — wskaźniki, jak na gazetowej okładce */}
        <div className="rise mt-32 grid grid-cols-2 md:grid-cols-4 gap-px bg-[color:var(--color-ink-line)]" style={{ animationDelay: "0.5s" }}>
          {[
            { label: "Firm w KSeF", value: "2,8 mln", note: "Od 1 kwietnia 2026" },
            { label: "Wystawionych faktur", value: "135 mln", note: "I rośnie codziennie" },
            { label: "Start sankcji KKS", value: "1 sty 2027", note: "Naturalny driver" },
            { label: "Programów analitycznych", value: "0", note: "Aż do dziś" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[color:var(--color-ink)] p-6">
              <div className="text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] mb-3 font-[family-name:var(--font-mono)]">
                {stat.label}
              </div>
              <div className="font-[family-name:var(--font-display)] text-4xl mb-2">{stat.value}</div>
              <div className="text-xs text-[color:var(--color-paper-soft)]">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PROBLEM ═══ */}
      <section id="problem" className="py-32 px-6 border-t border-[color:var(--color-ink-line)]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="01" label="Problem" />

          <div className="grid md:grid-cols-12 gap-8 mt-12">
            <h2 className="md:col-span-5 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[1.05] tracking-tight">
              Wystawiasz faktury.<br />
              Ale <em className="text-[color:var(--color-amber)] not-italic">nie wiesz</em>,
              co te dane mówią.
            </h2>

            <div className="md:col-span-7 md:pl-8 md:border-l border-[color:var(--color-ink-line)] space-y-6">
              <p className="text-lg text-[color:var(--color-paper-soft)] leading-relaxed">
                Twój program do faktur kończy pracę w momencie wysłania dokumentu. KSeF zbiera ustrukturyzowane dane XML — kto, ile, kiedy, na jakich warunkach. Te dane <span className="text-[color:var(--color-paper)]">są kopalnią złota</span>. I leżą odłogiem.
              </p>
              <ul className="space-y-4 text-base text-[color:var(--color-paper-soft)]">
                <ProblemPoint stat="50%" text="przedsiębiorców odczuwa niepewność związaną z KSeF (badanie iFirma 2026)." />
                <ProblemPoint stat="56%" text="firm chciałoby przesunąć termin wdrożenia — brak poczucia kontroli." />
                <ProblemPoint stat="∞" text="rozbieżności między KSeF a JPK_VAT — i każda jedna może oznaczać sankcje." />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ROZWIĄZANIE ═══ */}
      <section className="py-32 px-6 border-t border-[color:var(--color-ink-line)] bg-[color:var(--color-ink-soft)]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="02" label="Rozwiązanie" />

          <div className="grid md:grid-cols-12 gap-8 mt-12 items-start">
            <h2 className="md:col-span-5 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[1.05] tracking-tight md:sticky md:top-32">
              Filar nie zastępuje<br />
              <em className="text-[color:var(--color-amber)] not-italic">niczego.</em>
              <br />Działa obok.
            </h2>

            <div className="md:col-span-7 md:pl-8 md:border-l border-[color:var(--color-ink-line)] space-y-8">
              <p className="text-lg text-[color:var(--color-paper-soft)] leading-relaxed">
                Tak jak Grammarly działa obok edytora tekstu, Filar działa obok Twojego programu do faktur. Łączy się bezpośrednio z API KSeF — w trybie tylko do odczytu — i buduje nad Twoimi danymi warstwę inteligencji.
              </p>

              <div className="space-y-px">
                <ArchRow label="Twój program (inFakt, wFirma, Comarch...)" muted />
                <ArchRow label="↓ wysyła faktury" tiny />
                <ArchRow label="KSeF — Krajowy System e-Faktur" muted />
                <ArchRow label="↓ Filar czyta dane" tiny accent />
                <ArchRow label="Filar — Twoja warstwa analityczna" highlight />
              </div>

              <p className="text-base text-[color:var(--color-paper-soft)] leading-relaxed">
                Onboarding zajmuje 2 minuty. Logujesz się do KSeF Profilem Zaufanym, generujesz token z uprawnieniem tylko do odczytu, wklejasz go u nas. Tyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FUNKCJE — TRZY WARSTWY ═══ */}
      <section id="funkcje" className="py-32 px-6 border-t border-[color:var(--color-ink-line)]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="03" label="Trzy warstwy. Trzy plany." />

          <h2 className="mt-12 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[1.05] tracking-tight max-w-4xl">
            Od <em className="text-[color:var(--color-amber)] not-italic">spokoju ducha</em> przez kontrolę aż po doradcę AI.
          </h2>

          <div className="grid md:grid-cols-3 gap-px bg-[color:var(--color-ink-line)] mt-16">
            <FeatureColumn
              tier="I."
              name="Strażnik"
              tagline="Spokój ducha."
              description="Wiesz, że nic Ci nie umknie."
              features={[
                "Alert w sekundę po pojawieniu się faktury w KSeF",
                "Automatyczna weryfikacja Białej Listy VAT",
                "Monitoring terminów płatności",
                "Detekcja korekt od kontrahentów",
                "Raport tygodniowy na email",
              ]}
              price="39 zł / mies."
            />
            <FeatureColumn
              tier="II."
              name="Analityk"
              tagline="Pełna kontrola."
              description="Dashboard, cash flow, trendy."
              features={[
                "Wszystko z planu Strażnik",
                "Dashboard cash flow w czasie rzeczywistym",
                "Ranking kontrahentów (top klienci, problematyczni)",
                "Detekcja anomalii i nietypowych kwot",
                "Cross-check danych z JPK_VAT",
                "Eksport CSV/XLSX dla księgowej",
              ]}
              price="99 zł / mies."
              featured
            />
            <FeatureColumn
              tier="III."
              name="Doradca"
              tagline="Asystent AI."
              description="Rozmowa z Twoimi finansami."
              features={[
                "Wszystko z planu Analityk",
                "Chatbot finansowy (pytania po polsku)",
                "Auto-kategoryzacja wydatków przez AI",
                "Raporty AI z flagami na ryzyko",
                "Ostrzeganie podatkowe (progi VAT, limit ryczałtu)",
                "Sugestie optymalizacji wydatków",
              ]}
              price="249 zł / mies."
            />
          </div>
        </div>
      </section>

      {/* ═══ CENNIK ═══ */}
      <section id="cennik" className="py-32 px-6 border-t border-[color:var(--color-ink-line)] bg-[color:var(--color-ink-soft)]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="04" label="Cennik" />

          <div className="grid md:grid-cols-12 gap-8 mt-12">
            <div className="md:col-span-5">
              <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[1.05] tracking-tight">
                Zacznij <em className="text-[color:var(--color-amber)] not-italic">za darmo.</em>
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-paper-soft)] leading-relaxed">
                Plan darmowy obejmuje alerty o nowych fakturach i weryfikację Białej Listy do 20 faktur miesięcznie. Bez karty kredytowej. Upgrade kiedy zechcesz.
              </p>
            </div>

            <div className="md:col-span-7">
              <table className="w-full border border-[color:var(--color-ink-line)]">
                <thead>
                  <tr className="border-b border-[color:var(--color-ink-line)]">
                    <th className="text-left p-4 text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)] font-normal">Plan</th>
                    <th className="text-right p-4 text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)] font-normal">Cena / mies.</th>
                    <th className="text-right p-4 text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)] font-normal">Limit faktur</th>
                  </tr>
                </thead>
                <tbody>
                  <PriceRow plan="Darmowy" price="0 zł" limit="20 / mies." />
                  <PriceRow plan="Strażnik" price="39 zł" limit="200 / mies." />
                  <PriceRow plan="Analityk" price="99 zł" limit="1000 / mies." />
                  <PriceRow plan="Doradca AI" price="249 zł" limit="bez limitu" />
                </tbody>
              </table>

              <div className="mt-6 text-sm text-[color:var(--color-paper-muted)]">
                <span className="font-[family-name:var(--font-mono)] text-[color:var(--color-amber)]">B2B —</span>{" "}
                Oddzielne plany dla biur rachunkowych: 199–449 zł/mies. (do 20–100 firm).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-32 px-6 border-t border-[color:var(--color-ink-line)]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="05" label="Częste pytania" />

          <h2 className="mt-12 mb-16 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[1.05] tracking-tight">
            To, co najbardziej <em className="text-[color:var(--color-amber)] not-italic">Cię niepokoi.</em>
          </h2>

          <div className="space-y-px bg-[color:var(--color-ink-line)]">
            <FaqItem
              q="Czy Filar zastąpi mój program do faktur?"
              a="Nie. Filar to warstwa analityczna nad KSeF, nie program do fakturowania. Wystawiasz faktury dalej w swoim ulubionym programie (inFakt, wFirma, Comarch, iFirma — czymkolwiek). Filar tylko czyta dane z KSeF i mówi Ci, co się dzieje."
            />
            <FaqItem
              q="Czy moje dane są bezpieczne?"
              a="Tak. Token KSeF jest szyfrowany AES-256 w bazie danych. Hosting w Unii Europejskiej (zgodność z RODO). Połączenie z KSeF wyłącznie HTTPS. Token ma uprawnienia tylko do odczytu — Filar nie może niczego wystawić ani zmienić w Twoim imieniu."
            />
            <FaqItem
              q="Ile zajmuje konfiguracja?"
              a="Około 2 minuty. Logujesz się do KSeF przez Profil Zaufany lub podpis kwalifikowany, generujesz token z uprawnieniem do odczytu, wklejasz go w Filar. Dalej już my robimy całą robotę — pobieramy faktury co 15 minut i analizujemy je za Ciebie."
            />
            <FaqItem
              q="Co, jeśli używam KSeF tylko sporadycznie?"
              a="Plan darmowy (do 20 faktur miesięcznie) jest stworzony dla Ciebie. Dostajesz alerty o nowych fakturach i automatyczną weryfikację Białej Listy. Tyle, ile potrzeba, by spać spokojnie."
            />
            <FaqItem
              q="Kiedy Filar startuje?"
              a="Beta: lato 2026. Pełna premiera: Q3 2026 — z wyprzedzeniem przed startem sankcji KKS w styczniu 2027. Zapisz się na listę oczekujących, by dostać wczesny dostęp i zniżkę."
            />
          </div>
        </div>
      </section>

      {/* ═══ WAITLIST ═══ */}
      <section id="waitlist" className="py-32 px-6 border-t border-[color:var(--color-ink-line)] bg-[color:var(--color-ink-soft)] relative overflow-hidden">
        {/* Tło dekoracyjne */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <div className="font-[family-name:var(--font-display)] text-[40rem] leading-none -mt-32 -mr-32 text-right text-[color:var(--color-amber)]">
            Filar.
          </div>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <SectionHeader number="06" label="Zapisz się na wczesny dostęp" />

          <h2 className="mt-12 font-[family-name:var(--font-display)] text-5xl md:text-7xl leading-[1.05] tracking-tight">
            Bądź pierwszy.<br />
            <em className="text-[color:var(--color-amber)] not-italic">30% taniej</em> przez pół roku.
          </h2>

          <p className="mt-8 text-lg text-[color:var(--color-paper-soft)] leading-relaxed max-w-xl">
            Pierwsze 100 osób dostaje wczesny dostęp do bety oraz 30% zniżki na pierwsze 6 miesięcy każdego płatnego planu.
          </p>

          <div className="mt-12">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-16 px-6 border-t border-[color:var(--color-ink-line)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <PillarLogo />
                <span className="font-[family-name:var(--font-display)] text-xl tracking-tight">Filar</span>
              </div>
              <p className="text-sm text-[color:var(--color-paper-muted)] max-w-md">
                Inteligentna warstwa analityczna nad Krajowym Systemem e-Faktur.<br />
                Niezależny projekt. Budowany w Polsce, dla polskich firm.
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-2 text-xs text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)] uppercase tracking-wider">
              <span>© 2026 Filar</span>
              <span>Wersja waitlist · 0.1</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ═══════════════════════════════════════════════════
   KOMPONENTY POMOCNICZE
   ═══════════════════════════════════════════════════ */

function PillarLogo() {
  return (
    <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden>
      {/* Stylizowana kolumna — minimalistyczny filar */}
      <rect x="2" y="2" width="20" height="3" fill="var(--color-amber)" />
      <rect x="6" y="6" width="12" height="18" fill="var(--color-paper)" />
      <rect x="2" y="24" width="20" height="3" fill="var(--color-amber)" />
    </svg>
  );
}

function SectionHeader({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)]">
      <span className="text-[color:var(--color-amber)]">§ {number}</span>
      <span className="w-12 h-px bg-[color:var(--color-ink-line)]" />
      <span>{label}</span>
    </div>
  );
}

function ProblemPoint({ stat, text }: { stat: string; text: string }) {
  return (
    <li className="flex items-baseline gap-6 pb-4 border-b border-[color:var(--color-ink-line)]">
      <span className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--color-amber)] shrink-0 w-16">
        {stat}
      </span>
      <span>{text}</span>
    </li>
  );
}

function ArchRow({
  label,
  highlight = false,
  muted = false,
  tiny = false,
  accent = false,
}: {
  label: string;
  highlight?: boolean;
  muted?: boolean;
  tiny?: boolean;
  accent?: boolean;
}) {
  if (tiny) {
    return (
      <div className={`py-2 px-4 text-center text-xs font-[family-name:var(--font-mono)] ${accent ? "text-[color:var(--color-amber)]" : "text-[color:var(--color-paper-muted)]"}`}>
        {label}
      </div>
    );
  }

  return (
    <div
      className={`p-4 font-[family-name:var(--font-mono)] text-sm ${
        highlight
          ? "bg-[color:var(--color-amber)] text-[color:var(--color-ink)] font-medium"
          : muted
          ? "bg-[color:var(--color-ink)] text-[color:var(--color-paper-soft)] border border-[color:var(--color-ink-line)]"
          : ""
      }`}
    >
      {label}
    </div>
  );
}

function FeatureColumn({
  tier,
  name,
  tagline,
  description,
  features,
  price,
  featured = false,
}: {
  tier: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  price: string;
  featured?: boolean;
}) {
  return (
    <div className={`p-8 ${featured ? "bg-[color:var(--color-ink-soft)]" : "bg-[color:var(--color-ink)]"} relative`}>
      {featured && (
        <div className="absolute top-4 right-4 text-[10px] uppercase tracking-wider text-[color:var(--color-amber)] font-[family-name:var(--font-mono)]">
          Najpopularniejszy
        </div>
      )}
      <div className="font-[family-name:var(--font-display)] text-5xl text-[color:var(--color-amber)] mb-2">
        {tier}
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-3xl mb-2">{name}</h3>
      <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] mb-1">
        {tagline}
      </div>
      <div className="text-base text-[color:var(--color-paper-soft)] mb-6">{description}</div>

      <ul className="space-y-3 mb-8 min-h-[280px]">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-[color:var(--color-paper-soft)] leading-relaxed">
            <span className="text-[color:var(--color-amber)] shrink-0 mt-1">→</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="pt-6 border-t border-[color:var(--color-ink-line)]">
        <div className="font-[family-name:var(--font-display)] text-2xl">{price}</div>
      </div>
    </div>
  );
}

function PriceRow({ plan, price, limit }: { plan: string; price: string; limit: string }) {
  return (
    <tr className="border-b border-[color:var(--color-ink-line)] last:border-b-0">
      <td className="p-4 text-base">{plan}</td>
      <td className="p-4 text-right font-[family-name:var(--font-mono)] text-base text-[color:var(--color-amber)]">
        {price}
      </td>
      <td className="p-4 text-right font-[family-name:var(--font-mono)] text-sm text-[color:var(--color-paper-soft)]">
        {limit}
      </td>
    </tr>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group bg-[color:var(--color-ink)] [&_summary::-webkit-details-marker]:hidden">
      <summary className="cursor-pointer p-6 flex items-start justify-between gap-6 list-none hover:bg-[color:var(--color-ink-soft)] transition-colors">
        <span className="font-[family-name:var(--font-display)] text-xl md:text-2xl tracking-tight pr-4">
          {q}
        </span>
        <span className="text-[color:var(--color-amber)] text-2xl shrink-0 transition-transform group-open:rotate-45 mt-1">
          +
        </span>
      </summary>
      <div className="px-6 pb-6 text-base text-[color:var(--color-paper-soft)] leading-relaxed max-w-3xl">
        {a}
      </div>
    </details>
  );
}
