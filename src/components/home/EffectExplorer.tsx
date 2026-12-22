import { useState } from "react";
import { useHomeText, type HomeKey } from "@/i18n/home";
import { useInView } from "@/components/home/useInView";

export type Effect = { title: HomeKey; short: HomeKey; body: HomeKey; refs: { label: string; href: string }[] };

type T = (key: HomeKey) => string;

/* Each graphic shows the one idea behind the study: orange = unrest, green = calm. */
function StressGraphic({ t }: { t: T }) {
  const often = [18, 41, 58, 69, 97, 112, 131, 158, 171, 183, 214, 226, 251, 262, 289, 304, 327, 341, 356, 382];
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    <text x="0" y="28" className="g-label">{t("g1Often")}</text>
    <line x1="0" x2="400" y1="104" y2="104" className="g-axis" />
    {often.map((x, i) => <line key={x} x1={x} x2={x} y1="48" y2="104" className="g-tick g-unrest g-pop" style={{ animationDelay: `${i * 22}ms` }} />)}
    <text x="0" y="168" className="g-label">{t("g1Three")}</text>
    <line x1="0" x2="400" y1="244" y2="244" className="g-axis" />
    {[60, 200, 340].map((x, i) => <line key={x} x1={x} x2={x} y1="188" y2="244" className="g-tick g-calm g-thick g-pop" style={{ animationDelay: `${520 + i * 110}ms` }} />)}
  </svg>;
}

function HourGraphic({ t }: { t: T }) {
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    <circle cx="130" cy="130" r="112" className="g-face" />
    <path d="M130 130 L130 18 A112 112 0 0 1 186 33 Z" className="g-wedge g-fade" />
    {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={130 + Math.sin(a) * 100} y1={130 - Math.cos(a) * 100} x2={130 + Math.sin(a) * 111} y2={130 - Math.cos(a) * 111} className="g-mark" />; })}
    <line x1="130" y1="130" x2="130" y2="44" className="g-hand" />
    <line x1="130" y1="130" x2="130" y2="62" className="g-hand g-hand-hour" />
    <circle cx="130" cy="130" r="7" className="g-dot-ink" />
    <text x="264" y="132" className="g-figure">{t("g2Figure")}</text>
    <text x="264" y="164" className="g-label">{t("g2Label")}</text>
  </svg>;
}

function PeopleGraphic({ t }: { t: T }) {
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    {Array.from({ length: 100 }, (_, i) => <circle key={i} cx={14 + (i % 10) * 24} cy={22 + Math.floor(i / 10) * 24} r="8.5" className={i < 91 ? "g-person g-fade" : "g-person-off"} style={i < 91 ? { animationDelay: `${i * 7}ms` } : undefined} />)}
    <text x="264" y="132" className="g-figure">{t("g3Figure")}</text>
    <text x="264" y="164" className="g-label">{t("g3Label")}</text>
  </svg>;
}

function TalkGraphic() {
  const person = (x: number, flip = 1) => <g transform={`translate(${x} 0) scale(${flip} 1)`}>
    <circle cx="0" cy="92" r="26" className="g-head" />
    <path d="M-40 188 C-40 142 -22 126 0 126 C22 126 40 142 40 188 Z" className="g-body" />
  </g>;
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    {person(82)}{person(318, -1)}
    <path d="M122 78 Q200 18 278 78" className="g-link" pathLength={1} />
    <path d="M122 100 Q200 58 278 100" className="g-link g-link-2" pathLength={1} />
    <rect x="24" y="188" width="352" height="12" rx="6" className="g-table" />
    <g className="g-phone-away"><rect x="180" y="146" width="40" height="42" rx="7" className="g-phone" /><rect x="186" y="153" width="28" height="26" rx="2" className="g-phone-screen" /></g>
  </svg>;
}

function EveningGraphic({ t }: { t: T }) {
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    <text x="0" y="62" className="g-label">{t("g5Phone")}</text>
    <line x1="18" x2="18" y1="74" y2="98" className="g-axis" />
    <rect x="0" y="104" width="36" height="64" rx="10" className="g-block-unrest" />
    <rect x="42" y="104" width="358" height="64" rx="10" className="g-block-calm g-grow" />
    <text x="221" y="144" textAnchor="middle" className="g-label g-on-calm g-late">{t("g5Free")}</text>
    <text x="0" y="200" className="g-small">18:00</text><text x="400" y="200" textAnchor="end" className="g-small">23:00</text>
  </svg>;
}

const graphics = [StressGraphic, HourGraphic, PeopleGraphic, TalkGraphic, EveningGraphic];

export default function EffectExplorer({ effects }: { effects: Effect[] }) {
  const { t } = useHomeText();
  const [active, setActive] = useState(0);
  const [ref, seen] = useInView<HTMLUListElement>(0.15);
  return <ul ref={ref} className="explorer" data-seen={seen}>
    {effects.map(({ title, short, body, refs }, i) => {
      const open = i === active;
      const Graphic = graphics[i];
      return <li key={title} className={open ? "explorer-item is-open" : "explorer-item"}>
        <h3><button type="button" aria-expanded={open} aria-controls={`effect-${i}`} onClick={() => setActive(i)}>
          <span className="effect-title">{t(title)}</span>
          <span className="effect-short">{t(short)}</span>
        </button></h3>
        {open && <div id={`effect-${i}`} className="explorer-panel">
          <div className="explorer-graphic"><Graphic t={t} /></div>
          <details>
            <summary>{t("effectStudy")}</summary>
            <p>{t(body)}</p>
            <p className="effect-sources">{t("effectSource")}: {refs.map((r, n) => <span key={r.href}>{n > 0 && ", "}<a href={r.href} target="_blank" rel="noopener noreferrer">{r.label.split(":")[0]}</a></span>)}</p>
          </details>
        </div>}
      </li>;
    })}
  </ul>;
}
