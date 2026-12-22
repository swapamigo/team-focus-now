import { useEffect, useMemo, useRef, useState } from "react";
import { useHomeText } from "@/i18n/home";
import { useInView } from "@/components/home/useInView";

const DAY = 480; // 9:00 to 17:00 in minutes

// Deterministic pseudo random numbers so the example day looks the same for everyone.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

type Tick = { at: number; keep: boolean };

function buildDay(): Tick[] {
  const rand = seeded(20261221);
  const ticks: Tick[] = [];
  // Bursts: a pickup often leads to the next one a few minutes later.
  while (ticks.length < 61) {
    const start = rand() * DAY;
    const burst = 1 + Math.floor(rand() * 3);
    for (let i = 0; i < burst && ticks.length < 61; i++) {
      const at = Math.min(DAY - 2, start + i * (2 + rand() * 6));
      ticks.push({ at, keep: false });
    }
  }
  ticks.sort((a, b) => a.at - b.at);
  // The calmer day keeps roughly every third pickup, mostly at the edges of breaks.
  ticks.forEach((tick, i) => { tick.keep = i % 3 === 0 || (tick.at > 175 && tick.at < 215 && i % 2 === 0); });
  return ticks;
}

function longestGap(times: number[]) {
  const points = [0, ...times, DAY];
  let best = { from: 0, to: 0 };
  for (let i = 1; i < points.length; i++) if (points[i] - points[i - 1] > best.to - best.from) best = { from: points[i - 1], to: points[i] };
  return best;
}

export default function WorkdayStrip() {
  const { t } = useHomeText();
  const [calm, setCalm] = useState(false);
  const [ref, seen] = useInView<HTMLDivElement>(0.6);
  const touched = useRef(false);
  const choose = (value: boolean) => { touched.current = true; setCalm(value); };
  // Plays once by itself: the restless day settles into the calm one. Any click takes over.
  useEffect(() => {
    if (!seen) return;
    const timer = window.setTimeout(() => { if (!touched.current) setCalm(true); }, 1800);
    return () => window.clearTimeout(timer);
  }, [seen]);
  const ticks = useMemo(buildDay, []);
  const visible = ticks.filter((tick) => !calm || tick.keep);
  const gap = longestGap(visible.map((tick) => tick.at));
  const x = (minute: number) => (minute / DAY) * 1000;
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17];

  return (
    <div ref={ref} className="workday" data-calm={calm}>
      <div className="workday-switch" role="radiogroup" aria-label={t("stripTitle")}>
        <button type="button" role="radio" aria-checked={!calm} onClick={() => choose(false)}>{t("stripUsual")}</button>
        <button type="button" role="radio" aria-checked={calm} onClick={() => choose(true)}>{t("stripFocus")}</button>
      </div>

      <svg className="workday-chart" viewBox="0 -18 1000 136" preserveAspectRatio="none" role="img" aria-label={t("stripAria", { count: visible.length })}>
        <rect className="workday-gap" x={x(gap.from)} y={0} width={Math.max(0, x(gap.to) - x(gap.from))} height={84} rx={6} />
        <line className="workday-axis" x1={0} x2={1000} y1={84} y2={84} />
        {ticks.map((tick, i) => {
          const hidden = calm && !tick.keep;
          return <line key={i} className={hidden ? "workday-tick is-gone" : "workday-tick"} x1={x(tick.at)} x2={x(tick.at)} y1={hidden ? 70 : 8} y2={84} />;
        })}
      </svg>
      <div className="workday-hours" aria-hidden="true">
        {hours.map((h) => <span key={h} style={{ left: `${((h - 9) / 8) * 100}%` }}>{h}:00</span>)}
      </div>

      <dl className="workday-readout" aria-live="polite">
        <div><dt>{t("stripCount")}</dt><dd>{visible.length}</dd></div>
        <div><dt>{t("stripLongest")}</dt><dd>{Math.round(gap.to - gap.from)} <span>{t("stripMinutes")}</span></dd></div>
      </dl>
    </div>
  );
}
