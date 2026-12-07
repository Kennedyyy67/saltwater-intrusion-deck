import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

const SO = [
  { n: "SO 01", t: "Build the well record", d: "One database from five sources. Every field keeps its origin, and each well is tiered by what it actually knows.", o: "Objective 1" },
  { n: "SO 02", t: "Model the wedge", d: "An analytical wedge per well as the floor. A benchmark-checked 2-D cross-section as the upgrade.", o: "Objectives 2 and 3" },
  { n: "SO 03", t: "Make it fast and explainable", d: "A surrogate that emulates the cross-section, plus a breakdown of which input drives the uncertainty.", o: "Objective 4" },
  { n: "SO 04", t: "Forecast, abstain, validate", d: "A 5, 10 and 20-year probability or a named refusal, graded by a 16-year hindcast, delivered as an interactive cross-section.", o: "Objectives 5 to 7" },
];

export default function Slide03Objectives({ step, isStatic }: SlideProps) {
  const meta = getMeta("03");
  return (
    <SlideFrame meta={meta} title="Build a per-well forecast that knows its limits">
      <div className="hero" style={{ position: "absolute", left: 0, top: 70, width: 1500, padding: "30px 40px 32px 44px", borderLeft: "5px solid var(--accent)" }}>
        <div className="num">General objective</div>
        <p style={{ fontFamily: "var(--font-display)", fontSize: 29, lineHeight: 1.36, letterSpacing: "-0.015em", margin: "12px 0 0", fontWeight: 500 }}>
          Design and test a per-well saltwater forecast that accounts for sinking land and refuses to answer when the data are too thin, then use it to produce the first dated forecast for Iloilo City’s coastal wells.
        </p>
      </div>
      <div style={{ position: "absolute", left: 0, top: 360, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "52px 72px" }}>
        {SO.map((s, i) => (
          <Reveal key={s.n} show={step >= (i < 2 ? 1 : 2)} isStatic={isStatic} delay={i % 2 ? 0.1 : 0}>
            <div className="rule-top">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="num">{s.n}</span>
                <span style={{ fontSize: 15, color: "var(--ink-muted)" }}>{s.o}</span>
              </div>
              <h2 className="h3" style={{ marginTop: 8 }}>{s.t}</h2>
              <p className="p">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
