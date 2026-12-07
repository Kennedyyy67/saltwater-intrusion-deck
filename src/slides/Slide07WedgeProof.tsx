import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";
import AquiferSection from "../components/AquiferSection";

const STEPS = [
  { n: "1", t: "Fresh water floats on salt water.", d: "The interface sits about 40 times as deep below sea level as the fresh water stands above it. Here: 1.2 m of head, so 48 m." },
  { n: "2", t: "Screen depth decides, not distance.", d: "Both wells are about 400 m inland. The dug well’s screen at 8 m draws fresh water. The tube well’s at 60 m sits below the interface." },
  { n: "3", t: "Sinking land pushes the salt up.", d: "8.8 mm a year for 20 years lowers the ground 0.18 m. At 40 to 1, that is roughly 7 m of interface rise." },
];

export default function Slide07WedgeProof({ step, isStatic }: SlideProps) {
  const meta = getMeta("07");
  return (
    <SlideFrame meta={meta} title="Same distance from shore, opposite outcomes">
      <div className="hero" style={{ position: "absolute", left: 0, top: 50, width: 1100, padding: "26px 28px 20px" }}>
        <div style={{ height: 630 }}>
          <AquiferSection isStatic={isStatic} interfaceDraw={isStatic || step >= 1} dims={isStatic || step >= 1} labels={isStatic || step >= 1} wells={isStatic || step >= 2} rise={isStatic || step >= 3} />
        </div>
        <div style={{ fontSize: 15, color: "var(--ink-muted)", marginTop: 8 }}>Illustrative geometry from the Ghyben-Herzberg relation<span className="cite">[9][10]</span>; vertical scale exaggerated. Subsidence rate from Sulapas et al.<span className="cite">[18]</span></div>
      </div>
      <div style={{ position: "absolute", left: 1170, top: 70, width: 542, display: "flex", flexDirection: "column", gap: 40 }}>
        {STEPS.map((s, i) => (
          <Reveal key={s.n} show={step >= i + 1} isStatic={isStatic}>
            <div className="rule-top" style={{ borderColor: step >= i + 1 || isStatic ? "var(--accent)" : "var(--hairline)" }}>
              <span className="num">Step {s.n}</span>
              <h2 className="h3" style={{ marginTop: 8 }}>{s.t}</h2>
              <p className="p" style={{ fontSize: 19 }}>{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
