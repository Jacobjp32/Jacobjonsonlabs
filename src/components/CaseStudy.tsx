import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n";

type Props = {
  id: string;
  number: string;
  copy: string;
  image: { src: string; width: number; height: number; alt: string };
  title?: string;
  summary?: string;
  caption: string;
  link?: { href: string; label: string };
  inset?: { src: string; width: number; height: number };
  reverse?: boolean;
};

/** Mesmo formato de Bandeira Cravada, para trabalhos de tela. */
export default function CaseStudy({ id, number, copy, image, title, summary, caption, link, inset, reverse = false }: Props) {
  const { t } = useI18n();
  const name = title ?? t(`${copy}.title`);
  return (
    <article id={id} className="v3-case scroll-mt-24 border-b border-white/10 py-16 lg:py-24">
      <div className="container">
        <div className="flex items-center gap-4 text-primary" aria-hidden="true">
          <span className="font-sora text-sm">{number}</span>
          <span className="h-px w-10 bg-current opacity-60" />
          <span className="v3-marker">{t(`${copy}.marker`)}</span>
        </div>
        <div className={`v3-case__grid ${reverse ? "v3-case__grid--reverse" : ""}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t(`${copy}.type`)}</p>
            <h2>{name}</h2>
            <p className="v3-case__summary">{summary ?? t(`${copy}.summary`)}</p>
            <dl>
              {(["context", "role", "delivery"] as const).map((field) => (
                <div key={field}>
                  <dt>{t(field === "delivery" ? "commercial.work.label.delivery" : `commercial.av.label.${field}`)}</dt>
                  <dd>{t(`${copy}.${field}`)}</dd>
                </div>
              ))}
            </dl>
            {link ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="v2-text-link">
                {link.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
          <figure>
            <div className={inset ? "v3-case__screens" : undefined}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
              {inset ? <img className="v3-case__inset" src={inset.src} alt="" width={inset.width} height={inset.height} loading="lazy" decoding="async" /> : null}
            </div>
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
      </div>
    </article>
  );
}
