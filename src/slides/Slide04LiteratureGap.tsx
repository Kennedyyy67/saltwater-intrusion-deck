import { Check, X } from "lucide-react";
import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

type Row = { work: string; ref: string; marks: [boolean, boolean, boolean, boolean]; limit: string };

const PRIOR: Row[] = [
  { work: "Insigne and Kim, Manila Bay", ref: "[20]", marks: [false, false, true, false], limit: "3-D model that shows where the salt is now" },
  { work: "Scholze et al., Cebu", ref: "[21]", marks: [false, false, true, false], limit: "2-D model that maps how far the chloride line has moved" },
  { work: "Condor et al., GALDIT index, Cebu", ref: "[22]", marks: [false, false, true, false], limit: "A vulnerability score, not a forecast" },
  { work: "Person et al., Nantucket (abroad)", ref: "[41]", marks: [true, false, false, false], limit: "Names the year a well screen is invaded, but not in the Philippines" },
];

const HEAD = ["Dated per-well forecast", "Subsidence included", "Philippine setting", "Graded on later lab data"];

function Mark({ ok }: { ok: boolean }) {
  return ok
    ? <Check size={22} strokeWidth={2.4} color="var(--accent)" />
    : <X size={20} strokeWidth={2} color="var(--ink-muted)" style={{ opacity: 0.55 }} />;
}

export default function Slide04LiteratureGap({ step, isStatic }: SlideProps) {
  const meta = getMeta("04");
  return (
    <SlideFrame meta={meta} title="No Philippine study forecasts a single well, then grades it">
      <div className="hero" style={{ position: "absolute", left: 0, top: 64, width: 1712, overflow: "hidden" }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 420 }}>Prior work</th>
              {HEAD.map((h) => <th key={h} style={{ textAlign: "center", width: 150 }}>{h}</th>)}
              <th>What it leaves open</th>
            </tr>
          </thead>
          <tbody>
            {PRIOR.map((r) => (
              <tr key={r.work}>
                <td className="strong">{r.work}<span className="cite">{r.ref}</span></td>
                {r.marks.map((m, i) => <td key={i} style={{ textAlign: "center" }}><span style={{ display: "inline-flex" }}><Mark ok={m} /></span></td>)}
                <td style={{ fontSize: 18 }}>{r.limit}</td>
              </tr>
            ))}
            <tr className={step >= 1 ? "hl" : ""} style={{ transition: "background 0.4s" }}>
              <td className="strong" style={{ opacity: isStatic || step >= 1 ? 1 : 0.16, transition: "opacity 0.45s" }}>This study</td>
              {[0, 1, 2, 3].map((i) => (
                <td key={i} style={{ textAlign: "center", opacity: isStatic || step >= 1 ? 1 : 0.16, transition: `opacity 0.45s ${0.08 * (i + 1)}s` }}>
                  <span style={{ display: "inline-flex" }}><Check size={24} strokeWidth={2.6} color="var(--accent)" /></span>
                </td>
              ))}
              <td className="accent" style={{ fontSize: 18, opacity: isStatic || step >= 1 ? 1 : 0.16, transition: "opacity 0.45s" }}>Proposed method; its result may be null</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Reveal show={step >= 2} isStatic={isStatic} style={{ position: "absolute", left: 0, top: 560, width: 1500 }}>
        <div className="rule-left rule-accent">
          <p style={{ fontSize: 23, lineHeight: 1.5, margin: 0, color: "var(--ink)" }}>
            Our contribution has three parts: the dated per-well probability as the headline output, the subsidence term as an experiment that may come back null, and a validation design that grades the frozen forecast on later lab results.
          </p>
        </div>
      </Reveal>
    </SlideFrame>
  );
}
