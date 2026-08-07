import LanguageToggle from "@/components/LanguageToggle";
import type { Language, LocaleCopy } from "@/lib/copy";

const BRAND_LOGO =
  "https://raw.githubusercontent.com/xolosArmy/RMZWallet/main/src/assets/brand/tonalli-wallet-logo-official.webp";

export default function LandingContent({
  strings,
  lang,
}: {
  strings: LocaleCopy;
  lang: Language;
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-obsidian text-copal">
      <header className="sticky top-0 z-50 border-b border-line/60 bg-obsidian/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <a href={`/${lang}`} className="shrink-0" aria-label="Tonalli Wallet">
            <img
              src={BRAND_LOGO}
              alt="Tonalli Wallet"
              className="h-auto w-[120px] rounded-sm"
            />
          </a>

          <nav className="hidden items-center gap-7 text-sm text-ash lg:flex">
            <a className="transition hover:text-copal" href="#features">
              {strings.navFeatures}
            </a>
            <a className="transition hover:text-copal" href="#security">
              {strings.navSecurity}
            </a>
            <a
              className="transition hover:text-copal"
              href="https://github.com/xolosArmy/RMZWallet"
              target="_blank"
              rel="noreferrer"
            >
              {strings.navSource}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle currentLang={lang} />
            <a
              href="https://app.tonalli.cash"
              className="hidden rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-solar sm:inline-flex"
            >
              {strings.ctaOpenWallet}
            </a>
          </div>
        </div>
      </header>

      <section className="relative isolate">
        <div className="solar-field" aria-hidden="true" />
        <div className="grid-pattern" aria-hidden="true" />

        <div className="mx-auto grid min-h-[820px] max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:py-28">
          <div className="relative z-10 max-w-3xl animate-fade-up">
            <p className="eyebrow">{strings.heroEyebrow}</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-turquoise/25 bg-turquoise/5 px-3.5 py-2 text-xs font-medium text-turquoise">
              <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
              {strings.badgeText}
            </div>

            <h1 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-copal sm:text-6xl lg:text-7xl">
              {strings.heroTitle}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-copal/72 sm:text-lg sm:leading-8">
              {strings.heroDescription}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://app.tonalli.cash"
                className="rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:bg-solar"
              >
                {strings.ctaOpenWallet}
              </a>
              <a
                href="https://github.com/xolosArmy/RMZWallet"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line bg-xolo/60 px-6 py-3.5 text-sm font-semibold text-copal transition hover:border-turquoise/50 hover:text-turquoise"
              >
                {strings.ctaSource}
              </a>
            </div>

            <div id="security" className="mt-12 max-w-2xl border-l-2 border-gold pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {strings.securityKicker}
              </p>
              <p className="mt-2 text-sm leading-6 text-ash">{strings.security}</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl animate-fade-in lg:justify-self-end">
            <div className="absolute inset-10 rounded-full bg-gold/10 blur-[90px]" aria-hidden="true" />
            <div className="brand-orbit" aria-hidden="true">
              <span className="orbit-node orbit-node-a" />
              <span className="orbit-node orbit-node-b" />
              <span className="orbit-node orbit-node-c" />
            </div>
            <div className="relative border border-line/70 bg-xolo/55 p-5 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-line/70 pb-4 text-[11px] uppercase tracking-[0.18em] text-ash">
                <span>Tonalli Wallet</span>
                <span className="text-turquoise">● on-chain</span>
              </div>
              <img
                src={BRAND_LOGO}
                alt="Tonalli Wallet — official brand mark"
                className="mx-auto h-auto w-full max-w-[430px]"
              />
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line/70 pt-5 text-center text-[10px] uppercase tracking-[0.14em] text-ash sm:text-xs">
                <span>XEC</span>
                <span className="text-gold">RMZ</span>
                <span className="text-turquoise">.xec</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-line/60 bg-copal py-24 text-obsidian sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold-dark">{strings.sectionEyebrow}</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {strings.sectionTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-obsidian/65">
              {strings.sectionIntro}
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {strings.features.map((feature, index) => (
              <article key={feature.title} className="group min-h-[260px] bg-copal p-6 transition hover:bg-white sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-turquoise-dark">
                    {feature.eyebrow}
                  </p>
                  <span className="font-mono text-[11px] text-obsidian/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-10 h-px w-10 bg-gold transition-all group-hover:w-16" />
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-obsidian/65">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">{strings.principlesEyebrow}</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {strings.principlesTitle}
            </h2>
          </div>

          <div className="divide-y divide-line/70 border-y border-line/70">
            {strings.principles.map((principle, index) => (
              <article key={principle.title} className="grid gap-4 py-7 sm:grid-cols-[72px_1fr]">
                <span className="font-mono text-xs text-gold">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-copal">{principle.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-ash">{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line/60 bg-xolo py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-turquoise">{strings.connectEyebrow}</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {strings.connectTitle}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ash">{strings.connectDescription}</p>
          </div>

          <div className="border border-line bg-obsidian/60 p-6 sm:p-8">
            <div className="mb-7 flex items-center gap-3 text-sm font-semibold text-copal">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-turquoise/35 text-turquoise">↗</span>
              WalletConnect v2 + Tonalli Connect
            </div>
            <ul className="space-y-4">
              {strings.connectItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-ash">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-copal py-20 text-obsidian">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 border border-black/10 bg-white p-7 sm:p-9 lg:grid-cols-[240px_1fr]">
            <div>
              <span className="inline-flex border border-amber-700/25 bg-amber-700/5 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-amber-800">
                {strings.experimentalLabel}
              </span>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">{strings.experimentalTitle}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-obsidian/65">
                {strings.experimentalDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-obsidian py-28 text-center sm:py-32">
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15 shadow-[0_0_120px_rgba(201,158,68,0.12)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <p className="eyebrow justify-center">{strings.finalEyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            {strings.finalTitle}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-ash">
            {strings.finalDescription}
          </p>
          <a
            href="https://app.tonalli.cash"
            className="mt-9 inline-flex rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:bg-solar"
          >
            {strings.ctaOpenWallet}
          </a>
        </div>
      </section>

      <footer className="border-t border-line/60 bg-obsidian">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 text-sm sm:px-8 md:grid-cols-[1fr_auto_auto]">
          <div className="max-w-sm">
            <img src={BRAND_LOGO} alt="Tonalli Wallet" className="h-auto w-[120px]" />
            <p className="mt-4 text-ash">{strings.navTagline}</p>
            <p className="mt-2 text-xs text-gold">{strings.footerNetwork}</p>
          </div>

          <div>
            <p className="font-semibold text-copal">{strings.footerProduct}</p>
            <div className="mt-4 flex flex-col gap-3 text-ash">
              <a href="https://app.tonalli.cash" className="hover:text-copal">{strings.footerWallet}</a>
              <a href="https://docs.tonalli.cash" className="hover:text-copal">{strings.footerDocs}</a>
              <a href="https://github.com/xolosArmy/RMZWallet" className="hover:text-copal">{strings.footerSource}</a>
            </div>
          </div>

          <div>
            <p className="font-semibold text-copal">{strings.footerCommunity}</p>
            <div className="mt-4 flex flex-col gap-3 text-ash">
              <a href="https://x.com/tonalliwallet" className="hover:text-copal">X · @tonalliwallet</a>
              <a href="https://github.com/xolosArmy" className="hover:text-copal">GitHub · xolosArmy</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
