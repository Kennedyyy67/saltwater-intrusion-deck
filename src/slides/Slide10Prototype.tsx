import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { HeroIn, Reveal } from "../components/MotionPrimitives";

const media = (f: string) => `./media/${f}`; // relative: works with base "./" and file:// PDF export

export default function Slide10Prototype({ step, isStatic }: SlideProps) {
  const meta = getMeta("10");
  return (
    <SlideFrame meta={meta} title="The cross-section instrument is the deliverable">
      <HeroIn isStatic={isStatic} delay={0.12} style={{ position: "absolute", left: 0, top: 44, width: 1080 }}>
        <div className="hero" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 24px", borderBottom: "1px solid var(--hairline-soft)" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 19 }}>Coastal cross-section sandbox, year 2036</span>
            <span style={{ display: "flex", gap: 8 }}><span className="chip accent">W-02 selected</span><span className="chip">Surrogate (+Sink)</span></span>
          </div>
          <img src={media("demo-cross-section.png")} alt="Coastal well cross-section sandbox showing the 2D salinity field, CAD well bores, and inspector drawer" style={{ display: "block", width: "100%" }} />
        </div>
      </HeroIn>

      <div style={{ position: "absolute", left: 1150, top: 44, width: 562 }}>
        <Reveal show={step >= 1} isStatic={isStatic}>
          <div className="rule-top">
            <div className="num">Well-level forecast with uncertainty</div>
            <img src={media("crop-verdict.png")} alt="Inspector verdict card showing chloride forecast, range, and exceedance year" style={{ width: "100%", maxHeight: 230, objectFit: "contain", objectPosition: "left top", marginTop: 10, borderRadius: 10, border: "1px solid var(--hairline-soft)", background: "var(--surface)" }} />
          </div>
        </Reveal>
        <Reveal show={step >= 1} isStatic={isStatic} delay={0.1} style={{ marginTop: 18 }}>
          <div className="rule-top">
            <div className="num">Missing inputs: abstains instead of guessing</div>
            <img src={media("crop-abstain.png")} alt="Inspector verdict card showing ABSTAIN — Refused to Forecast when required well inputs are missing" style={{ width: "100%", maxHeight: 200, objectFit: "contain", objectPosition: "left top", marginTop: 10, borderRadius: 10, border: "1px solid var(--hairline-soft)", background: "var(--surface)" }} />
          </div>
        </Reveal>
        <Reveal show={step >= 1} isStatic={isStatic} delay={0.2} style={{ marginTop: 18 }}>
          <div className="rule-left rule-accent" style={{ fontSize: 17, lineHeight: 1.5, color: "var(--ink)" }}>
            Synthetic scenario with illustrative values, not results. Live demo on localhost:5176. For deeper questions, press G for the backup slides.
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
