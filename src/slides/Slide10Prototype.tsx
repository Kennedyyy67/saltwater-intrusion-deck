import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";
import AquiferSection from "../components/AquiferSection";

function Scrubber({ isStatic }: { isStatic: boolean }) {
  const years = [2026, 2031, 2036, 2041, 2046];
  return (
    <svg viewBox="0 0 560 56" width="100%" height="56" role="img" aria-label="Timeline scrubber from 2026 to 2046">
      <line x1="16" y1="22" x2="544" y2="22" stroke="var(--hairline)" strokeWidth="3" strokeLinecap="round" />
      {/* filled part and thumb travel 2031 -> 2041 and back on a loop, like the live instrument */}
      <rect x="16" y="20.5" width="132" height="3" rx="1.5" fill="var(--accent)" className={isStatic ? undefined : "anim-scrub-fill"} />
      {years.map((y, i) => (
        <g key={y}>
          <line x1={16 + i * 132} y1="30" x2={16 + i * 132} y2="36" stroke="var(--ink-muted)" />
          <text x={16 + i * 132} y="52" textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} fontSize="13" fill="var(--ink-muted)" fontFamily="var(--font-mono)">{y}</text>
        </g>
      ))}
      <g className={isStatic ? undefined : "anim-scrub"} style={{ ["--travel" as string]: "264px" }}>
        <circle cx="148" cy="22" r="9" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3" />
      </g>
    </svg>
  );
}

function TestingList() {
  const rows = [
    { r: 1, t: "A", c: "High", w: 46 }, { r: 2, t: "A", c: "High", w: 38 }, { r: 3, t: "B", c: "Medium", w: 28 }, { r: 4, t: "C", c: "Medium", w: 20 }, { r: 5, t: "B", c: "Declined", w: 0 },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "40px 56px 1fr 90px", fontSize: 13, color: "var(--ink-muted)", padding: "0 0 8px", borderBottom: "1px solid var(--hairline-soft)" }}>
        <span>Rank</span><span>Tier</span><span>Risk class</span><span style={{ textAlign: "right" }}>Window</span>
      </div>
      {rows.map((x) => (
        <div key={x.r} style={{ display: "grid", gridTemplateColumns: "40px 56px 1fr 90px", alignItems: "center", padding: "9px 0", borderBottom: "1px solid var(--hairline-soft)", fontSize: 16 }}>
          <span className="tabular" style={{ color: "var(--ink-muted)" }}>{x.r}</span>
          <span className="chip soft" style={{ width: 28, textAlign: "center", padding: "2px 0" }}>{x.t}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 90, height: 8, borderRadius: 4, background: "var(--hairline-soft)", display: "inline-block", overflow: "hidden" }}><span style={{ display: "block", width: `${x.w * 2}%`, height: "100%", background: "var(--accent)" }} /></span>
            <span style={{ color: "var(--ink-secondary)", fontSize: 15 }}>{x.c}</span>
          </span>
          <span className="tabular" style={{ textAlign: "right", color: "var(--ink-muted)" }}>{x.c === "Declined" ? "none" : "to be set"}</span>
        </div>
      ))}
    </div>
  );
}

function Reliability() {
  return (
    <svg viewBox="0 0 220 180" width="100%" height="170" role="img" aria-label="Empty reliability diagram">
      <rect x="30" y="8" width="170" height="140" fill="none" stroke="var(--hairline)" />
      <line x1="30" y1="148" x2="200" y2="8" stroke="var(--ink-muted)" strokeDasharray="4 4" />
      <text x="115" y="170" textAnchor="middle" fontSize="12" fill="var(--ink-muted)" fontFamily="var(--font-body)">Stated probability</text>
      <text x="10" y="80" fontSize="12" fill="var(--ink-muted)" fontFamily="var(--font-body)" transform="rotate(-90 10 80)" textAnchor="middle">Observed</text>
      <text x="115" y="100" textAnchor="middle" fontSize="13" fill="var(--ink-muted)" fontFamily="var(--font-body)">fills in after the hindcast</text>
    </svg>
  );
}

export default function Slide10Prototype({ step, isStatic }: SlideProps) {
  const meta = getMeta("10");
  return (
    <SlideFrame meta={meta} title="The cross-section instrument is the deliverable">
      <div className="hero" style={{ position: "absolute", left: 0, top: 44, width: 1030, padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 24px", borderBottom: "1px solid var(--hairline-soft)" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 19 }}>Well cross-section</span>
          <span style={{ display: "flex", gap: 8 }}><span className="chip accent">RCP2.6</span><span className="chip">RCP8.5</span></span>
        </div>
        <div style={{ height: 520, padding: "6px 14px 0" }}>
          <AquiferSection isStatic={isStatic} wells dims labels={false} wellsFlag />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 28, padding: "10px 24px 14px", borderTop: "1px solid var(--hairline-soft)", alignItems: "center" }}>
          <Scrubber isStatic={isStatic} />
          <div style={{ fontSize: 15, lineHeight: 1.5, color: "var(--ink-secondary)" }}>
            <div>Drag the screen depth: <b className="tabular" style={{ color: "var(--ink)" }}>60 m</b></div>
            <div>Interface at this well, 2026: <b className="tabular" style={{ color: "var(--ink)" }}>48 m</b></div>
            <div style={{ color: "var(--ink-muted)" }}>Forecast appears here once validated</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1100, top: 44, width: 612 }}>
        <Reveal show={step >= 1} isStatic={isStatic}>
          <div className="rule-top">
            <div className="num">Ranked testing list</div>
            <div style={{ marginTop: 12 }}><TestingList /></div>
          </div>
        </Reveal>
        <Reveal show={step >= 1} isStatic={isStatic} delay={0.1} style={{ marginTop: 28 }}>
          <div className="rule-top">
            <div className="num">Skill report</div>
            <div style={{ marginTop: 6, maxWidth: 300 }}><Reliability /></div>
          </div>
        </Reveal>
        <Reveal show={step >= 1} isStatic={isStatic} delay={0.2} style={{ marginTop: 22 }}>
          <div className="rule-left rule-accent" style={{ fontSize: 17, lineHeight: 1.5, color: "var(--ink)" }}>
            Layout mockup with illustrative values, not results. The working instrument is Objective 7. For deeper questions, press G for the backup slides.
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
