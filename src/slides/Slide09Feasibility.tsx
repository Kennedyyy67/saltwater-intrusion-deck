import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

const GATES = [
  { t: "Can we get the 2010 per-well table?", d: "Retrievability from the regional bureau." },
  { t: "Are coordinates and depths complete?", d: "Across the permit and inventory sources." },
  { t: "Will the city share its 2026 lab results?", d: "Under a data-sharing agreement." },
  { t: "Can the published model run at our wells?", d: "The one check that can force a redesign." },
];

const COST = [
  "No hardware purchase",
  "No field instruments",
  "No laboratory",
  "Open-source stack, end to end",
  "One institutional data request",
];

export default function Slide09Feasibility({ step, isStatic }: SlideProps) {
  const meta = getMeta("09");
  const lit = (i: number) => isStatic || step >= i + 1;
  return (
    <SlideFrame meta={meta} title="Four checks decide if the plan survives">
      <div style={{ position: "absolute", left: 0, top: 56, width: 920 }}>
        <div style={{ position: "relative", paddingLeft: 60 }}>
          <div style={{ position: "absolute", left: 17, top: 18, bottom: 18, width: 2, background: "var(--hairline)" }} />
          {/* progress fills down the timeline as each gate is passed */}
          <div style={{ position: "absolute", left: 17, top: 18, bottom: 18, width: 2, background: "var(--accent)", transformOrigin: "top", transform: `scaleY(${isStatic ? 1 : Math.min(1, Math.max(0, step - 1) / 3)})`, transition: isStatic ? undefined : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }} />
          {GATES.map((g, i) => (
            <Reveal key={g.t} show={step >= i + 1} isStatic={isStatic}>
              <div style={{ position: "relative", padding: "0 0 34px 0" }}>
                <span className="tabular" style={{ position: "absolute", left: -60, top: 0, width: 36, height: 36, borderRadius: 18, background: lit(i) ? "var(--accent)" : "var(--surface)", color: lit(i) ? "#fff" : "var(--ink-muted)", border: lit(i) ? "none" : "1.5px solid var(--hairline)", transition: "background 0.4s, color 0.4s", display: "grid", placeItems: "center", fontSize: 15, fontWeight: 500, boxShadow: "0 0 0 5px var(--canvas)" }}>{i + 1}</span>
                <h2 className="h3" style={{ fontSize: 24 }}>{g.t}</h2>
                <p className="p" style={{ margin: "4px 0 0" }}>{g.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal show={step >= 4} isStatic={isStatic} delay={0.15} style={{ marginTop: 14 }}>
          <div className="rule-left rule-accent">
            <div style={{ fontSize: 15, color: "var(--accent)", fontWeight: 600, marginBottom: 6 }}>Honest stopping rule</div>
            <p style={{ fontSize: 20, lineHeight: 1.5, margin: 0 }}>If validation does not survive, the study falls back to the tiered forecast with the analytical floor and the cross-section instrument. Still a first for the Philippines, at no extra cost.</p>
          </div>
        </Reveal>
      </div>

      <div className="hero" style={{ position: "absolute", left: 1040, top: 70, width: 672, padding: "34px 40px 34px" }}>
        <div style={{ fontSize: 17, color: "var(--ink-muted)" }}>Total budget</div>
        <div className="tabular" style={{ fontSize: 64, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1.1, marginTop: 6, color: "var(--accent)" }}>under PHP 5,000</div>
        <p style={{ fontSize: 18, color: "var(--ink-secondary)", lineHeight: 1.5, margin: "10px 0 24px" }}>Compute for the calibration ensemble and printing of the proposal package.</p>
        {COST.map((c) => (
          <div key={c} style={{ padding: "13px 0", borderTop: "1px solid var(--hairline-soft)", fontSize: 19, color: "var(--ink)" }}>{c}</div>
        ))}
      </div>
    </SlideFrame>
  );
}
