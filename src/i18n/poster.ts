import { useI18n } from "@/i18n";

// Copy for the poster landing page /p/<code>. Order: German, English, Spanish.
const copy = {
  seoTitle: ["Weniger Handy, mehr für dich", "Less phone, more for you", "Menos móvil, más para ti"],
  seoDescription: ["Sag uns, wo du arbeitest. Wir fragen nach, ob dein Unternehmen dich für weniger Handy belohnen will.", "Tell us where you work. We'll ask whether your company wants to reward you for less phone time.", "Dinos dónde trabajas. Preguntamos si tu empresa quiere premiarte por usar menos el móvil."],
  title: ["Hey, dein Unternehmen bietet das noch nicht an.", "Hey, your company doesn't offer this yet.", "Hola, tu empresa todavía no ofrece esto."],
  body: ["Sag uns, wo du arbeitest. Wir fragen nach, ob dein Unternehmen Lust hat, dich dafür zu belohnen, dass du seltener ans Handy gehst.", "Tell us where you work. We'll ask whether your company would like to reward you for picking up your phone less.", "Dinos dónde trabajas. Preguntamos si tu empresa quiere premiarte por coger menos el móvil."],
  offer: ["Bis zu 50 € als Belohnung.*", "Up to €50 as a reward.*", "Hasta 50 € de recompensa.*"],
  footnote: ["* Wenn dein Unternehmen TeamFokus einführt. Art und Höhe der Prämien legt es selbst fest.", "* If your company introduces TeamFokus. It decides the type and value of the rewards.", "* Si tu empresa implanta TeamFokus. Ella decide el tipo y el valor de los premios."],

  company: ["Wie heißt dein Unternehmen?", "What's your company called?", "¿Cómo se llama tu empresa?"],
  required: ["Pflichtfeld", "Required", "Obligatorio"],
  optional: ["freiwillig", "optional", "opcional"],
  companyPlaceholder: ["z. B. Muster GmbH", "e.g. Example Ltd", "p. ej. Ejemplo S.L."],
  more: ["3 kurze Fragen, die uns beim Nachfragen helfen (freiwillig)", "3 quick questions that help us ask (optional)", "3 preguntas breves que nos ayudan (opcional)"],
  reward: ["Worüber würdest du dich am meisten freuen?", "Which reward would you like most?", "¿Qué premio te gustaría más?"],
  reward1: ["Gutschein", "Voucher", "Vale"],
  reward2: ["Tanken", "Fuel", "Gasolina"],
  reward3: ["Massage", "Massage", "Masaje"],
  reward4: ["Freie Zeit", "Time off", "Tiempo libre"],
  size: ["Wie viele arbeiten bei euch?", "How many people work there?", "¿Cuántas personas trabajáis?"],
  size4: ["über 250", "over 250", "más de 250"],
  contact: ["Wen sollen wir am besten fragen?", "Who should we ask?", "¿A quién preguntamos?"],
  contact1: ["Geschäftsführung", "Management", "Dirección"],
  contact2: ["Personal / HR", "HR", "RR. HH."],
  contact3: ["Betriebsrat", "Works council", "Comité de empresa"],
  contact4: ["Weiß nicht", "Not sure", "No lo sé"],
  nameBoxTitle: ["Dein Name ist freiwillig.", "Your name is optional.", "Tu nombre es opcional."],
  nameBoxBody: ["Wir brauchen nur den Namen deines Unternehmens. Diese beiden Felder kannst du leer lassen.", "We only need your company's name. You can leave these two fields empty.", "Solo necesitamos el nombre de tu empresa. Puedes dejar estos dos campos vacíos."],
  name: ["Name", "Name", "Nombre"],
  email: ["E-Mail, falls wir dir Bescheid geben sollen", "Email, if you'd like to hear back", "Correo, si quieres que te avisemos"],
  submit: ["Unternehmen vorschlagen", "Suggest my company", "Proponer mi empresa"],
  sending: ["Wird gesendet …", "Sending …", "Enviando …"],
  privacyNote: ["Wir nutzen deine Angaben nur, um dein Unternehmen anzusprechen.", "We only use your answers to approach your company.", "Solo usamos tus respuestas para contactar con tu empresa."],
  errorCompany: ["Bitte trag den Namen deines Unternehmens ein.", "Please enter your company's name.", "Escribe el nombre de tu empresa."],
  errorEmail: ["Bitte prüf die E-Mail-Adresse oder lass das Feld leer.", "Please check the email address or leave the field empty.", "Revisa el correo o deja el campo vacío."],
  errorSend: ["Das hat nicht geklappt. Versuch es noch einmal oder schreib an joel@teamfokus.app.", "That didn't work. Try again or write to joel@teamfokus.app.", "No ha funcionado. Inténtalo de nuevo o escribe a joel@teamfokus.app."],
  sentTitle: ["Danke! Wir fragen bei {company} nach.", "Thanks! We'll ask {company}.", "¡Gracias! Preguntaremos a {company}."],
  sentBody: ["Je mehr aus deinem Team mitmachen, desto besser stehen die Chancen. Schick den Link weiter.", "The more of your team join in, the better the odds. Pass the link on.", "Cuantos más seáis del equipo, más posibilidades hay. Comparte el enlace."],
  share: ["Link teilen", "Share the link", "Compartir enlace"],
  copied: ["Link kopiert", "Link copied", "Enlace copiado"],
  shareText: ["Weniger Handy bei der Arbeit, bis zu 50 € als Belohnung. Schlag unser Unternehmen vor:", "Less phone at work, up to €50 as a reward. Suggest our company:", "Menos móvil en el trabajo, hasta 50 € de recompensa. Propón nuestra empresa:"],
  tryDemo: ["App ausprobieren", "Try the app", "Probar la app"],

  howTitle: ["So einfach geht's", "It's this simple", "Así de fácil"],
  how1Title: ["Handy liegen lassen", "Leave your phone alone", "Deja el móvil"],
  how1: ["Die App zählt nur, wie oft du dein Handy in der Arbeitszeit entsperrst. Sonst nichts.", "The app only counts how often you unlock your phone during working hours. Nothing else.", "La app solo cuenta cuántas veces desbloqueas el móvil en horario laboral. Nada más."],
  how2Title: ["Punkte sammeln", "Collect points", "Suma puntos"],
  how2: ["Je seltener du entsperrst, desto mehr Punkte bekommst du pro Woche.", "The less you unlock, the more points you get each week.", "Cuanto menos desbloqueas, más puntos ganas cada semana."],
  how3Title: ["Prämie holen", "Get your reward", "Consigue tu premio"],
  how3: ["Tausch die Punkte ein, zum Beispiel gegen Gutscheine, Tanken, Massage oder freie Zeit.", "Swap your points for things like vouchers, fuel, a massage or time off.", "Cambia tus puntos por vales, gasolina, un masaje o tiempo libre, por ejemplo."],

  gainTitle: ["Was du davon hast", "What's in it for you", "Qué ganas tú"],
  gain1Title: ["Weniger Stress", "Less stress", "Menos estrés"],
  gain1: ["Wer Nachrichten gebündelt statt ständig checkt, ist im Alltag entspannter.", "Checking messages in batches instead of constantly makes everyday life calmer.", "Mirar los mensajes por bloques y no a cada rato hace el día más tranquilo."],
  gain2Title: ["Mehr Spaß an der Arbeit", "More enjoyable work", "Más ganas de trabajar"],
  gain2: ["Eine Stunde weniger privat am Handy pro Tag: Berufstätige waren danach zufriedener und motivierter.", "One hour less personal phone time a day left working adults more satisfied and motivated.", "Con una hora menos al día de móvil personal, los trabajadores estaban más satisfechos y motivados."],
  gain3Title: ["Mehr Feierabend", "Better evenings", "Mejores tardes"],
  gain3: ["Mit Familie oder Freunden macht das Essen mehr Freude, wenn die Handys weg sind.", "Dinner with family or friends is more fun when phones are out of sight.", "Cenar con familia o amigos se disfruta más sin móviles a la vista."],
  gainSource: ["Studien zu weniger Smartphone-Nutzung allgemein, nicht zu TeamFokus selbst", "Studies on using smartphones less in general, not on TeamFokus itself", "Estudios sobre usar menos el móvil en general, no sobre TeamFokus"],
  gainAlt: ["Kolleginnen und Kollegen essen in der Pause draußen zusammen", "Colleagues eating lunch together outside", "Compañeros comiendo juntos al aire libre"],

  trustTitle: ["Dein Chef sieht nicht, wie oft du am Handy bist.", "Your boss can't see how often you're on your phone.", "Tu jefe no ve cuánto usas el móvil."],
  trust1: ["Keine Einzelwerte und keine Punktestände für dein Unternehmen", "No individual values or points balances for your company", "Sin datos individuales ni saldos de puntos para tu empresa"],
  trust2: ["Keine Inhalte, keine Nachrichten, keine App-Listen", "No content, no messages, no app lists", "Sin contenidos, sin mensajes, sin listas de apps"],
  trust3: ["Freiwillig, du kannst jederzeit aufhören", "Voluntary, you can stop at any time", "Voluntario, puedes dejarlo cuando quieras"],
  trustSee: ["Dein Unternehmen sieht nur, wie viele mitmachen, ab fünf Personen den Gesamttrend und eingelöste Prämien unter Pseudonym.", "Your company only sees how many take part, the overall trend from five people up, and redeemed rewards under a pseudonym.", "Tu empresa solo ve cuántos participan, la tendencia general desde cinco personas y los premios canjeados con seudónimo."],
  trustMore: ["Datenschutz im Detail", "Privacy in detail", "Privacidad en detalle"],
  ctaAgain: ["Jetzt Unternehmen nennen", "Name your company", "Nombra tu empresa"],

  bossTitle: ["Sie führen das Unternehmen oder machen HR?", "Do you run the company or work in HR?", "¿Diriges la empresa o trabajas en RR. HH.?"],
  bossBody: ["TeamFokus ist ein Gesundheits-Benefit wie die Firmenfitness, nur für den Kopf. Weniger Ablenkung, weniger Stress, ganz ohne Handyverbot.", "TeamFokus is a wellbeing benefit like a gym membership, but for the mind. Less distraction, less stress, no phone ban.", "TeamFokus es un beneficio de salud como el gimnasio de empresa, pero para la mente. Menos distracción, menos estrés, sin prohibir el móvil."],
  boss1: ["3 Monate kostenlos testen, ab 3 Teilnehmenden", "3-month free pilot, from 3 participants", "Piloto gratuito de 3 meses, desde 3 participantes"],
  boss2: ["Sie bestimmen das Prämienbudget", "You set the reward budget", "Tú decides el presupuesto de premios"],
  boss3: ["Unterlagen für den Betriebsrat liegen bereit", "Documents for your works council are ready", "Documentación lista para el comité de empresa"],
  bossCta: ["Infos für Arbeitgeber", "Information for employers", "Información para empresas"],
} as const;

export type PosterKey = keyof typeof copy;
const index = { de: 0, en: 1, es: 2 } as const;

/** German text regardless of the visitor's language, so all leads read the same. */
export const posterTextDe = (key: PosterKey): string => copy[key][0];

export function usePosterText() {
  const { lang } = useI18n();
  return (key: PosterKey, vars?: Record<string, string>) => {
    let value: string = copy[key][index[lang] ?? 0];
    if (vars) for (const [k, v] of Object.entries(vars)) value = value.replace(`{${k}}`, () => v);
    return value;
  };
}
