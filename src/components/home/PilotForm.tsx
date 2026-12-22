import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { trackClick } from "@/lib/track";
import { useHomeText } from "@/i18n/home";

export default function PilotForm() {
  const { t } = useHomeText();
  const [fields, setFields] = useState({ name: "", email: "", company: "", size: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const set = (key: keyof typeof fields) => (e: { target: { value: string } }) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!fields.name.trim() || !fields.email.trim() || !fields.company.trim()) { setError(t("formRequired")); return; }
    setState("sending");
    const lines = [t("formMessagePrefix"), fields.size.trim() ? `${t("formSize").replace(/\s*\(.*\)$/, "")}: ${fields.size.trim()}` : "", fields.message.trim()].filter(Boolean);
    const payload = { name: fields.name.trim(), email: fields.email.trim(), company: fields.company.trim(), message: lines.join("\n\n") };
    const key = crypto.randomUUID();
    try {
      const { error: sendError } = await supabase.functions.invoke("send-transactional-email", {
        body: { templateName: "contact-notification", recipientEmail: "joel@teamfokus.app", idempotencyKey: `pilot-notify-${key}`, purpose: "transactional", templateData: payload },
      });
      if (sendError) throw sendError;
      await supabase.functions.invoke("send-transactional-email", {
        body: { templateName: "contact-confirmation", recipientEmail: payload.email, idempotencyKey: `pilot-confirm-${key}`, purpose: "transactional", templateData: { name: payload.name, message: payload.message } },
      });
      trackClick("home:pilot-submit", "Pilotanfrage gesendet");
      setState("sent");
    } catch (err) {
      console.error("pilot form failed:", err);
      setError(t("formError"));
      setState("idle");
    }
  };

  if (state === "sent") return (
    <div className="pilot-form pilot-sent" role="status">
      <CheckCircle2 aria-hidden="true" />
      <p className="pilot-sent-title">{t("formSentTitle")}</p>
      <p>{t("formSentBody")}</p>
    </div>
  );

  return (
    <form className="pilot-form" onSubmit={submit} noValidate>
      <label><span>{t("formName")}</span><input value={fields.name} onChange={set("name")} autoComplete="name" required /></label>
      <label><span>{t("formEmail")}</span><input type="email" value={fields.email} onChange={set("email")} autoComplete="email" required /></label>
      <label><span>{t("formCompany")}</span><input value={fields.company} onChange={set("company")} autoComplete="organization" required /></label>
      <label><span>{t("formSize")}</span><input inputMode="numeric" value={fields.size} onChange={set("size")} /></label>
      <label className="pilot-form-wide"><span>{t("formMessage")}</span><textarea rows={3} value={fields.message} onChange={set("message")} /></label>
      {error && <p className="pilot-form-error pilot-form-wide" role="alert">{error}</p>}
      <div className="pilot-form-wide pilot-form-actions">
        <button type="submit" className="home-button" disabled={state === "sending"}>{state === "sending" ? t("formSending") : t("formSubmit")}</button>
        <p>{t("formPrivacy")} <a href="/datenschutz">{t("navPrivacy")}</a></p>
      </div>
    </form>
  );
}
