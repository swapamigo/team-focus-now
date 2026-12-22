import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, Play, X } from "lucide-react";
import "@/components/home/home.css";
import Seo from "@/components/Seo";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import WorkdayStrip from "@/components/home/WorkdayStrip";
import PilotForm from "@/components/home/PilotForm";
import EffectExplorer, { type Effect } from "@/components/home/EffectExplorer";
import FilmPlayer from "@/components/home/FilmPlayer";
import { DayGraphic, PrivacyGraphic, SickDaysChart } from "@/components/home/HomeGraphics";
import EmployeeAppPreview from "@/components/landing/EmployeeAppPreview";
import { useHomeText, type HomeKey } from "@/i18n/home";

const sources = [
  { label: "DAK-Gesundheit: Krankenstand im ersten Halbjahr 2026", href: "https://www.dak.de/presse/bundesthemen/gesundheitsreport/krankenstand-imersten-halbjahr-2026-leicht-gesunken_223354" },
  { label: "Kushlev & Dunn (2015): Checking email less frequently reduces stress. Computers in Human Behavior 43", href: "https://doi.org/10.1016/j.chb.2014.11.005" },
  { label: "Brailovskaia et al. (2024): Less smartphone and more physical activity for a better work satisfaction … Acta Psychologica 250", href: "https://doi.org/10.1016/j.actpsy.2024.104494" },
  { label: "Castelo et al. (2025): Blocking mobile internet on smartphones improves sustained attention, mental health, and subjective well-being. PNAS Nexus", href: "https://doi.org/10.1093/pnasnexus/pgaf017" },
  { label: "Przybylski & Weinstein (2013): Can you connect with me now? Journal of Social and Personal Relationships", href: "https://doi.org/10.1177/0265407512453827" },
  { label: "Roberts & David (2017): How boss phubbing undermines employee engagement. Computers in Human Behavior", href: "https://news.web.baylor.edu/news/story/2017/bosses-who-phone-snub-their-employees-risk-losing-trust-and-engagement-baylor" },
  { label: "Coworker phubbing during breaks and the psychosocial work environment (2025)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12423743" },
  { label: "Hunt, Marx, Lipson & Young (2018): No more FOMO. Journal of Social and Clinical Psychology 37(10)", href: "https://doi.org/10.1521/jscp.2018.37.10.751" },
  { label: "Dwyer, Kushlev & Dunn (2018): Smartphone use undermines enjoyment of face-to-face social interactions. Journal of Experimental Social Psychology 78", href: "https://doi.org/10.1016/j.jesp.2017.10.007" },
];

const effects: Effect[] = [
  { title: "e1Title", short: "e1Short", body: "e1Body", refs: [sources[1]] },
  { title: "e2Title", short: "e2Short", body: "e2Body", refs: [sources[2]] },
  { title: "e3Title", short: "e3Short", body: "e3Body", refs: [sources[3]] },
  { title: "e4Title", short: "e4Short", body: "e4Body", refs: [sources[4], sources[5], sources[6]] },
  { title: "e5Title", short: "e5Short", body: "e5Body", refs: [sources[7], sources[8]] },
];

function HomeHeader() {
  const { t } = useHomeText();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const links = <>
    <a href="#ablauf" onClick={() => setOpen(false)}>{t("navHow")}</a>
    <a href="#wirkung" onClick={() => setOpen(false)}>{t("navEffect")}</a>
    <a href="#datenschutz" onClick={() => setOpen(false)}>{t("navPrivacy")}</a>
    <Link to="/fuer-mitarbeitende" onClick={() => setOpen(false)}>{t("navEmployees")}</Link>
  </>;
  return <>
    <Link to="/fuer-mitarbeitende" className="poster-bar">{t("posterBar")}</Link>
    <header className="home-header">
      <Link to="/" aria-label="TeamFokus" className="home-brand"><Logo size={30} withWordmark /></Link>
      <nav className="home-nav" aria-label={t("menu")}>{links}</nav>
      <div className="home-header-actions">
        <LanguageSwitcher compact />
        <a href="#pilot" className="home-button home-button-small">{t("navCta")}</a>
        <button type="button" className="home-menu-toggle" aria-expanded={open} aria-controls="home-mobile-nav" aria-label={t("menu")} onClick={() => setOpen((o) => !o)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && <nav id="home-mobile-nav" className="home-mobile-nav" aria-label={t("menu")}>{links}<a href="#pilot" className="home-button" onClick={() => setOpen(false)}>{t("navCta")}</a></nav>}
    </header>
  </>;
}

export default function Home() {
  const { t } = useHomeText();
  const film = useRef<HTMLVideoElement>(null);
  const watchFilm = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    film.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    film.current?.play().catch(() => undefined);
  };
  const steps: [HomeKey, HomeKey][] = [["how1Title", "how1"], ["how2Title", "how2"], ["how3Title", "how3"], ["how4Title", "how4"]];
  const faq: [HomeKey, HomeKey][] = [["q1", "a1"], ["q2", "a2"], ["q3", "a3"], ["q4", "a4"], ["q5", "a5"], ["q6", "a6"]];

  return <div className="home">
    <Seo
      title={t("seoTitle")}
      description={t("seoDescription")}
      path="/"
      jsonLd={[
        { "@context": "https://schema.org", "@type": "Organization", name: "TeamFokus", url: "https://teamfokus.app", logo: "https://teamfokus.app/logo.png", email: "joel@teamfokus.app" },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) },
      ]}
    />
    <HomeHeader />

    <main>
      <section className="hero">
        <picture>
          <source media="(max-width: 760px)" srcSet="/images/home/hero-mobile.jpg" />
          <img src="/images/home/hero.jpg" alt={t("heroImageAlt")} width={1920} height={1080} fetchPriority="high" />
        </picture>
        <div className="hero-copy">
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroBody")}</p>
          <div className="hero-actions">
            <a href="#pilot" className="home-button">{t("heroCta")}</a>
            <button type="button" className="home-watch" onClick={watchFilm}><Play aria-hidden="true" />{t("heroDemo")}</button>
          </div>
          <ul className="hero-facts">
            <li>{t("heroFact1")}</li>
            <li>{t("heroFact2")}</li>
            <li>{t("heroFact3")}</li>
          </ul>
        </div>
      </section>

      <section className="band band-strip" aria-labelledby="strip-title">
        <div className="home-wrap strip-grid">
          <div>
            <h2 id="strip-title" className="display-m">{t("stripTitle")}</h2>
            <p className="lead">{t("stripBody")}</p>
          </div>
          <WorkdayStrip />
        </div>
      </section>

      <section className="band band-film" aria-labelledby="film-title">
        <div className="home-wrap">
          <h2 id="film-title" className="display-m">{t("filmTitle")}</h2>
          <FilmPlayer ref={film} />
        </div>
      </section>

      <section className="band" aria-labelledby="problem-title">
        <div className="home-wrap problem-grid">
          <div>
            <h2 id="problem-title" className="display-l">{t("problemTitle")}</h2>
            <p className="lead">{t("problemBody")}</p>
          </div>
          <SickDaysChart />
        </div>
      </section>

      <section id="wirkung" className="band band-fog" aria-labelledby="effect-title">
        <div className="home-wrap">
          <h2 id="effect-title" className="display-l">{t("effectTitle")}</h2>
          <EffectExplorer effects={effects} />
          <p className="effect-note">{t("effectNote")}</p>
        </div>
      </section>

      <section className="band" aria-labelledby="budget-title">
        <div className="home-wrap budget-grid">
          <div>
            <h2 id="budget-title" className="display-l">{t("budgetTitle")}</h2>
            <p className="lead">{t("budgetBody")}</p>
          </div>
          <img src="/images/home/focus.jpg" alt={t("imgFocusAlt")} width={1122} height={1402} loading="lazy" className="budget-photo" />
        </div>
        <div className="home-wrap"><DayGraphic /></div>
        <div className="home-wrap accordion budget-points">
          {([["budgetPoint1Title", "budgetPoint1"], ["budgetPoint2Title", "budgetPoint2"], ["budgetPoint3Title", "budgetPoint3"]] as const).map(([title, body]) =>
            <details key={title}><summary><span className="accordion-title">{t(title)}</span><ChevronDown aria-hidden="true" /></summary><p>{t(body)}</p></details>)}
        </div>
      </section>

      <section id="ablauf" className="band band-fog" aria-labelledby="how-title">
        <div className="home-wrap">
          <div className="how-grid">
            <div>
              <h2 id="how-title" className="display-l">{t("howTitle")}</h2>
              <ol className="steps">
                {steps.map(([title, body], i) => <li key={title}><span className="step-number" aria-hidden="true">{i + 1}</span><div><h3>{t(title)}</h3><p>{t(body)}</p></div></li>)}
              </ol>
              <div className="how-actions">
                <Link to="/demo/manager" className="home-button home-button-quiet">{t("demoManager")}</Link>
                <Link to="/demo/employee" className="home-link-button">{t("demoEmployee")}</Link>
              </div>
            </div>
            <figure className="how-phone">
              <EmployeeAppPreview />
              <figcaption>{t("appCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="datenschutz" className="band" aria-labelledby="privacy-title">
        <div className="home-wrap">
          <h2 id="privacy-title" className="display-l">{t("privacyTitle")}</h2>
          <PrivacyGraphic />
          <p className="privacy-links"><Link to="/datenschutz">{t("privacyMore")}</Link></p>
        </div>
      </section>

      <section id="pilot" className="band band-ink" aria-labelledby="pilot-title">
        <div className="home-wrap pilot-grid">
          <div>
            <h2 id="pilot-title" className="display-l">{t("pilotTitle")}</h2>
            <p className="lead">{t("pilotBody")}</p>
            <ol className="pilot-path">
              {([["pilotPoint1", "pilotText1"], ["pilotPoint2", "pilotText2"], ["pilotPoint3", "pilotText3"]] as const).map(([title, text]) =>
                <li key={title}><b>{t(title)}</b><span>{t(text)}</span></li>)}
            </ol>
            <p className="pilot-direct">{t("pilotDirect")} <a href="mailto:joel@teamfokus.app">joel@teamfokus.app</a></p>
          </div>
          <PilotForm />
        </div>
      </section>

      <section className="band" aria-labelledby="faq-title">
        <div className="home-wrap faq-grid">
          <h2 id="faq-title" className="display-m">{t("faqTitle")}</h2>
          <div className="faq">
            {faq.map(([q, a]) => <details key={q}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>

      <section className="band band-fog" aria-labelledby="bridge-title">
        <div className="home-wrap bridge">
          <img src="/images/home/evening.jpg" alt={t("imgEveningAlt")} width={1500} height={1000} loading="lazy" />
          <div>
            <h2 id="bridge-title" className="display-m">{t("employeeBridgeTitle")}</h2>
            <p className="lead">{t("employeeBridgeBody")}</p>
            <Link to="/fuer-mitarbeitende" className="home-button home-button-quiet">{t("employeeBridgeCta")}</Link>
          </div>
        </div>
      </section>

      <section className="home-wrap sources" aria-labelledby="sources-title">
        <details>
          <summary id="sources-title">{t("sourcesTitle")}</summary>
          <ol>{sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ol>
        </details>
      </section>
    </main>

    <footer className="home-footer">
      <div className="home-wrap home-footer-inner">
        <div><Logo size={28} withWordmark /><p>© {new Date().getFullYear()} Joel Schöppe</p></div>
        <nav aria-label="Footer">
          <Link to="/fuer-mitarbeitende">{t("navEmployees")}</Link>
          <Link to="/fuer-arbeitgeber">{t("footerBusinessCase")}</Link>
          <Link to="/datenschutz">{t("navPrivacy")}</Link>
          <Link to="/impressum">Impressum</Link>
          <a href="mailto:joel@teamfokus.app">joel@teamfokus.app</a>
        </nav>
      </div>
    </footer>
  </div>;
}
