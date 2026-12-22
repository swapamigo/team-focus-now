import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, Menu, Minus, X } from "lucide-react";
import "@/components/home/home.css";
import Seo from "@/components/Seo";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import WorkdayStrip from "@/components/home/WorkdayStrip";
import PilotForm from "@/components/home/PilotForm";
import EmployeeAppPreview from "@/components/landing/EmployeeAppPreview";
import { useHomeText, type HomeKey } from "@/i18n/home";

// Set to true once /images/home/team.jpg and /images/home/evening.jpg exist.
const EXTRA_IMAGES = true;

const sources = [
  { label: "DAK-Gesundheit: Krankenstand im ersten Halbjahr 2026", href: "https://www.dak.de/presse/bundesthemen/gesundheitsreport" },
  { label: "Gimpel, Lanzl, Manner-Romberg & Nüske (2018): Digitaler Stress in Deutschland. Hans-Böckler-Stiftung", href: "https://www.boeckler.de/fpdf/HBS-007024/p_fofoe_WP_101_2018.pdf" },
  { label: "Kushlev & Dunn (2015): Checking email less frequently reduces stress. Computers in Human Behavior 43", href: "https://doi.org/10.1016/j.chb.2014.11.005" },
  { label: "Brailovskaia et al. (2024): Less smartphone and more physical activity for a better work satisfaction … Acta Psychologica 250", href: "https://doi.org/10.1016/j.actpsy.2024.104494" },
  { label: "Castelo et al. (2025): Blocking mobile internet on smartphones improves sustained attention, mental health, and subjective well-being. PNAS Nexus", href: "https://doi.org/10.1093/pnasnexus/pgaf017" },
  { label: "Przybylski & Weinstein (2013): Can you connect with me now? Journal of Social and Personal Relationships", href: "https://doi.org/10.1177/0265407512453827" },
  { label: "Roberts & David (2017): How boss phubbing undermines employee engagement. Computers in Human Behavior", href: "https://news.web.baylor.edu/news/story/2017/bosses-who-phone-snub-their-employees-risk-losing-trust-and-engagement-baylor" },
  { label: "Coworker phubbing during breaks and the psychosocial work environment (2025)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12423743" },
  { label: "Hunt, Marx, Lipson & Young (2018): No more FOMO. Journal of Social and Clinical Psychology 37(10)", href: "https://doi.org/10.1521/jscp.2018.37.10.751" },
  { label: "Dwyer, Kushlev & Dunn (2018): Smartphone use undermines enjoyment of face-to-face social interactions. Journal of Experimental Social Psychology 78", href: "https://doi.org/10.1016/j.jesp.2017.10.007" },
];

const effects: { title: HomeKey; short: HomeKey; body: HomeKey; refs: number[] }[] = [
  { title: "e1Title", short: "e1Short", body: "e1Body", refs: [2] },
  { title: "e2Title", short: "e2Short", body: "e2Body", refs: [3] },
  { title: "e3Title", short: "e3Short", body: "e3Body", refs: [4] },
  { title: "e4Title", short: "e4Short", body: "e4Body", refs: [5, 6, 7] },
  { title: "e5Title", short: "e5Short", body: "e5Body", refs: [8, 9] },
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
            <Link to="/demo/manager" className="home-link-button">{t("heroDemo")}</Link>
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

      <section className="band" aria-labelledby="problem-title">
        <div className="home-wrap problem-grid">
          <div>
            <h2 id="problem-title" className="display-l">{t("problemTitle")}</h2>
            <p className="lead">{t("problemBody")}</p>
          </div>
          <dl className="problem-stats">
            <div><dt>{t("problemStat1Label")}</dt><dd>{t("problemStat1")}</dd></div>
            <div><dt>{t("problemStat2Label")}</dt><dd>{t("problemStat2")}</dd></div>
          </dl>
        </div>
      </section>

      <section id="wirkung" className="band band-fog" aria-labelledby="effect-title">
        <div className="home-wrap">
          <div className="section-head">
            <h2 id="effect-title" className="display-l">{t("effectTitle")}</h2>
            <p className="lead">{t("effectIntro")}</p>
          </div>
          <div className="effects">
            <figure className="effect-photo effect-photo-a">
              <img src="/images/home/focus.jpg" alt={t("imgFocusAlt")} width={1122} height={1402} loading="lazy" />
            </figure>
            <ol className="effect-list">
              {effects.map((effect) => <EffectItem key={effect.title} {...effect} />)}
            </ol>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="budget-title">
        <div className="home-wrap budget-grid">
          <div>
            <h2 id="budget-title" className="display-l">{t("budgetTitle")}</h2>
            <p className="lead">{t("budgetBody")}</p>
            <table className="compare">
              <thead><tr><th scope="col"><span className="sr-only">{t("budgetRow1")}</span></th><th scope="col">{t("budgetColA")}</th><th scope="col">{t("budgetColB")}</th></tr></thead>
              <tbody>
                {([["budgetRow1", "budgetRow1A", "budgetRow1B"], ["budgetRow2", "budgetRow2A", "budgetRow2B"], ["budgetRow3", "budgetRow3A", "budgetRow3B"]] as const).map(([row, a, b]) =>
                  <tr key={row}><th scope="row">{t(row)}</th><td>{t(a)}</td><td>{t(b)}</td></tr>)}
              </tbody>
            </table>
            <p className="compare-note">{t("budgetNote")}</p>
          </div>
          <div className="budget-side">
            {EXTRA_IMAGES && <img src="/images/home/team.jpg" alt={t("imgTeamAlt")} width={1500} height={1000} loading="lazy" className="budget-photo" />}
            <div className="accordion">
              {([["budgetPoint1Title", "budgetPoint1"], ["budgetPoint2Title", "budgetPoint2"], ["budgetPoint3Title", "budgetPoint3"]] as const).map(([title, body]) =>
                <details key={title}><summary><span className="accordion-title">{t(title)}</span><ChevronDown aria-hidden="true" /></summary><p>{t(body)}</p></details>)}
            </div>
          </div>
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
        <div className="home-wrap privacy-grid">
          <div>
            <h2 id="privacy-title" className="display-l">{t("privacyTitle")}</h2>
            <p className="lead">{t("privacyBody")}</p>
            <p className="privacy-links"><Link to="/fuer-betriebsrat">{t("privacyCouncil")}</Link><Link to="/datenschutz">{t("privacyMore")}</Link></p>
          </div>
          <div className="privacy-lists">
            <div>
              <h3>{t("privacyNever")}</h3>
              <ul className="never">{(["never1", "never2", "never3", "never4"] as const).map((k) => <li key={k}><Minus aria-hidden="true" />{t(k)}</li>)}</ul>
            </div>
            <div>
              <h3>{t("privacySee")}</h3>
              <ul className="see">{(["see1", "see2", "see3"] as const).map((k) => <li key={k}><Check aria-hidden="true" />{t(k)}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="pilot" className="band band-ink" aria-labelledby="pilot-title">
        <div className="home-wrap pilot-grid">
          <div>
            <h2 id="pilot-title" className="display-l">{t("pilotTitle")}</h2>
            <p className="lead">{t("pilotBody")}</p>
            <ul className="pilot-points">
              {(["pilotPoint1", "pilotPoint2", "pilotPoint3"] as const).map((k) => <li key={k}><Check aria-hidden="true" />{t(k)}</li>)}
            </ul>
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
          {EXTRA_IMAGES && <img src="/images/home/evening.jpg" alt={t("imgEveningAlt")} width={1500} height={1000} loading="lazy" />}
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
          <Link to="/fuer-betriebsrat">{t("privacyCouncil")}</Link>
          <Link to="/datenschutz">{t("navPrivacy")}</Link>
          <Link to="/impressum">Impressum</Link>
          <a href="mailto:joel@teamfokus.app">joel@teamfokus.app</a>
        </nav>
      </div>
    </footer>
  </div>;

  function EffectItem({ title, short, body, refs }: { title: HomeKey; short: HomeKey; body: HomeKey; refs: number[] }) {
    return <li className="effect">
      <details>
      <summary><span><span className="effect-title">{t(title)}</span><span className="effect-short">{t(short)}</span></span><ChevronDown aria-hidden="true" /></summary>
      <p>{t(body)}</p>
      <p className="effect-sources">{t("effectSource")}: {refs.map((r, i) => <span key={r}>{i > 0 && ", "}<a href={sources[r].href} target="_blank" rel="noopener noreferrer">{sources[r].label.split(":")[0]}</a></span>)}</p>
      </details>
    </li>;
  }
}
