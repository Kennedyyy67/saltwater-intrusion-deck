import { getMeta, type SlideProps } from "../tokens";
import { HeroIn, MaskLine, Reveal } from "../components/MotionPrimitives";
import SdgBadges from "../components/SdgBadges";
import AquiferSection from "../components/AquiferSection";

const MEMBERS = ["Ryuske Sendo R. Fabros", "Earl Shanlie D. Nengasca", "John Mark S. Panganiban", "Michael John D. Ramos", "Nathan Jez E. Sarrosa"];

export default function Slide01Cover({ isStatic }: SlideProps) {
  getMeta("01");
  return (
    <div className="slide-pad" style={{ flexDirection: "row", gap: 72, alignItems: "center" }}>
      <div style={{ flex: "0 0 800px" }}>
        <div className="eyebrow" style={{ marginBottom: 28 }}><span className="dash" />Concept proposal defense, CC 208</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 60, lineHeight: 1.04, letterSpacing: "-0.028em", margin: 0 }}>
          <MaskLine isStatic={isStatic}>Selective Saltwater</MaskLine>
          <MaskLine isStatic={isStatic} delay={0.07}>Intrusion Forecasting</MaskLine>
        </h1>
        <Reveal show isStatic={isStatic} delay={0.3}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 28, lineHeight: 1.3, letterSpacing: "-0.015em", color: "var(--ink-secondary)", margin: "20px 0 0", fontWeight: 500 }}>
            Using Surrogate Modeling and Data-Dependent Abstention for Coastal Wells in Iloilo
          </p>
        </Reveal>
        <Reveal show isStatic={isStatic} delay={0.42}>
          <p style={{ fontSize: 23, lineHeight: 1.5, color: "var(--ink-secondary)", margin: "36px 0 0", maxWidth: 700 }}>
            We forecast which coastal wells may turn salty, and we say “we can’t tell” when the data fall short.
          </p>
        </Reveal>
        <Reveal show isStatic={isStatic} delay={0.48}>
          <div style={{ marginTop: 36 }}>
            <SdgBadges goals={[6, 13, 11]} />
          </div>
        </Reveal>
        <Reveal show isStatic={isStatic} delay={0.54}>
          <div className="rule-top" style={{ marginTop: 30, width: 640 }}>
            <div style={{ fontSize: 17, fontWeight: 600, color: "var(--ink)" }}>BSCS 3B, Group 5</div>
            <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 24px", fontSize: 17, color: "var(--ink-secondary)" }}>
              {MEMBERS.map((m) => <span key={m}>{m}</span>)}
            </div>
          </div>
        </Reveal>
      </div>
      <HeroIn isStatic={isStatic} delay={0.2} style={{ flex: 1, minWidth: 0 }}>
        <div className="hero" style={{ padding: "28px 28px 22px" }}>
          <div style={{ height: 520 }}>
            <AquiferSection isStatic={isStatic} wells dims labels={false} wellsFlag />
          </div>
          <div style={{ fontSize: 17, color: "var(--ink-secondary)", marginTop: 12, lineHeight: 1.45 }}>
            Two wells, about 400 m from shore, with the same water level. One screen sits above the salt water, the other below it.
          </div>
        </div>
      </HeroIn>
    </div>
  );
}
