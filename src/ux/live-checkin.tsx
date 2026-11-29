"use client";

import { DM_Sans } from "next/font/google";

import styles from "@/src/ux/live-checkin.module.css";

const sans = DM_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export type LiveCheckinProps = {
  title: string;
  subtitle: string;
  captionLabel?: string;
  caption: string;
  recLabel: string;
  /** Remaining time, or how far past three minutes. Omitted while saving. */
  clock?: string;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel: string;
  onSecondary: () => void;
  note: string;
  busy?: boolean;
};

/**
 * The listening screen from UX/the-ordinary-live-checkin.html.
 * It draws what it is given. The clock, the microphone, and saving live elsewhere.
 */
export function LiveCheckin({
  title,
  subtitle,
  captionLabel = "The Ordinary asked",
  caption,
  recLabel,
  clock,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  note,
  busy = false,
}: LiveCheckinProps) {
  return (
    <div className={`${styles.backdrop} ${sans.className}`}>
      <main className={styles.screen}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <BrandMark />
            <span className={styles.brandLabel}>Check-in</span>
          </div>
          <div className={styles.rec}>
            <span className={styles.recDot} aria-hidden="true" />
            <span className={styles.recText} role="status">
              {recLabel}
            </span>
            {clock ? (
              <span className={styles.recClock} aria-hidden="true">
                {clock}
              </span>
            ) : null}
          </div>
        </header>

        <div className={styles.stage}>
          <div className={styles.orb}>
            <div className={styles.ring} aria-hidden="true" />
            <div className={`${styles.ring} ${styles.ringBlue}`} aria-hidden="true" />
            <div className={styles.halo} aria-hidden="true" />
            <ListeningMark />
          </div>
          <div className={styles.status} aria-live="polite">
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.sub}>{subtitle}</p>
          </div>
        </div>

        <section className={styles.caption} aria-label="Caption">
          <span className={styles.captionLabel}>{captionLabel}</span>
          <p className={styles.captionText}>{caption}</p>
        </section>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.btn} ${styles.primary}`}
            onClick={onPrimary}
            disabled={busy}
          >
            {primaryLabel}
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.secondary}`}
            onClick={onSecondary}
            disabled={busy}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect
                x="5"
                y="5"
                width="14"
                height="14"
                rx="3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            {secondaryLabel}
          </button>
          <p className={styles.note}>{note}</p>
        </div>
      </main>
    </div>
  );
}

function BrandMark() {
  return (
    <svg viewBox="0 0 200 200" width="28" height="28" aria-hidden="true">
      <defs>
        <linearGradient id="ux-steel-sm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EEF0F2" />
          <stop offset="0.5" stopColor="#A9AFB5" />
          <stop offset="1" stopColor="#E1E4E7" />
        </linearGradient>
      </defs>
      <Petals id="ux-petal-sm" stroke="url(#ux-steel-sm)" width={9} />
      <circle cx="100" cy="100" r="16" fill="#2B55A3" />
    </svg>
  );
}

function ListeningMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 200 200" role="img" aria-label="Listening to you">
      <defs>
        <linearGradient id="ux-steel-lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EEF0F2" />
          <stop offset="0.5" stopColor="#A9AFB5" />
          <stop offset="1" stopColor="#E1E4E7" />
        </linearGradient>
        <radialGradient id="ux-gem-lg" cx="0.38" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#8FB0E8" />
          <stop offset="0.45" stopColor="#2B55A3" />
          <stop offset="1" stopColor="#132E63" />
        </radialGradient>
      </defs>
      <Petals id="ux-petal-lg" stroke="url(#ux-steel-lg)" width={4.5} />
      <circle cx="100" cy="100" r="15" fill="url(#ux-gem-lg)" stroke="#D6DADE" strokeWidth="2.5" />
    </svg>
  );
}

function Petals({ id, stroke, width }: { id: string; stroke: string; width: number }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth={width} strokeLinejoin="round">
      <path id={id} d="M100 100 C62 68 68 18 100 18 C132 18 138 68 100 100 Z" />
      {[45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <use key={angle} href={`#${id}`} transform={`rotate(${angle} 100 100)`} />
      ))}
    </g>
  );
}
