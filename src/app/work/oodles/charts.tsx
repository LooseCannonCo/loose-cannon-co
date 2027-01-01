import { oodles as c, FOLLOWERS } from "./content";
import styles from "./page.module.css";

const W = 1200;
const H = 460;
const L = 8;
const R = 1080;
const T = 60;
const B = 400;
const MAX = 17000;
const x = (d: number) => L + (d / 97) * (R - L);
const y = (v: number) => B - (v / MAX) * (B - T);
const pt = ([d, v]: readonly [number, number]) => `${x(d).toFixed(1)} ${y(v).toFixed(1)}`;

/** Follower climb. Dashed where no daily counts exist, solid where they do. */
export function GrowthChart() {
  const known = FOLLOWERS.slice(1);
  const line = `M ${known.map(pt).join(" L ")}`;
  const area = `${line} L ${x(97)} ${B} L ${x(46)} ${B} Z`;
  const early = `M ${pt(FOLLOWERS[0])} L ${pt(FOLLOWERS[1])}`;
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={styles.growthSvg}
        role="img"
        aria-label="Instagram followers grew from 3,907 on September 22 to 16,636 on December 28, 2026. Growth picks up when follower ads start in early November."
      >
        <defs>
          <pattern id="oo-dots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="3.5" cy="3.5" r="2" fill="#fec6eb" />
          </pattern>
        </defs>
        <line x1={L} x2={R} y1={B} y2={B} stroke="#fec6eb" strokeOpacity="0.5" />
        <line x1={L} x2={R} y1={y(15000)} y2={y(15000)} stroke="#fec6eb" strokeOpacity="0.55" />
        <text x={L} y={y(15000) - 12} className={styles.chartNote}>{c.growth.goalLabel}</text>

        <path d={early} fill="none" stroke="#fec6eb" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
        <g className={styles.climb} data-reveal>
          <path d={area} fill="#b14aff" fillOpacity="0.55" transform="translate(4 3)" />
          <path d={area} fill="url(#oo-dots)" />
          <path d={line} fill="none" stroke="#fec6eb" strokeWidth="4" strokeLinejoin="round" />
        </g>

        <line x1={x(46)} x2={x(46)} y1={y(4514) - 80} y2={B} stroke="#fec6eb" />
        <text x={x(46) - 14} y={y(4514) - 68} textAnchor="end" className={styles.chartNote}>Follower ads start</text>
        <text x={x(20)} y={B - 24} textAnchor="middle" className={`${styles.chartNote} ${styles.wideOnly}`}>{c.growth.before}</text>
        <text x={x(62)} y={y(9400)} textAnchor="end" className={`${styles.chartNote} ${styles.wideOnly}`}>{c.growth.after}</text>

        <circle cx={x(0)} cy={y(3907)} r="6" fill="#fec6eb" />
        <text x={L} y={y(3907) - 20} className={styles.chartNum}>3,907</text>
        <circle cx={x(97)} cy={y(16636)} r="8" fill="#fec6eb" />
        <text x={R + 18} y={y(16636) + 12} className={`${styles.chartNum} ${styles.endNum}`}>16,636</text>
        <text x={L} y={B + 30} className={`${styles.chartNote} ${styles.dateNote}`}>Sep 22</text>
        <text x={x(46)} y={B + 30} textAnchor="middle" className={`${styles.chartNote} ${styles.dateNote}`}>Nov 7</text>
        <text x={R} y={B + 30} textAnchor="end" className={`${styles.chartNote} ${styles.dateNote}`}>Dec 28</text>
      </svg>
      <p className={styles.pace}>
        {c.growth.before}. {c.growth.after}.
      </p>
    </div>
  );
}

/** One dot per creator. The filled ones are the goal. */
export function CreatorDots() {
  return (
    <div
      className={styles.dots}
      role="img"
      aria-label="429 dots, one per creator who signed up. The first 30 are filled in to show the goal."
      data-reveal
    >
      {Array.from({ length: c.creators.total }, (_, i) => (
        <span key={i} className={i < c.creators.goal ? styles.dotGoal : styles.dot} />
      ))}
    </div>
  );
}

/** Two circles. Areas (not widths) are proportional to 15.8K and 109.7K. */
export function ViewsBubbles() {
  const big = 48;
  const small = big * Math.sqrt(15.8 / 109.7);
  return (
    <svg viewBox="0 0 130 130" className={styles.bubbles} aria-hidden="true">
      <circle cx="80" cy="56" r={big} fill="#fbafdf" />
      <circle cx="81.5" cy="57" r={big} fill="url(#ht-v-sm)" />
      <circle cx="80" cy="56" r={big} fill="url(#ht-p-sm)" stroke="#270c1d" />
      <circle cx="19" cy={104 - small} r={small} fill="#270c1d" />
      <text x="19" y="120" textAnchor="middle" className={styles.bubbleLbl}>Sep 22</text>
      <text x="80" y="120" textAnchor="middle" className={styles.bubbleLbl}>Nov 24</text>
    </svg>
  );
}
