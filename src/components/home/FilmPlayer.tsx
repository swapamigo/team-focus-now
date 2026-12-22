import { forwardRef, useState } from "react";
import { Play } from "lucide-react";
import { trackClick } from "@/lib/track";
import { useHomeText } from "@/i18n/home";

/** The 40 second film. Loads nothing but the poster until someone presses play. */
const FilmPlayer = forwardRef<HTMLVideoElement>(function FilmPlayer(_, ref) {
  const { t, lang } = useHomeText();
  const [started, setStarted] = useState(false);
  const src = `/videos/teamfokus-film-${lang}.mp4`;
  return <div className="film" key={lang}>
    <video
      ref={ref}
      controls={started}
      playsInline
      preload="none"
      poster="/videos/teamfokus-film.jpg"
      aria-label={t("filmTitle")}
      onPlay={() => { if (!started) trackClick("home:film-play", "Video gestartet"); setStarted(true); }}
    >
      <source src={src} type="video/mp4" />
      <a href={src}>{t("filmPlay")}</a>
    </video>
    {!started && <button type="button" className="film-play" onClick={(e) => (e.currentTarget.previousElementSibling as HTMLVideoElement).play()}>
      <span><Play aria-hidden="true" /></span>{t("filmPlay")}
    </button>}
  </div>;
});
export default FilmPlayer;
