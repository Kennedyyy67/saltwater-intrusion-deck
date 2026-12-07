import type { ReactNode } from "react";
import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";

const Cite = ({ n }: { n: string }) => <span className="cite">{n}</span>;

/* ---------------- A1 Budget and stack ---------------- */
export function A1Budget(_: SlideProps) {
  const meta = getMeta("a1");
  const rows = [
    { c: "Flow solver", t: <>SEAWAT<Cite n="[27]" /></>, t2: <>MODFLOW 6<Cite n="[28]" /></>, r: "2-D variable-density cross-section" },
    { c: "Calibration", t: <>Automatic calibration engine<Cite n="[29]" /></>, t2: null, r: "Fits the cross-section to the 2010 survey" },
    { c: "Sampling and sensitivity", t: <>SALib<Cite n="[39]" /></>, t2: <>Latin hypercube design<Cite n="[40]" /></>, r: "Variance breakdown of the forecast" },
    { c: "Emulator", t: <>Gaussian process<Cite n="[35]" /></>, t2: <>or polynomial chaos<Cite n="[36]" /></>, r: "Fast stand-in for the simulator" },
    { c: "Scripting and statistics", t: <>Python, SciPy, scikit-learn<Cite n="[63]" /></>, t2: null, r: "Pipeline, bootstrap, scoring" },
  ];
  return (
    <SlideFrame meta={meta} title="Everything runs on free, open-source tools">
      <div className="hero" style={{ position: "absolute", left: 0, top: 64, width: 1130, overflow: "hidden" }}>
        <table className="table">
          <thead><tr><th>Component</th><th>Tool</th><th>What it does</th><th>Cost</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.c}>
                <td className="strong">{r.c}</td>
                <td>{r.t}{r.t2 ? <><br />{r.t2}</> : null}</td>
                <td style={{ fontSize: 18 }}>{r.r}</td>
                <td><span className="chip soft">Free</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ position: "absolute", left: 1230, top: 80, width: 482 }}>
        <div className="rule-top rule-accent">
          <div style={{ fontSize: 17, color: "var(--ink-muted)" }}>Total budget</div>
          <div className="tabular" style={{ fontSize: 52, fontWeight: 500, letterSpacing: "-0.04em", color: "var(--accent)", lineHeight: 1.15, marginTop: 4 }}>under PHP 5,000</div>
          <p className="p">Compute for the calibration ensemble and printing of the proposal package.</p>
        </div>
        <div className="rule-top" style={{ marginTop: 36 }}>
          <p className="p" style={{ margin: 0 }}>No hardware purchase, no field instruments, no laboratory. The study runs on public records plus one institutional data request.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- A2 Statistical treatment ---------------- */
export function A2Stats(_: SlideProps) {
  const meta = getMeta("a2");
  const hero = [{ v: "α = 0.05", l: "significance level" }, { v: "1,000", l: "bootstrap resamples for coverage statistics" }, { v: "16 yr", l: "hindcast, 2010 to 2026" }];
  const blocks = [
    { t: "Forecast quality", d: "Precision, recall and F1 per tier and per horizon, with Wilson intervals." },
    { t: "Probability calibration", d: <>Brier score split into reliability and resolution<Cite n="[46]" />, plus a reliability diagram.</> },
    { t: "Beating the baseline", d: <>Paired per-barangay bootstrap against the index baseline<Cite n="[22]" />, a Wilcoxon signed-rank test on paired per-well calls, and the land-motion ablation margin.</> },
    { t: "Is abstention informative?", d: <>Error rate of the wells the model declined vs. the ones it answered<Cite n="[47]" /><Cite n="[48]" />. This number decides whether refusing is useful or decorative.</> },
  ];
  return (
    <SlideFrame meta={meta} title="How we judge the forecast, in plain terms">
      <div className="hero" style={{ position: "absolute", left: 0, top: 56, width: 1712, padding: "28px 44px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 40 }}>
        {hero.map((h) => (
          <div key={h.l}>
            <div className="tabular" style={{ fontSize: 54, fontWeight: 500, letterSpacing: "-0.035em", color: "var(--accent)", lineHeight: 1.1 }}>{h.v}</div>
            <div style={{ fontSize: 17, color: "var(--ink-secondary)", marginTop: 6 }}>{h.l}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: 270, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "44px 72px" }}>
        {blocks.map((b, i) => (
          <div key={b.t} className="rule-top">
            <span className="num">0{i + 1}</span>
            <h2 className="h3" style={{ marginTop: 6 }}>{b.t}</h2>
            <p className="p" style={{ fontSize: 18 }}>{b.d}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 14, fontSize: 16, color: "var(--ink-muted)" }}>
        Whole barangays are held out, not single wells, because neighbouring wells share an aquifer<Cite n="[49]" />. Python with SciPy and scikit-learn<Cite n="[63]" />.
      </div>
    </SlideFrame>
  );
}

/* ---------------- A3 Trade-off ---------------- */
function profile(rise = 0): string {
  let d = "";
  for (let xp = 0; xp <= 1406; xp += 20) {
    const z = Math.sqrt(5.76 * xp) - rise;
    if (z < 0) continue;
    d += `${d ? "L" : "M"}${(300 - 0.2 * xp).toFixed(1)},${(30 + 2.6 * z).toFixed(1)} `;
  }
  return d;
}

function Panel({ mixing }: { mixing: boolean }) {
  return (
    <svg viewBox="0 0 340 280" width="100%" role="img" aria-label={mixing ? "Density-dependent model with a mixing zone" : "Sharp interface model"}>
      <rect x="20" y="30" width="280" height="234" fill="var(--fresh)" />
      <path d={`${profile()} L300,264 Z`} fill="var(--salt)" />
      <rect x="300" y="30" width="30" height="234" fill="var(--salt)" opacity="0.6" />
      <line x1="20" y1="30" x2="330" y2="30" stroke="var(--ink-muted)" strokeDasharray="2 5" />
      {mixing ? (
        <>
          {[26, 18, 11, 5].map((w, i) => <path key={i} d={profile()} fill="none" stroke="var(--ink)" strokeWidth={w} opacity="0.07" strokeLinecap="round" />)}
          <path d={profile()} fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="2 4" />
        </>
      ) : (
        <path d={profile()} fill="none" stroke="var(--ink)" strokeWidth="2.6" />
      )}
      <line x1="20" y1="264" x2="330" y2="264" stroke="var(--ink)" strokeWidth="1.2" />
    </svg>
  );
}

export function A3Tradeoff(_: SlideProps) {
  const meta = getMeta("a3");
  return (
    <SlideFrame meta={meta} title="Why not simulate every well in full?">
      <div className="hero" style={{ position: "absolute", left: 0, top: 56, width: 1000, padding: "28px 36px 26px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 40 }}>
          <div>
            <Panel mixing={false} />
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, marginTop: 8 }}>Sharp interface</div>
            <div style={{ fontSize: 17, color: "var(--ink-secondary)", lineHeight: 1.45 }}>One line. Cheap and closed-form, per well.</div>
          </div>
          <div>
            <Panel mixing />
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, marginTop: 8 }}>Density-dependent</div>
            <div style={{ fontSize: 17, color: "var(--ink-secondary)", lineHeight: 1.45 }}>Resolves the mixing zone. Slow to run.</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 1100, top: 62, width: 612, display: "flex", flexDirection: "column", gap: 34 }}>
        <div className="rule-top">
          <h2 className="h3">The cheap model errs on the safe side.</h2>
          <p className="p" style={{ fontSize: 18 }}>A sharp interface marks the 50% seawater line, not the first detectable chloride, so it predicts safety slightly too long<Cite n="[25]" />.</p>
        </div>
        <div className="rule-top">
          <h2 className="h3">The accurate model is too slow to repeat.</h2>
          <p className="p" style={{ fontSize: 18 }}>We need it per well, per scenario and per uncertainty draw. A full 2-D run each time is out of reach<Cite n="[35]" /><Cite n="[24]" />.</p>
        </div>
        <div className="rule-top rule-accent">
          <h2 className="h3">Our route: floor, upgrade, emulator.</h2>
          <p className="p" style={{ fontSize: 18 }}>The analytical wedge is the declared floor. The cross-section is the upgrade. An emulator makes the upgrade affordable everywhere.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- A4 Ethics, privacy, scope ---------------- */
export function A4Ethics(_: SlideProps) {
  const meta = getMeta("a4");
  const pillars = [
    { t: "Privacy", d: "No personal data. Wells are infrastructure, and nothing is published at household-address resolution." },
    { t: "Fairness", d: "Wells we cannot locate stay in the study. Dropping them would favor the best-documented parts of the city." },
    { t: "Integrity", d: "Negative results are reported. The ranked testing list goes to the city before it is published. AI use is declared on the form." },
  ];
  const inScope = ["Existing public and institutional records", "Simulations on a limited coastal strip", "Arevalo, Molo, La Paz and the city proper"];
  const outScope = ["Field work, laboratory tests, instrument purchases", "Confirming actual water quality (lab testing does that)", "Address-level results for any household"];
  return (
    <SlideFrame meta={meta} title="Ethics, privacy and what is out of scope">
      <div style={{ position: "absolute", left: 0, top: 56, width: 1712, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 56 }}>
        {pillars.map((p, i) => (
          <div key={p.t} className="rule-top">
            <span className="num">0{i + 1}</span>
            <h2 className="h3" style={{ marginTop: 6 }}>{p.t}</h2>
            <p className="p" style={{ fontSize: 18 }}>{p.d}</p>
          </div>
        ))}
      </div>
      <div className="hero" style={{ position: "absolute", left: 0, top: 340, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
        {[{ h: "In scope", l: inScope, c: "var(--accent)" }, { h: "Explicitly outside scope", l: outScope, c: "var(--ink-muted)" }].map((col, k) => (
          <div key={col.h} style={{ padding: "28px 40px 30px", borderLeft: k ? "1px solid var(--hairline-soft)" : "none" }}>
            <div style={{ fontSize: 17, fontWeight: 600, color: col.c }}>{col.h}</div>
            {col.l.map((t) => <div key={t} style={{ fontSize: 20, color: "var(--ink)", padding: "12px 0", borderTop: "1px solid var(--hairline-soft)", marginTop: 12 }}>{t}</div>)}
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

/* ---------------- A5 Algorithms and data structures ---------------- */
export function A5Algorithms(_: SlideProps) {
  const meta = getMeta("a5");
  type Tag = "Applied" | "Adapted" | "Proposed";
  const rows: { s: string; a: ReactNode; r: string; tag: Tag }[] = [
    { s: "Well database and tiers", a: "Hash map on the coded inventory ID, then proximity and name matching", r: "Joins five schemas, assigns tier A, B or C", tag: "Adapted" },
    { s: "Analytical wedge", a: "Closed-form interface and toe relations, with a land-motion term", r: "Per-well interface depth, no calibration needed", tag: "Adapted" },
    { s: "Cross-section", a: "2-D finite-difference variable-density solver", r: "Upgrade, benchmark-checked before use", tag: "Applied" },
    { s: "Emulator", a: <>Gaussian process or polynomial chaos, Latin hypercube samples<Cite n="[35]" /><Cite n="[36]" /><Cite n="[40]" /></>, r: "Replaces repeated simulator calls", tag: "Applied" },
    { s: "Variance breakdown", a: <>Variance-based sensitivity indices<Cite n="[39]" /></>, r: "Says which input drives the uncertainty", tag: "Applied" },
    { s: "Forecast with abstention", a: <>Tiered output with a data-dependent refusal rule<Cite n="[47]" /><Cite n="[48]" /></>, r: "Answers, or names the missing input", tag: "Proposed" },
    { s: "Validation", a: <>Barangay-held-out hindcast, graded on post-freeze lab results<Cite n="[49]" /></>, r: "Scores the frozen forecast, abstentions included", tag: "Proposed" },
  ];
  return (
    <SlideFrame meta={meta} title="Algorithms and data structures behind the forecast"
      sub="The simulator is not our contribution. Our contribution is the per-well forecast that refuses when it should, and the way we grade it.">
      <div className="hero" style={{ position: "absolute", left: 0, top: 36, width: 1712, overflow: "hidden" }}>
        <table className="table">
          <thead><tr><th>Pipeline stage</th><th>Data structure or algorithm</th><th>Runtime role</th><th>Contribution</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.s} className={r.tag === "Proposed" ? "hl" : ""}>
                <td className="strong" style={{ padding: "12px 22px", fontSize: 18 }}>{r.s}</td>
                <td className={r.tag === "Proposed" ? "strong accent" : "strong"} style={{ padding: "12px 22px", fontSize: 17 }}>{r.a}</td>
                <td style={{ padding: "12px 22px", fontSize: 17 }}>{r.r}</td>
                <td style={{ padding: "12px 22px" }}><span className={`chip${r.tag === "Proposed" ? " accent" : ""}`}>{r.tag}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 4, borderTop: "1px solid var(--hairline-soft)", paddingTop: 14, fontSize: 17, color: "var(--ink-secondary)" }}>
        <b style={{ color: "var(--ink)" }}>Output contract:</b> every answer carries its tier and a probability with a year window, or a named refusal. Never a fabricated number.
      </div>
    </SlideFrame>
  );
}
