import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { useI18n } from "@/i18n";

const campaigns = [
  { id: "derza", name: "Ateliê Derza de Lima" },
  { id: "bahniuk", name: "Bahniuk Supermercados" },
  { id: "frango", name: "Frango Attack" },
  { id: "aiqfome", name: "aiqfome" },
  { id: "techa", name: "Super Técha" },
  { id: "emporium", name: "Emporium" },
] as const;

type Campaign = (typeof campaigns)[number];

export default function Campaigns({ headingId, kicker = true }: { headingId: string; kicker?: boolean }) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Campaign | null>(null);

  const open = (item: Campaign) => {
    setActive(item);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <div className="v3-camp">
      <div className="v3-camp__head">
        <div>
          {kicker ? <p className="v2-kicker">{t("commercial.camp.kicker")}</p> : null}
          <h2 id={headingId}>{t("commercial.camp.title")}</h2>
        </div>
        <p>{t("commercial.camp.text")}</p>
      </div>
      <ul className="v3-camp__row" tabIndex={0} aria-labelledby={headingId}>
        {campaigns.map((item) => (
          <li key={item.id}>
            <CampaignCard item={item} onOpen={() => open(item)} />
          </li>
        ))}
      </ul>
      <p className="v3-camp__credit">{t("commercial.camp.credit")}</p>
      <dialog
        ref={dialogRef}
        className="v3-camp__dialog"
        aria-label={active?.name}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <div>
          <p>{active?.name}</p>
          <button type="button" onClick={close} aria-label={t("commercial.camp.close")}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {active ? <video src={`/reels/${active.id}.mp4`} poster={`/reels/${active.id}.webp`} controls autoPlay playsInline /> : null}
      </dialog>
    </div>
  );
}

function CampaignCard({ item, onOpen }: { item: Campaign; onOpen: () => void }) {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [preview, setPreview] = useState(false);

  const start = () => {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    setPreview(true);
    videoRef.current?.play().catch(() => undefined);
  };
  const stop = () => {
    setPreview(false);
    videoRef.current?.pause();
  };

  return (
    <button
      type="button"
      className="v3-camp__card"
      onClick={onOpen}
      onPointerEnter={start}
      onPointerLeave={stop}
      aria-label={`${item.name}, ${t(`commercial.camp.${item.id}.tag`)}: ${t("commercial.camp.play")}`}
    >
      <img src={`/reels/${item.id}.webp`} alt="" width={540} height={960} loading="lazy" decoding="async" />
      <video ref={videoRef} src={preview ? `/reels/${item.id}-loop.mp4` : undefined} autoPlay muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} data-on={preview} />
      <span className="v3-camp__play" aria-hidden="true">
        <Play className="h-4 w-4" />
      </span>
      <span className="v3-camp__label">
        <strong>{item.name}</strong>
        <small>{t(`commercial.camp.${item.id}.tag`)}</small>
      </span>
    </button>
  );
}
