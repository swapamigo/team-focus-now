import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronDown, Share2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { trackClick } from "@/lib/track";
import { submitEvent, type PosterCode } from "@/lib/posters";
import { posterTextDe, usePosterText, type PosterKey } from "@/i18n/poster";

const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const rewards: PosterKey[] = ["reward1", "reward2", "reward3", "reward4"];
const contacts: PosterKey[] = ["contact1", "contact2", "contact3", "contact4"];
const sizes = ["1-9", "10-49", "50-250", "size4"];

export default function PosterForm({ code }: { code: PosterCode }) {
  const t = usePosterText();
  const companyRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const [f, setF] = useState({ company: "", reward: "", size: "", contact: "", name: "", email: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<"" | "errorCompany" | "errorEmail" | "errorSend">("");
  const set = (key: keyof typeof f) => (e: { target: { value: string } }) => { setError(""); setF((prev) => ({ ...prev, [key]: e.target.value })); };
  useEffect(() => { if (state === "sent") { sentRef.current?.scrollIntoView({ block: "center" }); sentRef.current?.focus({ preventScroll: true }); } }, [state]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    const company = f.company.trim(), email = f.email.trim();
    if (!company) { setError("errorCompany"); companyRef.current?.focus(); return; }
    if (email && !EMAIL.test(email)) { setError("errorEmail"); emailRef.current?.focus(); return; }
    setError(""); setState("sending");
    const de = (v: string) => (v in { size4: 1 } || /^(reward|contact)\d$/.test(v) ? posterTextDe(v as PosterKey) : v);
    const lines = [
      `Plakat: ${code}`,
      f.reward && `Wunschprämie: ${de(f.reward)}`,
      f.size && `Größe: ${de(f.size)}`,
      f.contact && `Ansprechpartner: ${de(f.contact)}`,
      f.name.trim() && `Name (freiwillig): ${f.name.trim()}`,
    ].filter(Boolean);
    try {
      const { error: insertError } = await supabase.from("feedback_responses").insert({ company_name: company, email: email || null, suggestion: lines.join("\n"), source: `poster:${code}` });
      if (insertError) throw insertError;
      trackClick(submitEvent(code), "Unternehmen genannt");
      setState("sent");
    } catch { setError("errorSend"); setState("idle"); }
  };

  const share = async () => {
    const url = window.location.href.split(/[?#]/)[0];
    try {
      if (navigator.share) await navigator.share({ title: "TeamFokus", text: t("shareText"), url });
      else { await navigator.clipboard.writeText(url); toast.success(t("copied")); }
    } catch { /* abgebrochen */ }
  };

  if (state === "sent") return <div className="poster-form poster-sent" role="status" ref={sentRef} tabIndex={-1}>
    <CheckCircle2 aria-hidden="true" />
    <h2>{t("sentTitle", { company: f.company.trim() })}</h2>
    <p>{t("sentBody")}</p>
    <button type="button" className="home-button" onClick={share}><Share2 aria-hidden="true" />{t("share")}</button>
    <Link to="/demo/employee" className="home-link-button">{t("tryDemo")}</Link>
  </div>;

  const chips = (field: "reward" | "size" | "contact", legend: PosterKey, options: string[]) => <fieldset>
    <legend>{t(legend)} <span className="tag">{t("optional")}</span></legend>
    <div className="chips">{options.map((o) => <label key={o} className="chip">
      <input type="radio" name={field} value={o} checked={f[field] === o} onChange={set(field)} />
      <span>{/\d$/.test(o) && !o.includes("-") ? t(o as PosterKey) : o.replace("-", "\u2013")}</span>
    </label>)}</div>
  </fieldset>;

  return <form className="poster-form" id="formular" onSubmit={submit} noValidate>
    <div className="field">
      <label htmlFor="pf-company">{t("company")} <span className="tag tag-required">{t("required")}</span></label>
      <input id="pf-company" ref={companyRef} className="company" value={f.company} onChange={set("company")} placeholder={t("companyPlaceholder")} maxLength={200} autoComplete="organization" required aria-invalid={error === "errorCompany"} aria-describedby={error ? "pf-error" : undefined} />
    </div>
    <details className="more">
      <summary>{t("more")}<ChevronDown aria-hidden="true" /></summary>
      <div>{chips("reward", "reward", rewards)}{chips("size", "size", sizes)}{chips("contact", "contact", contacts)}</div>
    </details>
    <div className="name-box">
      <p className="name-box-title"><ShieldCheck aria-hidden="true" />{t("nameBoxTitle")}</p>
      <p>{t("nameBoxBody")}</p>
      <div className="field"><label htmlFor="pf-name">{t("name")} <span className="tag">{t("optional")}</span></label><input id="pf-name" value={f.name} onChange={set("name")} maxLength={120} autoComplete="name" /></div>
      <div className="field"><label htmlFor="pf-email">{t("email")} <span className="tag">{t("optional")}</span></label><input id="pf-email" ref={emailRef} type="email" value={f.email} onChange={set("email")} maxLength={255} autoComplete="email" aria-invalid={error === "errorEmail"} aria-describedby={error ? "pf-error" : undefined} /></div>
    </div>
    {error && <p id="pf-error" className="poster-error" role="alert">{t(error)}</p>}
    <button type="submit" className="home-button poster-submit" disabled={state === "sending"}>{t(state === "sending" ? "sending" : "submit")}</button>
    <p className="poster-small">{t("privacyNote")} <Link to="/datenschutz">{t("trustMore")}</Link></p>
  </form>;
}
