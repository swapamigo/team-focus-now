import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import "@/components/home/home.css";
import "@/components/poster/poster.css";
import Seo from "@/components/Seo";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import PosterForm from "@/components/poster/PosterForm";
import EmployeeAppPreview from "@/components/landing/EmployeeAppPreview";
import { posterCode, scanEvent } from "@/lib/posters";
import { trackEvent } from "@/lib/track";
import { usePosterText } from "@/i18n/poster";

const studies = [
  { label: "Kushlev & Dunn 2015", href: "https://doi.org/10.1016/j.chb.2014.11.005" },
  { label: "Brailovskaia et al. 2024", href: "https://doi.org/10.1016/j.actpsy.2024.104494" },
  { label: "Dwyer, Kushlev & Dunn 2018", href: "https://doi.org/10.1016/j.jesp.2017.10.007" },
];

/** Ziel der Plakat-QR-Codes. Pro Plakat ein eigener Code, damit Scans und Eintragungen vergleichbar sind. */
export default function PosterLanding() {
  const t = usePosterText();
  const code = posterCode(useParams().code);
  useEffect(() => { void trackEvent({ event_type: "pageview", link_id: scanEvent(code), label: "Plakat gescannt" }); }, [code]);

  return <div className="home poster-page">
    <Seo title={`TeamFokus · ${t("seoTitle")}`} description={t("seoDescription")} path="/p" noindex />
    <header className="poster-top"><Link to="/fuer-mitarbeitende" aria-label="TeamFokus"><Logo size={30} withWordmark /></Link><LanguageSwitcher compact /></header>
    <main>
      <section className="poster-hero">
        <div className="home-wrap poster-hero-grid">
          <div className="poster-hero-copy"><h1>{t("title")}</h1><p className="poster-offer">{t("offer")}</p><p>{t("body")}</p><p className="poster-footnote">{t("footnote")}</p></div>
          <PosterForm key={code} code={code} />
        </div>
      </section>
      <section className="poster-band"><div className="home-wrap poster-how">
        <div><h2 className="display-m">{t("howTitle")}</h2>
          <ol className="poster-steps">{([["how1Title", "how1"], ["how2Title", "how2"], ["how3Title", "how3"]] as const).map(([h, b], i) => <li key={h}><span aria-hidden="true">{i + 1}</span><div><h3>{t(h)}</h3><p>{t(b)}</p></div></li>)}</ol>
          <Link to="/demo/employee" className="home-link-button">{t("tryDemo")}</Link></div>
        <EmployeeAppPreview />
      </div></section>
      <section className="poster-band band-fog"><div className="home-wrap poster-gain">
        <img src="/images/home/team.jpg" alt={t("gainAlt")} width={1500} height={1000} loading="lazy" />
        <div><h2 className="display-m">{t("gainTitle")}</h2>
          <dl>{([["gain1Title", "gain1"], ["gain2Title", "gain2"], ["gain3Title", "gain3"]] as const).map(([h, b]) => <div key={h}><dt>{t(h)}</dt><dd>{t(b)}</dd></div>)}</dl>
          <p className="poster-small">{t("gainSource")}: {studies.map((s, i) => <span key={s.href}>{i > 0 && ", "}<a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></span>)}.</p></div>
      </div></section>
      <section className="poster-band"><div className="home-wrap poster-trust">
        <h2 className="display-m">{t("trustTitle")}</h2>
        <div><ul>{(["trust1", "trust2", "trust3"] as const).map((k) => <li key={k}><Check aria-hidden="true" />{t(k)}</li>)}</ul>
          <p>{t("trustSee")} <Link to="/datenschutz">{t("trustMore")}</Link></p>
          <a href="#formular" className="home-button">{t("ctaAgain")}</a></div>
      </div></section>
      <section className="poster-boss"><div className="home-wrap poster-boss-grid">
        <div><h2>{t("bossTitle")}</h2><p>{t("bossBody")}</p></div>
        <div><ul>{(["boss1", "boss2", "boss3"] as const).map((k) => <li key={k}><Check aria-hidden="true" />{t(k)}</li>)}</ul>
          <Link to="/" className="home-button" data-track={`poster:${code}:employer`}>{t("bossCta")}</Link></div>
      </div></section>
    </main>
    <footer className="poster-footer home-wrap"><span>© {new Date().getFullYear()} Joel Schöppe</span><Link to="/datenschutz">{t("trustMore")}</Link><Link to="/impressum">Impressum</Link></footer>
  </div>;
}
