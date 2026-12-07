import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

const FIELDS = [
  { f: "Well location and barangay", from: "MGB source inventory (coded ID)" },
  { f: "Screen depth, use, permitted extraction", from: "NWRB permits, city survey" },
  { f: "Salinity or chloride result and date", from: "MGB 2010 survey, city 2026 tests" },
  { f: "Water level at the well", from: "PhiGO / AquiMod, 13 locations" },
  { f: "Land motion and rainfall", from: "Sentinel-1, hydrologic series" },
];

const TIERS = [
  { n: "01", t: "Well database", d: "Five sources, one record. Every field keeps its origin, method and uncertainty. Each well is tiered A, B or C by what it knows." },
  { n: "02", t: "Wedge models", d: "An analytical wedge per well as the floor. A 2-D variable-density cross-section as the upgrade, trusted only after a benchmark check." },
  { n: "03", t: "Surrogate and variance", d: "A fast emulator of the cross-section, plus a breakdown of which input the uncertainty comes from." },
  { n: "04", t: "Forecast", d: "A probability and year window, or a named refusal. Outputs: risk class, ranked testing list, cross-section instrument, skill report." },
];

export default function Slide05Architecture({ step, isStatic }: SlideProps) {
  const meta = getMeta("05");
  return (
    <SlideFrame meta={meta} title="One well record feeds four building blocks">
      <div className="hero" style={{ position: "absolute", left: 0, top: 60, width: 880, padding: "30px 36px 30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid var(--hairline-soft)", paddingBottom: 16 }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 25, fontWeight: 600, letterSpacing: "-0.02em" }}>One well, one record</span>
          <span className="chip soft">Tier A, B or C</span>
        </div>
        {FIELDS.map((r, i) => (
          <Reveal key={r.f} show isStatic={isStatic} delay={0.25 + i * 0.07} y={8}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 20, alignItems: "center", padding: "17px 0", borderBottom: "1px solid var(--hairline-soft)" }}>
              <span style={{ fontSize: 19, color: "var(--ink)" }}>{r.f}</span>
              <span className="chip">{r.from}</span>
            </div>
          </Reveal>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, marginTop: 28 }}>
          {[
            { k: "A", d: "Per well: has coordinates and depth", g: <circle cx="14" cy="14" r="7" fill="var(--accent)" /> },
            { k: "B", d: "Depth class: depth, no exact point", g: <circle cx="14" cy="14" r="7" fill="none" stroke="var(--accent)" strokeWidth="2.4" /> },
            { k: "C", d: "Barangay class: only the barangay is known", g: <circle cx="14" cy="14" r="11" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 3" /> },
          ].map((t) => (
            <div key={t.k} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <svg width="28" height="28" style={{ flex: "none", marginTop: 2 }}>{t.g}</svg>
              <div><div style={{ fontWeight: 600, fontSize: 18 }}>Tier {t.k}</div><div style={{ fontSize: 15, color: "var(--ink-secondary)", lineHeight: 1.4, marginTop: 2 }}>{t.d}</div></div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 15, color: "var(--ink-muted)", marginTop: 22 }}>
          Sources: MGB 2010 assessment<span className="cite">[1]</span>, water source inventory<span className="cite">[58]</span>, groundwater levels<span className="cite">[16]</span>, subsidence<span className="cite">[18]</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 960, top: 70, width: 752, display: "flex", flexDirection: "column", gap: 34 }}>
        {TIERS.map((t, i) => (
          <Reveal key={t.n} show={step >= i + 1} isStatic={isStatic}>
            <div className="rule-top" style={{ display: "grid", gridTemplateColumns: "56px 1fr", columnGap: 10 }}>
              <span className="num" style={{ paddingTop: 6 }}>{t.n}</span>
              <div>
                <h2 className="h3">{t.t}</h2>
                <p className="p" style={{ fontSize: 18 }}>{t.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
