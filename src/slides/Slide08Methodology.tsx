import type { ReactNode } from "react";
import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { DrawPath, Reveal } from "../components/MotionPrimitives";

type VP = { on: boolean; isStatic: boolean };

function wedge(rise: number, py = 1.15): string {
  let d = "";
  for (let xp = 0; xp <= 1406; xp += 24) {
    const z = Math.sqrt(5.76 * xp) - rise;
    if (z < 0) continue;
    d += `${d ? "L" : "M"}${(250 - 0.17 * xp).toFixed(1)},${(14 + py * z).toFixed(1)} `;
  }
  return d;
}

function GridAVisual({ on, isStatic }: VP) {
  return (
    <svg viewBox="0 0 280 150" width="100%" role="img" aria-label="True interface compared with three method estimates">
      <line x1="10" y1="14" x2="260" y2="14" stroke="var(--ink-muted)" strokeDasharray="2 5" />
      <DrawPath d={wedge(0)} show={on} isStatic={isStatic} stroke="var(--ink-secondary)" strokeWidth={2.2} delay={0.1} />
      {/* method estimates fade in after the truth line (dashed lines can't use draw-on) */}
      {[{ r: -5, c: "var(--accent)", d: "5 4" }, { r: 4, c: "var(--accent-2)", d: "5 4" }, { r: -9, c: "var(--ink-muted)", d: "2 4" }].map((m, i) => (
        <path key={m.r} d={wedge(m.r)} fill="none" stroke={m.c} strokeWidth="1.6" strokeDasharray={m.d}
          style={{ opacity: isStatic || on ? 1 : 0, transition: isStatic ? undefined : `opacity 0.5s ${0.5 + i * 0.15}s` }} />
      ))}
      <text x="12" y="146" fontSize="13" fill="var(--ink-muted)" fontFamily="var(--font-body)">Truth (solid) vs. three methods (dashed)</text>
    </svg>
  );
}

const INPUTS = ["Head", "Land motion", "Screen depth", "Conductivity", "Recharge"];
function GridBVisual() {
  return (
    <svg viewBox="0 0 280 150" width="100%" role="img" aria-label="Five inputs with empty variance-share tracks">
      {INPUTS.map((n, i) => {
        const y = 9 + i * 26;
        return (
          <g key={n}>
            <text x="0" y={22 + i * 26} fontSize="15" fill="var(--ink-secondary)" fontFamily="var(--font-body)">{n}</text>
            <rect x="118" y={y} width="156" height="16" rx="4" fill="var(--surface)" stroke="var(--hairline)" strokeWidth="1.1" />
            {[0.25, 0.5, 0.75].map((f) => (
              <line key={f} x1={118 + 156 * f} x2={118 + 156 * f} y1={y + 3} y2={y + 13} stroke="var(--hairline-soft)" strokeWidth="1" />
            ))}
          </g>
        );
      })}
      <text x="0" y="148" fontSize="13" fill="var(--ink-muted)" fontFamily="var(--font-body)">Shares are filled in only after Grid B runs</text>
    </svg>
  );
}

function GridCVisual({ on, isStatic }: VP) {
  const heldOut = new Set([1, 4, 6]);
  return (
    <svg viewBox="0 0 280 150" width="100%" role="img" aria-label="Timeline from 2010 calibration to a frozen model graded on 2026 lab results, with barangays held out">
      <DrawPath d="M14,40 L266,40" show={on} isStatic={isStatic} stroke="var(--ink-secondary)" strokeWidth={1.6} delay={0.1} />
      <circle cx="14" cy="40" r="6" fill="var(--ink-secondary)" /><circle cx="266" cy="40" r="6" fill="var(--accent)" />
      <rect x="112" y="26" width="3" height="28" fill="var(--accent)" />
      <text x="0" y="22" fontSize="15" fontWeight="600" fill="var(--ink)" fontFamily="var(--font-mono)">2010</text>
      <text x="236" y="22" fontSize="15" fontWeight="600" fill="var(--accent)" fontFamily="var(--font-mono)">2026</text>
      <text x="14" y="70" fontSize="13" fill="var(--ink-secondary)" fontFamily="var(--font-body)">Calibrate</text>
      <text x="113" y="18" textAnchor="middle" fontSize="13" fill="var(--accent)" fontFamily="var(--font-body)">Freeze</text>
      <text x="130" y="70" fontSize="13" fill="var(--ink-secondary)" fontFamily="var(--font-body)">Grade on lab results</text>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={14 + i * 33} y="92" width="28" height="22" rx="3" fill={heldOut.has(i) ? "var(--accent-soft)" : "var(--hairline-soft)"} stroke={heldOut.has(i) ? "var(--accent)" : "none"} strokeDasharray={heldOut.has(i) ? "3 3" : undefined} />
      ))}
      <text x="14" y="142" fontSize="13" fill="var(--ink-muted)" fontFamily="var(--font-body)">Whole barangays held out, not single wells</text>
    </svg>
  );
}

const COLS: { k: string; q: string; d: ReactNode; v: (p: VP) => ReactNode }[] = [
  { k: "Grid A", q: "Is the math right?", d: "Synthetic aquifers where the true interface depth is known. Measure each method’s error against truth.", v: (p) => <GridAVisual {...p} /> },
  { k: "Grid B", q: "What drives the answer?", d: "Re-run across head, land motion, screen depth, conductivity and recharge. It decides if land motion stays in.", v: () => <GridBVisual /> },
  { k: "Grid C", q: "Would it have worked?", d: <>Calibrate on the 2010 survey, freeze, run forward, then grade on the city’s 2026 lab results, against an index baseline<span className="cite">[22]</span>.</>, v: (p) => <GridCVisual {...p} /> },
];

const STATS = [
  { v: "16 yr", l: "hindcast, 2010 to 2026" },
  { v: "5, 10, 20 yr", l: "forecast horizons" },
  { v: "1,000", l: "bootstrap resamples" },
  { v: "α = 0.05", l: "significance level" },
];

export default function Slide08Methodology({ step, isStatic }: SlideProps) {
  const meta = getMeta("08");
  return (
    <SlideFrame meta={meta} title="Calibrate on 2010, then grade against 2026">
      <div style={{ position: "absolute", left: 0, top: 60, width: 1712, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 64 }}>
        {COLS.map((c, i) => (
          <Reveal key={c.k} show={step >= i + 1} isStatic={isStatic}>
            <div className="rule-top">
              <span className="num">{c.k}</span>
              <h2 className="h3" style={{ marginTop: 8 }}>{c.q}</h2>
              <div style={{ margin: "22px 0 18px", maxWidth: 440 }}>{c.v({ on: isStatic || step >= i + 1, isStatic })}</div>
              <p className="p" style={{ fontSize: 18, margin: 0, maxWidth: 480 }}>{c.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 20, width: 1712, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", columnGap: 64 }}>
        {STATS.map((s) => (
          <div key={s.l} style={{ borderTop: "1.5px solid var(--hairline)", paddingTop: 14 }}>
            <div className="tabular" style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em" }}>{s.v}</div>
            <div style={{ fontSize: 16, color: "var(--ink-muted)", marginTop: 4 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
