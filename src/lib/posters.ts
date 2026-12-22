/** Jedes Plakat hat einen eigenen QR-Code: teamfokus.app/p/<code>. Codes nie wiederverwenden, sie sind gedruckt. */
export const POSTERS = {
  nj1: "2027: Mehr Leben. Weniger Handy.",
  nj2: "Jede Stunde ohne Handy zahlt sich aus",
  nj3: "Guter Vorsatz: weniger Handy",
  nj4: "Nimm 2027 in die Hand. Nicht dein Handy.",
  au1: "Fahrstuhl: Schau mal hoch.",
  b1: "Bis zu 50 € als Belohnung",
  b2: "Feierabend. Auch im Kopf.",
  b3: "Hol dir deinen Fokus zurück",
  b4: "Zusammen weniger scrollen",
  b5: "Mach mal Pause. Vom Handy.",
} as const;

export type PosterCode = keyof typeof POSTERS | "unbekannt";

export function posterCode(raw: string | undefined): PosterCode {
  const code = (raw ?? "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(POSTERS, code) ? (code as PosterCode) : "unbekannt";
}

export const scanEvent = (code: string) => `poster:${code}:scan`;
export const submitEvent = (code: string) => `poster:${code}:submit`;

export interface PosterRow { code: string; title: string; scans: number; submits: number; rate: number | null }

/** Zählt pro Plakat eindeutige Sitzungen, damit Neuladen nicht doppelt zählt. */
export function posterStats(events: { link_id: string; session_id: string | null }[]): PosterRow[] {
  const seen = new Map<string, Set<string>>();
  events.forEach((e, i) => {
    const set = seen.get(e.link_id) ?? new Set<string>();
    set.add(e.session_id && e.session_id !== "unknown" ? e.session_id : `event-${i}`);
    seen.set(e.link_id, set);
  });
  const row = (code: string, title: string): PosterRow => {
    const scans = seen.get(scanEvent(code))?.size ?? 0;
    const submits = seen.get(submitEvent(code))?.size ?? 0;
    return { code, title, scans, submits, rate: scans ? submits / scans : null };
  };
  const rows = Object.entries(POSTERS).map(([code, title]) => row(code, title));
  const unknown = row("unbekannt", "Ohne gültigen Code");
  if (unknown.scans || unknown.submits) rows.push(unknown);
  return rows.sort((a, b) => (b.rate ?? -1) - (a.rate ?? -1) || b.scans - a.scans);
}
