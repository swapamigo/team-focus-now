import { Lock } from "lucide-react";
import { useHomeText } from "@/i18n/home";
import { useInView } from "@/components/home/useInView";

/** Sick days per 100 insured, first half of 2026, DAK-Gesundheit. Bars start at zero. */
export function SickDaysChart() {
  const { t } = useHomeText();
  const [ref, seen] = useInView<HTMLElement>();
  const rows = [
    { label: t("chartMental"), value: 184, change: "+9 %", lead: true },
    { label: t("chartRespiratory"), value: 175, change: "-21 %", lead: false },
    { label: t("chartMuscle"), value: 174, change: "", lead: false },
  ];
  return <figure ref={ref} className="bars" data-seen={seen}>
    <figcaption>{t("chartCaption")}</figcaption>
    <dl>
      {rows.map((r) => <div key={r.label} className={r.lead ? "bar-row is-lead" : "bar-row"}>
        <dt>{r.label}</dt>
        <dd>
          <span className="bar-track"><span className="bar-fill" style={{ width: `${(r.value / 184) * 100}%` }}><b>{r.value}</b></span></span>
          {r.change && <span className="bar-change">{r.change.replace("-", "\u2212")} {t("chartChange")}</span>}
        </dd>
      </div>)}
    </dl>
    <p className="bars-source"><a href="https://www.dak.de/presse/bundesthemen/gesundheitsreport/krankenstand-imersten-halbjahr-2026-leicht-gesunken_223354" target="_blank" rel="noopener noreferrer">{t("chartSource")}</a></p>
  </figure>;
}

/** Where in the day each benefit works: 6:00 to 22:00. */
export function DayGraphic() {
  const { t } = useHomeText();
  const [ref, seen] = useInView<HTMLDivElement>();
  const at = (h: number) => `${((h - 6) / 16) * 100}%`;
  return <div ref={ref} className="day" data-seen={seen} role="img" aria-label={t("dayAria")}>
    <div className="day-labels" aria-hidden="true">
      <p className="day-label day-label-tf" style={{ left: at(9) }}><b>TeamFokus</b><span>{t("dayTf")}</span></p>
      <p className="day-label day-label-gym"><b>{t("budgetColA")}</b><span>{t("dayGym")}</span></p>
    </div>
    <div className="day-track" aria-hidden="true">
      <span className="day-block day-tf" style={{ left: at(9), width: "50%" }} />
      <span className="day-block day-gym" style={{ left: at(18), width: "6.25%" }} />
    </div>
    <div className="day-hours" aria-hidden="true">{[6, 9, 13, 17, 22].map((h) => <span key={h} style={{ left: at(h) }}>{h}:00</span>)}</div>
  </div>;
}

/** Individual values stay on the phones, only one combined line reaches the employer. */
export function PrivacyGraphic() {
  const { t } = useHomeText();
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className="veil" data-seen={seen}>
    <div className="veil-side veil-private">
      <h3>{t("privacyNever")}</h3>
      <ul className="veil-people" aria-hidden="true">
        {[72, 46, 88, 58, 34].map((w, i) => <li key={i}><i /><span style={{ width: `${w}%` }} /><Lock /></li>)}
      </ul>
      <p>{t("privacyNeverList")}</p>
    </div>
    <div className="veil-side veil-visible">
      <h3>{t("privacySee")}</h3>
      <svg viewBox="0 0 360 200" aria-hidden="true">
        <line x1="0" x2="360" y1="190" y2="190" className="veil-axis" />
        <path d="M4 48 C60 40 84 74 130 78 S206 112 250 124 S320 146 354 152 L354 190 L4 190 Z" className="veil-area" />
        <path d="M4 48 C60 40 84 74 130 78 S206 112 250 124 S320 146 354 152" className="veil-line" pathLength={1} />
        <circle cx="354" cy="152" r="7" className="veil-end" />
        <text x="356" y="28" textAnchor="end" className="veil-text">{t("privacyTrend")}</text>
      </svg>
      <p>{t("privacySeeList")}</p>
    </div>
  </div>;
}
