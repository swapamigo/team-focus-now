import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Fuel, Gift, Leaf, LockKeyhole, Plus, ShieldCheck, Shirt, Sparkles, Trophy } from "lucide-react";
import Seo from "@/components/Seo";
import LandingHeader from "@/components/landing/LandingHeader";
import Footer from "@/components/landing/Footer";
import EmployeeAppPreview from "@/components/landing/EmployeeAppPreview";
import Reveal from "@/components/landing/Reveal";
import DepthCard from "@/components/landing/DepthCard";
import SpatialPanel from "@/components/landing/SpatialPanel";
import StoryVideo from "@/components/landing/StoryVideo";
import { refreshScrollDepth, useScrollDepth } from "@/hooks/useScrollDepth";
import ShareCompany from "@/components/focus/ShareCompany";
import { useFocusText } from "@/i18n/focus";

export default function Landing() {
  const { t, number } = useFocusText();
  const navigate = useNavigate();
  const faqScene = useRef<HTMLDivElement>(null);
  useScrollDepth(faqScene);
  const questions = [["faq1", "answer1"], ["faq2", "answer2"], ["faq3", "answer3"], ["faq4", "answer4"]] as const;
  const rewards = [
    { icon: Gift, key: "giftExample", value: 50, points: 5000, tone: "voucher" },
    { icon: Leaf, key: "massageExample", value: 50, points: 5000, tone: "wellbeing" },
    { icon: Fuel, key: "fuelExample", value: 50, points: 4000, tone: "fuel" },
    { icon: Shirt, key: "merchExample", value: null, points: 1500, tone: "merch" },
  ] as const;
  return <div className="marketing-site min-h-screen bg-background">
    <Seo title={`TeamFokus · ${t("hero1")} ${t("hero2")}`} description={t("heroBody")} path="/fuer-mitarbeitende" />
    <LandingHeader onDemo={() => navigate("/demo/employee")} />
    <main>
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="hero-light" aria-hidden="true" />
        <div className="container relative max-w-6xl py-14 md:py-20 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-card/70 text-primary text-xs font-semibold px-3 py-2 mb-6 shadow-sm"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />{t("heroBadge")}</p>
            <h1 className="text-[2.35rem] sm:text-5xl xl:text-6xl leading-[1.04] tracking-tight font-semibold">{t("hero1")}<br /><span className="text-gradient">{t("hero2")}</span></h1>
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed mt-6">{t("heroBody")}</p>
            <p className="font-semibold text-primary mt-5 mb-7">{t("weeklyValue")}</p>
            <ShareCompany /><p className="text-xs text-muted-foreground mt-4 max-w-md leading-relaxed">{t("fourWeekNote")}</p>
            <Link to="/demo/employee" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mt-5">{t("demo")}<ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </Reveal>
          <Reveal delay={100}><EmployeeAppPreview /></Reveal>
        </div>
      </section>
      <div className="container max-w-5xl pt-12 md:pt-16">
        <StoryVideo audience="employee" />
      </div>
      <section className="container max-w-5xl py-12 md:py-16 grid md:grid-cols-3 gap-5">
        {([{ icon: Sparkles, title: "personalCard", body: "personalBody", value: 1000 }, { icon: Trophy, title: "bonusCard", body: "bonusBody", value: 250 }, { icon: LockKeyhole, title: "focusToolsTitle", body: "focusToolsBody", value: null }] as const).map((card, index) => <Reveal key={card.title} delay={index * 70}>
          <DepthCard className="p-6 md:p-7 h-full">
            <div className="flex justify-between gap-3 mb-5"><card.icon className="w-6 h-6 text-primary shrink-0" aria-hidden="true" /><span className="text-primary text-sm font-semibold">{card.value === null ? t("focusOptional") : <>{card.title === "bonusCard" ? "+" : ""}{number(card.value)} {t("points")}</>}</span></div>
            <h2 className="text-xl font-semibold">{t(card.title)}</h2><p className="text-muted-foreground text-sm leading-relaxed mt-3">{t(card.body)}</p>
            {card.value === null && <Link to="/demo/employee/tools" className="inline-flex items-center gap-2 text-sm text-primary mt-4">{t("focusTry")}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>}
          </DepthCard>
        </Reveal>)}
      </section>
      <section id="rewards" className="container max-w-5xl pb-14 md:pb-20 scroll-mt-24">
        <Reveal><h2 className="text-3xl font-semibold tracking-tight">{t("rewardSection")}</h2><p className="text-sm text-muted-foreground mt-3">{t("rewardExamples")}</p></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">{rewards.map(({ icon: Icon, key, value, points, tone }, index) => <Reveal key={key} delay={index * 70}>
          <DepthCard>
            <Link to="/demo/employee/shop" className="reward-link">
              <div className="voucher-scene" data-tone={tone} aria-hidden="true"><div className="voucher-orbit" />{tone === "merch" ? <div className="merch-item"><Icon /><span>✦</span></div> : <div className="voucher-ticket"><small>TeamFokus</small><Icon /><span>{value} €</span></div>}</div>
              <div className="flex items-start justify-between gap-3"><h3 className="font-medium leading-snug">{key === "fuelExample" || value === null ? t(key) : <>{t(key)} <span className="whitespace-nowrap">· {value} €</span></>}</h3><ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground mt-1" aria-hidden="true" /></div>
              <p className="text-primary font-semibold mt-3">{number(points)} {t("points")}</p>
              {key === "fuelExample" && <p className="text-xs text-muted-foreground mt-2">{t("dealExample")}</p>}
              {key === "merchExample" && <p className="text-xs text-muted-foreground mt-2">{t("merchDescription")}</p>}
            </Link>
          </DepthCard>
        </Reveal>)}</div>
      </section>
      <section className="container max-w-5xl pb-14 md:pb-20"><Reveal><SpatialPanel icon={LockKeyhole}><h2 className="text-2xl font-semibold tracking-tight">{t("privateTitle")}</h2><p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mt-3">{t("privateBody")}</p><Link to="/datenschutz" className="inline-flex gap-2 items-center text-primary text-sm mt-4">{t("privacy")}<ArrowRight className="w-4 h-4" aria-hidden="true" /></Link></SpatialPanel></Reveal></section>
      <section className="container max-w-3xl pb-14 md:pb-20"><Reveal><h2 className="text-3xl font-semibold tracking-tight mb-6">{t("faq")}</h2><div ref={faqScene} className="faq-list">{questions.map(([q, a]) => <details key={q} onToggle={refreshScrollDepth}><summary className="font-medium cursor-pointer">{t(q)}<Plus className="w-4 h-4 text-muted-foreground" aria-hidden="true" /></summary><p className="text-sm text-muted-foreground leading-relaxed mt-3 pr-4">{t(a)}</p></details>)}</div><p className="text-xs text-muted-foreground mt-6 leading-relaxed">{t("rewardFootnote")}</p></Reveal></section>
    </main>
    <Footer />
  </div>;
}
