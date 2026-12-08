import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { CountUp, PopG, Reveal } from "../components/MotionPrimitives";

const COLS = 20;
const TOTAL = 267;

function Waffle({ isStatic }: { isStatic: boolean }) {
  const dots = Array.from({ length: TOTAL }, (_, i) => i);
  // the 12 compliant wells are spread so they read as "scattered", not a block
  const okSet = new Set([5, 31, 58, 77, 103, 129, 150, 176, 198, 221, 243, 262]);
  return (
    <svg viewBox="0 0 560 356" width="100%" role="img" aria-label="267 wells, 12 met the drinking-water standard">
      <rect x="2" y="2" width="556" height="352" rx="12" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      {dots.map((i) => {
        const x = 22 + (i % COLS) * 27.1;
        const y = 20 + Math.floor(i / COLS) * 24.4;
        const ok = okSet.has(i);
        // grey wells cascade in row by row, then the 12 compliant ones pop last
        return (
          <PopG key={i} isStatic={isStatic} delay={ok ? 1.25 + (i / TOTAL) * 0.5 : 0.15 + (i / TOTAL) * 0.9}>
            {ok && <circle cx={x} cy={y} r="11" fill="var(--accent)" opacity="0.14" />}
            <circle cx={x} cy={y} r={ok ? 7.5 : 5.2} fill={ok ? "var(--accent)" : "var(--ink-muted)"} opacity={ok ? 1 : 0.18} />
          </PopG>
        );
      })}
    </svg>
  );
}

export default function Slide02Background({ step, isStatic }: SlideProps) {
  const meta = getMeta("02");
  return (
    <SlideFrame meta={meta} title="Iloilo cannot say which coastal well turns salty next">
      <div style={{ position: "absolute", left: 0, top: 70, width: 790 }} className="hero">
        <div style={{ padding: "30px 34px 28px" }}>
          <Waffle isStatic={isStatic} />
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 22 }}>
            <span className="tabular" style={{ fontSize: 84, fontWeight: 500, letterSpacing: "-0.04em", color: "var(--accent)", lineHeight: 1 }}><CountUp to={12} isStatic={isStatic} delay={1.2} duration={0.8} /> / <CountUp to={267} isStatic={isStatic} delay={0.15} duration={1.0} /></span>
            <span style={{ fontSize: 20, color: "var(--ink-secondary)", lineHeight: 1.4 }}>wells met the national<br />drinking-water standard<span className="cite">[1]</span></span>
          </div>
          <div style={{ fontSize: 16, color: "var(--ink-muted)", marginTop: 14 }}>2010 assessment, four coastal districts. Worst reading: 29 times the limit.</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 900, top: 90, width: 816 }}>
        <Reveal show={step >= 1} isStatic={isStatic}>
          <div className="rule-top">
            <span className="num">01</span>
            <h2 className="h3" style={{ marginTop: 8 }}>A lab test reports a loss, not a risk.</h2>
            <p className="p">Once salt reaches a well screen, the well stays brackish for decades. Today’s only tool runs after the damage is done.</p>
          </div>
        </Reveal>
        <Reveal show={step >= 2} isStatic={isStatic} style={{ marginTop: 48 }}>
          <div className="rule-top">
            <span className="num">02</span>
            <h2 className="h3" style={{ marginTop: 8 }}>No basis for choosing which wells to test first.</h2>
            <p className="p">The city can afford about a thousand tests this quarter across 25 barangays<span className="cite">[7]</span>. It cannot test every well every year.</p>
          </div>
        </Reveal>
        <Reveal show={step >= 2} isStatic={isStatic} delay={0.12} style={{ marginTop: 56 }}>
          <div className="rule-left rule-accent">
            <div style={{ fontSize: 21, lineHeight: 1.5, color: "var(--ink)" }}>The city is now buying desalination plants instead of a forecast<span className="cite">[6]</span>.</div>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
