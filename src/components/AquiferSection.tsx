import { useId, useMemo } from "react";
import { DrawPath, FadeG } from "./MotionPrimitives";

/**
 * Real coastal-aquifer geometry (vertical cross-section, vertical exaggeration ~10x).
 * Interface depth follows the Ghyben-Herzberg relation z = 40*h and the Glover-type
 * shape z = sqrt(a*x') measured inland from the shore. Chosen so that at 400 m inland
 * the interface sits 48 m below sea level (the worked example in the proposal), and
 * the aquifer base at 90 m gives a toe ~1.4 km inland.
 */
export const GEO = { COAST: 760, PXM: 0.42, Y0: 120, PZ: 4.4, BASE_Z: 90, A: 5.76 };
const { COAST, PXM, Y0, PZ, BASE_Z, A } = GEO;
const BASE = Y0 + PZ * BASE_Z; // 516
const TOE_XP = (BASE_Z * BASE_Z) / A;
const xAt = (xp: number) => COAST - PXM * xp;
const yAt = (z: number) => Y0 + PZ * z;
const zAt = (xp: number) => Math.sqrt(A * xp);
const groundY = (x: number) => 98 + (x - 40) * (12 / 720);

function interfacePts(riseM = 0): [number, number][] {
  const pts: [number, number][] = [];
  for (let xp = 0; xp <= TOE_XP + 0.1; xp += 14) {
    const z = zAt(xp) - riseM;
    if (z < 0) continue;
    pts.push([xAt(xp), yAt(z)]);
  }
  return pts;
}
const toPath = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

export interface AquiferProps {
  isStatic: boolean;
  wells?: boolean;
  dims?: boolean;
  labels?: boolean;
  rise?: boolean;
  wellsFlag?: boolean; // colour the two screens by outcome
  interfaceDraw?: boolean;
}

export default function AquiferSection({ isStatic, wells = true, dims = true, labels = true, rise = false, wellsFlag = true, interfaceDraw = true }: AquiferProps) {
  const uid = useId().replace(/:/g, "");
  const iface = useMemo(() => interfacePts(0), []);
  const ifaceUp = useMemo(() => interfacePts(7), []);
  const wt: [number, number][] = useMemo(() => {
    const p: [number, number][] = [[40, Y0 - (PZ * BASE_Z) / 40]];
    for (let xp = TOE_XP; xp >= 0; xp -= 14) p.push([xAt(xp), Y0 - (PZ * zAt(xp)) / 40]);
    p.push([COAST, Y0]);
    return p;
  }, []);

  const freshPath = `${toPath(wt)} ${iface.map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} L40,${BASE} Z`;
  const saltPath = `${toPath([...iface].reverse())} L960,146 L960,${BASE} Z`;
  const soilPath = `M40,${groundY(40)} L${COAST},${groundY(COAST)} ${[...wt].reverse().map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} Z`;

  const dugX = 584, tubeX = 606;
  const ifaceAtWell = yAt(48); // 331.2
  const dugBottom = yAt(8), tubeBottom = yAt(60);

  const fresh = "var(--accent)";
  const ink = "var(--ink-secondary)";

  return (
    <svg viewBox="20 78 960 494" width="100%" height="100%" style={{ display: "block" }} role="img" aria-label="Coastal aquifer cross-section with a saltwater wedge, a shallow dug well and a deep tube well">
      <defs>
        <linearGradient id={`${uid}fresh`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.09" />
          <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`${uid}salt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.20" />
          <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={`${uid}sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.32" />
        </linearGradient>
        <pattern id={`${uid}h`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--ink-muted)" strokeWidth="0.9" opacity="0.25" />
        </pattern>
        <clipPath id={`${uid}c`}><rect x="40" y="90" width="920" height={BASE - 90} /></clipPath>
      </defs>

      {/* sea */}
      <path d={`M${COAST},${Y0} L960,${Y0} L960,146 Z`} fill={`url(#${uid}sea)`} />
      {/* soil above water table */}
      <path d={soilPath} fill="var(--hairline-soft)" opacity="0.7" />
      {/* freshwater and saltwater bodies */}
      <path d={freshPath} fill={`url(#${uid}fresh)`} />
      <path d={saltPath} fill={`url(#${uid}salt)`} />
      {/* subtle dipping sedimentary bedding hairlines */}
      <g clipPath={`url(#${uid}c)`} fill="none" stroke="var(--ink)" strokeOpacity="0.06" strokeWidth="0.75">
        {[18, 36, 54, 72].map((d0) => (
          <path key={d0} d={`M40,${yAt(d0 - 3)} Q400,${yAt(d0)} 960,${yAt(d0 + 4)}`} />
        ))}
      </g>
      {/* aquitard */}
      <rect x="40" y={BASE} width="920" height="44" fill={`url(#${uid}h)`} />
      <line x1="40" y1={BASE} x2="960" y2={BASE} stroke={ink} strokeWidth="1.2" strokeOpacity="0.75" />
      {/* ground */}
      <line x1="40" y1={groundY(40)} x2={COAST} y2={groundY(COAST)} stroke={ink} strokeWidth="1.4" />
      {/* sea level reference */}
      <line x1="40" y1={Y0} x2="960" y2={Y0} stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="2 6" opacity="0.65" />

      {/* mixing-zone halo + interface */}
      <FadeG show={interfaceDraw} isStatic={isStatic && interfaceDraw}>
        <g clipPath={`url(#${uid}c)`}>
          <path d={toPath(iface)} fill="none" stroke="var(--accent-2)" strokeWidth="26" opacity="0.06" />
          <path d={toPath(iface)} fill="none" stroke="var(--accent-2)" strokeWidth="12" opacity="0.09" />
          <path d={toPath(iface)} fill="none" stroke="var(--ink)" strokeWidth="5" opacity="0.06" />
        </g>
      </FadeG>
      <DrawPath d={toPath(iface)} show={interfaceDraw} isStatic={isStatic && interfaceDraw} stroke="var(--ink)" strokeWidth={2.0} />
      {/* water table: dashes march seaward, the way fresh groundwater discharges to the sea */}
      <path d={toPath(wt)} fill="none" stroke="var(--accent-2)" strokeWidth="1.5" strokeDasharray="5 2" className={isStatic ? undefined : "anim-flow-slow"} />

      {/* subsidence: interface rises (dashed) */}
      <FadeG show={rise} isStatic={isStatic && rise}>
        <path d={toPath(ifaceUp)} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="7 6" />
        <line x1={tubeX + 70} y1={ifaceAtWell} x2={tubeX + 70} y2={ifaceAtWell - 7 * PZ} stroke="var(--accent)" strokeWidth="1.5" />
        <line x1={tubeX + 64} y1={ifaceAtWell} x2={tubeX + 76} y2={ifaceAtWell} stroke="var(--accent)" strokeWidth="1.5" />
        <line x1={tubeX + 64} y1={ifaceAtWell - 7 * PZ} x2={tubeX + 76} y2={ifaceAtWell - 7 * PZ} stroke="var(--accent)" strokeWidth="1.5" />
        <text x={tubeX + 86} y={ifaceAtWell - 11} fontSize="17" fontWeight="600" fill="var(--accent)" fontFamily="var(--font-body)">about 7 m higher</text>
        <text x={tubeX + 86} y={ifaceAtWell + 8} fontSize="15" fill="var(--ink-secondary)" fontFamily="var(--font-body)">after 20 years of sinking</text>
      </FadeG>

      {/* depth dimension with vernier ticks: sea level -> interface at the wells */}
      <FadeG show={dims} isStatic={isStatic && dims}>
        <line x1="440" y1={Y0} x2="440" y2={ifaceAtWell} stroke={ink} strokeWidth="1" />
        {[0, 12, 24, 36, 48].map((m) => (
          <line key={m} x1={m % 24 === 0 ? 434 : 437} x2="444" y1={yAt(m)} y2={yAt(m)} stroke={ink} strokeWidth={m % 24 === 0 ? 1 : 0.75} />
        ))}
        <line x1="444" y1={ifaceAtWell} x2="592" y2={ifaceAtWell} stroke={ink} strokeWidth="0.9" strokeDasharray="2 4" />
        <circle cx="592" cy={ifaceAtWell} r="2.4" fill="var(--ink)" />
        <text x="426" y={(Y0 + ifaceAtWell) / 2 + 6} textAnchor="end" fontSize="20" fontWeight="500" fill="var(--ink)" fontFamily="var(--font-mono)">48 m</text>
      </FadeG>

      {/* wells */}
      <FadeG show={wells} isStatic={isStatic && wells} delay={0.1}>
        {/* dug well */}
        <line x1={dugX - 4} y1={groundY(dugX) - 6} x2={dugX - 4} y2={dugBottom} stroke={ink} strokeWidth="1.8" />
        <line x1={dugX + 4} y1={groundY(dugX) - 6} x2={dugX + 4} y2={dugBottom} stroke={ink} strokeWidth="1.8" />
        <rect x={dugX - 4} y={dugBottom - 9} width="8" height="9" fill={wellsFlag ? fresh : "var(--ink)"} />
        {/* tube well */}
        <line x1={tubeX - 3} y1={groundY(tubeX) - 6} x2={tubeX - 3} y2={tubeBottom} stroke={ink} strokeWidth="1.8" />
        <line x1={tubeX + 3} y1={groundY(tubeX) - 6} x2={tubeX + 3} y2={tubeBottom} stroke={ink} strokeWidth="1.8" />
        <rect x={tubeX - 3} y={tubeBottom - 14} width="6" height="14" fill="var(--ink)" />
        {/* range rings on the screen that sits in salt water */}
        {!isStatic && (
          <g aria-hidden="true">
            <circle cx={tubeX} cy={tubeBottom - 7} r="22" fill="none" stroke="var(--accent-2)" strokeWidth="1.5" className="anim-range-a" />
            <circle cx={tubeX} cy={tubeBottom - 7} r="22" fill="none" stroke="var(--accent-2)" strokeWidth="1.5" className="anim-range-b" />
          </g>
        )}
        {labels && (
          <>
            <circle cx={dugX - 4} cy={dugBottom - 4} r="2" fill={wellsFlag ? fresh : "var(--ink)"} />
            <polyline points={`${dugX - 4},${dugBottom - 4} ${dugX - 24},${dugBottom - 4} ${dugX - 28},${dugBottom - 4}`} fill="none" stroke={ink} strokeWidth="0.9" />
            <text x={dugX - 34} y={dugBottom - 8} textAnchor="end" fontSize="18" fontWeight="600" fill={wellsFlag ? fresh : "var(--ink)"} fontFamily="var(--font-body)">Dug well</text>
            <text x={dugX - 34} y={dugBottom + 12} textAnchor="end" fontSize="15.5" fill="var(--ink-secondary)" fontFamily="var(--font-mono)">screen 8 m</text>
            <circle cx={tubeX + 4} cy={tubeBottom - 7} r="2" fill="var(--ink)" />
            <polyline points={`${tubeX + 4},${tubeBottom - 7} ${tubeX + 36},${tubeBottom - 7}`} fill="none" stroke={ink} strokeWidth="0.9" />
            <text x={tubeX + 44} y={tubeBottom - 8} fontSize="18" fontWeight="600" fill="var(--ink)" fontFamily="var(--font-body)">Tube well</text>
            <text x={tubeX + 44} y={tubeBottom + 12} fontSize="15.5" fill="var(--ink-secondary)" fontFamily="var(--font-mono)">screen 60 m: in salt water</text>
          </>
        )}
      </FadeG>

      <FadeG show={labels} isStatic={isStatic && labels}>
        <g fontFamily="var(--font-body)">
          <text x="76" y="236" fontSize="20" fontWeight="500" fill="var(--accent-2)">Fresh groundwater</text>
          <text x="660" y="470" fontSize="20" fontWeight="500" fill="var(--ink-secondary)">Saltwater</text>
          <text x="872" y="112" fontSize="16" fill="var(--ink-muted)">Sea</text>
          <text x="48" y="140" fontSize="14" fill="var(--ink-muted)" fontFamily="var(--font-mono)">Sea level</text>
          <text x="48" y={BASE + 28} fontSize="15" fill="var(--ink-muted)">Low-permeability base</text>
          <line x1="382" y1="437" x2="330" y2="392" stroke={ink} strokeWidth="1" />
          <text x="76" y="360" fontSize="18" fontWeight="600" fill="var(--ink)">Fresh/salt interface</text>
          <text x="76" y="382" fontSize="16" fill="var(--ink-secondary)">depth = 40 × head above sea level</text>
        </g>
      </FadeG>
    </svg>
  );
}
