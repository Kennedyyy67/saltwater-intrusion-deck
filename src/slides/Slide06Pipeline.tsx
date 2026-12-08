import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { DrawPath, PopG, Reveal } from "../components/MotionPrimitives";

type IP = { on: boolean; isStatic: boolean };

/* ---------- Four bespoke miniature instruments (360 x 240) ---------- */

function MapInstrument({ on, isStatic }: IP) {
  const A: [number, number][] = [[90, 60], [140, 92], [112, 128], [172, 150], [70, 170], [150, 196], [205, 84], [190, 120]];
  const B: [number, number][] = [[60, 110], [128, 40], [180, 178], [100, 210]];
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Map of coastal wells by tier">
      <defs>
        <clipPath id="swp1"><rect x="2" y="2" width="356" height="236" rx="10" /></clipPath>
      </defs>
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" />
      <g clipPath="url(#swp1)">
        <path d="M262,0 C246,40 270,70 250,104 C232,136 262,168 244,240 L360,240 L360,0 Z" fill="var(--accent-2)" opacity="0.14" />
        <path d="M262,0 C246,40 270,70 250,104 C232,136 262,168 244,240" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.4" />
        {/* barangay boundaries */}
        <g stroke="var(--hairline)" strokeWidth="1.1" fill="none">
          <path d="M0,86 C60,80 120,96 258,92" /><path d="M0,168 C70,160 150,176 244,170" /><path d="M118,0 C122,60 112,120 120,240" />
        </g>
        {/* tier C: area only */}
        <circle cx="40" cy="40" r="26" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="3 3" />
        <circle cx="196" cy="214" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="3 3" />
        {B.map((p, i) => <PopG key={i} show={on} isStatic={isStatic} delay={0.5 + i * 0.06}><circle cx={p[0]} cy={p[1]} r="6.5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.2" /></PopG>)}
        {A.map((p, i) => <PopG key={i} show={on} isStatic={isStatic} delay={0.15 + i * 0.05}><circle cx={p[0]} cy={p[1]} r="5.5" fill="var(--accent)" /></PopG>)}
        <text x="276" y="220" fontSize="14" fill="var(--ink-muted)" fontFamily="var(--font-body)">Sea</text>
      </g>
      <rect x="2" y="2" width="356" height="236" rx="10" fill="none" stroke="var(--hairline-soft)" strokeWidth="1" />
    </svg>
  );
}

function wedgePts(rise = 0, px = 0.2, py = 1.66): string {
  let d = "";
  const a = 5.76;
  for (let xp = 0; xp <= 1406; xp += 20) {
    const z = Math.sqrt(a * xp) - rise;
    if (z < 0) continue;
    d += `${d ? "L" : "M"}${(300 - px * xp).toFixed(1)},${(52 + py * z).toFixed(1)} `;
  }
  return d;
}

function WedgeInstrument({ on, isStatic }: IP) {
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Saltwater wedge with analytical interface and mixing zone">
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      <rect x="20" y="52" width="320" height="150" rx="4" fill="var(--fresh)" />
      <path d={`${wedgePts()} L340,202 L340,70 L300,52 Z`} fill="var(--salt)" />
      <path d={wedgePts()} fill="none" stroke="var(--accent-2)" strokeWidth="10" opacity="0.12" />
      <DrawPath d={wedgePts()} show={on} isStatic={isStatic} stroke="var(--ink-secondary)" strokeWidth={2.0} delay={0.15} duration={1.1} />
      <line x1="20" y1="52" x2="340" y2="52" stroke="var(--ink-muted)" strokeDasharray="2 5" />
      <line x1="20" y1="202" x2="340" y2="202" stroke="var(--ink-secondary)" strokeWidth="1.2" />
      <g fontSize="13.5" fontFamily="var(--font-body)" fill="var(--ink-secondary)">
        <text x="26" y="40">Analytical line</text>
        <text x="26" y="224" fill="var(--ink-muted)">Cross-section adds the mixing zone</text>
      </g>
    </svg>
  );
}

function EmulatorInstrument({ on, isStatic }: IP) {
  const xs = [30, 52, 74, 96, 118, 140, 162, 184, 206, 228, 250, 272, 294, 316];
  const f = (x: number) => 190 - 120 * (1 - Math.exp(-(x - 20) / 110));
  const jitter = [4, -6, 5, -3, 7, -5, 3, -7, 6, -2, 5, -6, 4, -3];
  const band = (k: number) => xs.map((x) => `${x},${(f(x) + k).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Emulator curve fitted to simulator runs with an uncertainty band">
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      <line x1="22" y1="204" x2="340" y2="204" stroke="var(--ink-secondary)" strokeWidth="1.2" />
      <line x1="22" y1="22" x2="22" y2="204" stroke="var(--ink-secondary)" strokeWidth="1.2" />
      {[80, 140, 200, 260, 320].map((tx) => (
        <line key={tx} x1={tx} x2={tx} y1="204" y2="209" stroke="var(--ink-muted)" strokeWidth="0.75" />
      ))}
      {[68, 114, 160].map((ty) => (
        <line key={ty} x1="17" x2="22" y1={ty} y2={ty} stroke="var(--ink-muted)" strokeWidth="0.75" />
      ))}
      <polygon points={`${band(-14)} ${[...xs].reverse().map((x) => `${x},${(f(x) + 14).toFixed(1)}`).join(" ")}`} fill="var(--accent-2)" opacity="0.14" />
      {xs.map((x, i) => <PopG key={x} show={on} isStatic={isStatic} delay={0.1 + i * 0.04}><circle cx={x} cy={f(x) + jitter[i]} r="4.4" fill="var(--ink-secondary)" opacity="0.75" /></PopG>)}
      <DrawPath d={"M" + band(0).replace(/ /g, " L")} show={on} isStatic={isStatic} stroke="var(--accent)" strokeWidth={2.4} delay={0.7} duration={1} />
      <g fontSize="13.5" fontFamily="var(--font-body)" fill="var(--ink-secondary)">
        <text x="190" y="40">Simulator runs</text>
        <circle cx="178" cy="35" r="4.4" fill="var(--ink-secondary)" opacity="0.75" />
        <text x="190" y="62" fill="var(--accent)">Emulator and its uncertainty</text>
        <line x1="166" y1="58" x2="184" y2="58" stroke="var(--accent)" strokeWidth="2.4" />
        <text x="26" y="224" fill="var(--ink-muted)">Input (head, land motion, screen depth...)</text>
      </g>
    </svg>
  );
}

function ForecastInstrument({ on, isStatic }: IP) {
  const bars = [{ x: 40, h: 34, l: "5 yr" }, { x: 112, h: 62, l: "10 yr" }, { x: 184, h: 100, l: "20 yr" }];
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Forecast either returns probabilities by horizon or refuses naming the missing input">
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      <line x1="24" y1="132" x2="270" y2="132" stroke="var(--ink-secondary)" strokeWidth="1.2" />
      {bars.map((b, i) => (
        <PopG key={b.l} show={on} isStatic={isStatic} delay={0.15 + i * 0.12}>
          <rect x={b.x} y={132 - b.h} width="40" height={b.h} rx="3" fill="var(--accent)" opacity={0.35 + b.h / 160} />
          <text x={b.x + 20} y="152" textAnchor="middle" fontSize="13.5" fill="var(--ink-secondary)" fontFamily="var(--font-mono)">{b.l}</text>
        </PopG>
      ))}
      <path d="M118,26 L118,18 L246,18 L246,26" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.3" />
      <text x="182" y="13" textAnchor="middle" fontSize="12.5" fill="var(--ink-muted)" fontFamily="var(--font-body)">year window</text>
      <text x="282" y="84" fontSize="12.5" fill="var(--ink-muted)" fontFamily="var(--font-body)">illustrative</text>
      <rect x="24" y="170" width="312" height="54" rx="8" fill="var(--surface)" stroke="var(--hairline)" strokeWidth="1.2" />
      <text x="40" y="194" fontSize="15.5" fontWeight="600" fill="var(--ink)" fontFamily="var(--font-body)">Or: “I can’t tell”</text>
      <text x="40" y="213" fontSize="13.5" fill="var(--ink-secondary)" fontFamily="var(--font-body)">names the well, the tier, the missing input</text>
    </svg>
  );
}

const STAGES: { v: (p: IP) => JSX.Element; t: string }[] = [
  { v: (p) => <MapInstrument {...p} />, t: "Join five sources into one tiered well record." },
  { v: (p) => <WedgeInstrument {...p} />, t: "Compute the wedge per well, then upgrade to a cross-section." },
  { v: (p) => <EmulatorInstrument {...p} />, t: "Emulate the simulator so every well and scenario runs fast." },
  { v: (p) => <ForecastInstrument {...p} />, t: "Return a probability and year window, or say what is missing." },
];

const COL_W = 400;
const GAP = (1712 - 4 * COL_W) / 3;
const cx = (i: number) => COL_W / 2 + i * (COL_W + GAP);

export default function Slide06Pipeline({ step, isStatic }: SlideProps) {
  const meta = getMeta("06");
  return (
    <SlideFrame meta={meta} title="Four steps from messy records to a dated forecast">
      <div style={{ position: "absolute", left: 0, top: 120, width: 1712 }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(4, ${COL_W}px)`, columnGap: GAP }}>
          {STAGES.map((s, i) => {
            const active = isStatic || step === i + 1;
            const past = !isStatic && step > i + 1;
            return (
              <Reveal key={i} show={step >= i + 1} isStatic={isStatic}>
                <div
                  className={`instrument ${active ? "on" : ""}`}
                  style={{ height: 270, display: "flex", alignItems: "flex-end", opacity: past ? 0.48 : 1, transition: isStatic ? undefined : "opacity 0.4s ease, border-color 0.45s, box-shadow 0.45s" }}
                >
                  {s.v({ on: isStatic || step >= i + 1, isStatic })}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* open dashed data bus */}
        <svg width="1712" height="64" style={{ display: "block", marginTop: 18 }}>
          {[0, 1, 2].map((i) => (
            <line key={i} x1={cx(i) + 22} y1="32" x2={cx(i + 1) - 22} y2="32" stroke="var(--accent)" strokeWidth="2" strokeDasharray="8 6"
              className={isStatic ? undefined : "bus-flow"} opacity={isStatic || step >= i + 2 ? 1 : 0.22} style={{ transition: "opacity 0.5s" }} />
          ))}
          {STAGES.map((_, i) => (
            <g key={i} opacity={isStatic || step >= i + 1 ? 1 : 0.18} style={{ transition: "opacity 0.5s" }}>
              <circle cx={cx(i)} cy="32" r="19" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
              <text x={cx(i)} y="38" textAnchor="middle" fontSize="16" fontWeight="500" fill="var(--accent)" fontFamily="var(--font-mono)">{i + 1}</text>
            </g>
          ))}
        </svg>

        <div style={{ display: "grid", gridTemplateColumns: `repeat(4, ${COL_W}px)`, columnGap: GAP, marginTop: 8 }}>
          {STAGES.map((s, i) => (
            <Reveal key={i} show={step >= i + 1} isStatic={isStatic} delay={0.08}>
              <p style={{ fontSize: 20, lineHeight: 1.45, color: "var(--ink)", margin: 0, maxWidth: 340 }}>{s.t}</p>
            </Reveal>
          ))}
        </div>
        <Reveal show={step >= 4} isStatic={isStatic} delay={0.2} style={{ marginTop: 40 }}>
          <div style={{ fontSize: 15, color: "var(--ink-muted)" }}>Diagrams are schematic. Models run with SEAWAT / MODFLOW 6<span className="cite">[27][28]</span>; the emulator follows standard practice<span className="cite">[35][36]</span>.</div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
