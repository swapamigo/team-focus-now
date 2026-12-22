import { useEffect, useMemo, useState } from "react";
import { QrCode } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { posterStats } from "@/lib/posters";

type Ev = { link_id: string; session_id: string | null };
const PAGE = 1000;

/** Conversion je Plakat: Scans gegen genannte Unternehmen, jeweils eindeutige Sitzungen. */
export default function PosterStats({ hours }: { hours: number }) {
  const [events, setEvents] = useState<Ev[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    (async () => {
      const all: Ev[] = [];
      for (let from = 0; ; from += PAGE) {
        let query = supabase.from("link_events").select("link_id,session_id").like("link_id", "poster:%").order("created_at").order("id").range(from, from + PAGE - 1);
        if (hours > 0) query = query.gte("created_at", new Date(Date.now() - hours * 3600_000).toISOString());
        const { data, error } = await query;
        if (!active) return;
        if (error) { setFailed(true); return; }
        all.push(...((data ?? []) as Ev[]));
        if ((data ?? []).length < PAGE) break;
      }
      setFailed(false); setEvents(all);
    })();
    return () => { active = false; };
  }, [hours]);
  const rows = useMemo(() => posterStats(events), [events]);

  return <div className="surface-card p-5 overflow-x-auto">
    <h2 className="font-semibold mb-1 flex items-center gap-2"><QrCode className="h-4 w-4 text-primary" />Plakate</h2>
    <p className="text-sm text-muted-foreground mb-3">Conversion = genannte Unternehmen pro Scan. Unter etwa 50 Scans je Plakat ist ein Unterschied meist Zufall.</p>
    {failed ? <p className="text-sm text-destructive">Die Plakatdaten konnten nicht geladen werden.</p> :
    <table className="w-full text-sm">
      <thead className="text-xs uppercase text-muted-foreground"><tr className="text-left"><th className="py-2 pr-3">Code</th><th className="py-2 pr-3">Plakat</th><th className="py-2 pr-3 text-right">Scans</th><th className="py-2 pr-3 text-right">Unternehmen</th><th className="py-2 text-right">Conversion</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.code} className="border-t border-border/40"><td className="py-2 pr-3 font-medium">{r.code}</td><td className="py-2 pr-3">{r.title}</td><td className="py-2 pr-3 text-right">{r.scans}</td><td className="py-2 pr-3 text-right">{r.submits}</td><td className="py-2 text-right font-semibold">{r.rate === null ? "-" : `${(r.rate * 100).toLocaleString("de-DE", { maximumFractionDigits: 1 })} %`}</td></tr>)}</tbody>
    </table>}
  </div>;
}
