import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n";
import { pages } from "@/lib/routes";

const crafts = ["web", "automation", "audiovisual", "qa"] as const;
const steps = ["automation", "web", "audiovisual", "qa"] as const;

type Geometry = { width: number; height: number; lines: string[]; exit: string; x: number; y: number };

/**
 * As quatro linhas saem da faixa 01–04, cruzam na ponta do dedo do retrato
 * e seguem como uma linha só até o caso. A rolagem desenha o percurso.
 */
export default function Intersection() {
  const { lang, t } = useI18n();
  const rootRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const caseRef = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const portrait = portraitRef.current;
    const target = caseRef.current;
    if (!root || !portrait || !target) return;

    const measure = () => {
      const box = root.getBoundingClientRect();
      const img = portrait.getBoundingClientRect();
      const end = target.getBoundingClientRect();
      if (!img.width || !img.height) return;
      const x = img.left - box.left + img.width * 0.253;
      const y = img.top - box.top + img.height * 0.474;
      const frame = root.querySelector(".v2-proof-strip .editorial-frame")!.getBoundingClientRect();
      const top = frame.bottom - box.top;
      const lines = crafts.map((_, index) => {
        const start = frame.left - box.left + (frame.width * (index + 0.5)) / 4;
        return `M${start.toFixed(1)} ${top.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}`;
      });
      setGeometry({
        width: box.width,
        height: box.height,
        lines,
        exit: `M${x.toFixed(1)} ${y.toFixed(1)} V${(end.top - box.top).toFixed(1)}`,
        x,
        y,
      });
    };

    let frameId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => {
      frameId = 0;
      const img = portrait.getBoundingClientRect();
      const strip = root.getBoundingClientRect().top;
      const finger = img.top + img.height * 0.474;
      const view = window.innerHeight;
      // começa quando a faixa entra e fecha quando o dedo chega a 62% da tela
      const span = Math.max(1, finger - strip);
      const progress = reduced.matches ? 1 : (view * 0.92 - strip) / (span + view * 0.3);
      const exit = reduced.matches ? 1 : (view * 0.6 - finger) / (view * 0.35);
      root.style.setProperty("--cross", String(Math.min(1, Math.max(0, progress))));
      root.style.setProperty("--exit", String(Math.min(1, Math.max(0, exit))));
    };
    const schedule = () => {
      if (!frameId) frameId = window.requestAnimationFrame(draw);
    };

    measure();
    draw();
    const observer = new ResizeObserver(() => {
      measure();
      schedule();
    });
    observer.observe(root);
    portrait.addEventListener("load", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", schedule);
    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      portrait.removeEventListener("load", measure);
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={rootRef} className="v3-cross" aria-labelledby="home-cross-title">
      <div className="v2-proof-strip" role="group" aria-label={t("commercial.proof.label")}>
        <div className="editorial-frame">
          {crafts.map((item, index) => (
            <p key={item}>
              <span>0{index + 1}</span>
              {t(`commercial.proof.${item}`)}
            </p>
          ))}
        </div>
      </div>

      {geometry ? (
        <svg
          className="v3-cross__lines"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          width={geometry.width}
          height={geometry.height}
          aria-hidden="true"
        >
          {geometry.lines.map((path) => (
            <path key={path} d={path} pathLength={1} className="v3-cross__line" />
          ))}
          <path d={geometry.exit} pathLength={1} className="v3-cross__exit" />
        </svg>
      ) : null}

      <div className="editorial-frame v3-cross__stage">
        <div className="v3-cross__copy">
          <p className="v2-kicker">{t("commercial.cross.kicker")}</p>
          <h2 id="home-cross-title">
            {t("commercial.cross.title")
              .split(". ")
              .map((part, index, all) => (
                <span key={part}>{index < all.length - 1 ? `${part}. ` : part}</span>
              ))}
          </h2>
          <p>{t("commercial.cross.text")}</p>
        </div>
        <img
          ref={portraitRef}
          className="v3-cross__portrait"
          src="/cases/jacob.webp"
          alt={t("commercial.about.imageAlt")}
          width={900}
          height={1258}
          loading="lazy"
          decoding="async"
        />
        {geometry ? (
          <span
            className="v3-cross__spark"
            aria-hidden="true"
            style={{ ["--spark-x" as string]: `${geometry.x}px`, ["--spark-y" as string]: `${geometry.y}px` }}
          />
        ) : null}
      </div>

      <div className="v3-cross__case" ref={caseRef}>
        <div className="editorial-frame">
          <div className="v3-cross__case-head">
            <div>
              <p className="v2-kicker">{t("commercial.cross.case.kicker")}</p>
              <h3>{t("commercial.cross.case.title")}</h3>
              <Link to={`${pages.work[lang]}#stalpi`} className="v2-button v2-button--primary">
                {t("commercial.cross.case.cta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <figure>
              <img src="/cases/stalpi-painel.webp" alt={t("commercial.cross.case.alt")} width={1366} height={768} loading="lazy" decoding="async" />
              <figcaption>{t("commercial.cross.case.note")}</figcaption>
            </figure>
          </div>
          <dl className="v3-cross__steps">
            {steps.map((item) => (
              <div key={item}>
                <dt>{t(`commercial.proof.${item}`)}</dt>
                <dd>{t(`commercial.cross.case.${item}`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
