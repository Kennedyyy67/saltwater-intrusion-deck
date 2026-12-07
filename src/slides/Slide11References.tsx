import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";

interface Ref { n: number; text: string; venue?: string; doi?: string; url?: string }

/** Every entry below is copied from the verified reference list in the proposal form (CICT-UGR-F001), same numbering. */
export const REFS: Ref[] = [
  { n: 1, text: "Mines and Geosciences Bureau Region VI, Groundwater Resources Assessment in Iloilo City, 2010. Available on request from MGB VI." },
  { n: 6, text: "Iloilo Metropolitan Times, “Trenas pushes water system expansion to reduce Iloilo City’s reliance on shallow wells,” Oct. 4, 2026.", url: "https://www.imtnews.ph/trenas-pushes-water-system-expansion-to-reduce-iloilo-citys-reliance-on-shallow-wells/" },
  { n: 7, text: "J. B. A. Marzan, “Water is stable for now, but Iloilo City is testing wells,” Daily Guardian, Nov. 4, 2026.", url: "https://www.dailyguardian.com.ph/blog/water-is-stable-for-now-but-iloilo-city-is-testing-wells" },
  { n: 9, text: "V. E. A. Post, “Annotated translation of ‘Nota in verband met de voorgenomen putboring nabij Amsterdam’ (1889),” Hydrogeol. J., vol. 26, no. 6, pp. 1771–1788, 2018.", doi: "10.1007/s10040-018-1797-z" },
  { n: 10, text: "G. J. Houben, “Annotated translation of ‘Die Wasserversorgung einiger Nordseebader’ (1901),” Hydrogeol. J., vol. 26, no. 6, pp. 1789–1799, 2018.", doi: "10.1007/s10040-018-1772-8" },
  { n: 16, text: "British Geological Survey, Monthly simulated groundwater levels for Iloilo, Philippines (1979 to 2089), NERC EDS NGDC, 2026.", doi: "10.5285/9a8dffe7-5bf7-496c-9d0a-99dea86c631c" },
  { n: 18, text: "J. J. S. Sulapas et al., “Ground subsidence in major Philippine metropolitan cities from 2014 to 2020,” Int. J. Appl. Earth Obs. Geoinf., vol. 133, Art. 104107, 2024.", doi: "10.1016/j.jag.2024.104107" },
  { n: 20, text: "M. S. L. Insigne and G.-S. Kim, “Saltwater intrusion modeling in the aquifer bounded by Manila Bay and Paranaque River,” Environ. Eng. Res., vol. 15, no. 2, pp. 117–121, 2010.", doi: "10.4491/eer.2010.15.2.117" },
  { n: 21, text: "O. Scholze, G. Hillmer and W. Schneider, “Protection of the groundwater resources of metropolis Cebu,” in Proc. 17th Salt Water Intrusion Meeting, Delft, 2002.", url: "http://www.swim-site.nl/pdf/swim17/810_scholze.pdf" },
  { n: 22, text: "B. E. Condor et al., “Assessment of Metro Cebu’s groundwater vulnerability to seawater intrusion using the GALDIT index,” Philippine E-Journals, vol. 20, no. 1, pp. 47–66, 2021.", url: "https://researchjournal.nrcp.dost.gov.ph/client/ejournal/article/95" },
  { n: 24, text: "J. Bear et al., Eds., Seawater Intrusion in Coastal Aquifers: Concepts, Methods and Practices. Dordrecht: Kluwer, 1999.", doi: "10.1007/978-94-017-2969-7" },
  { n: 25, text: "M. Pool and J. Carrera, “A correction factor to account for mixing in Ghyben-Herzberg and critical pumping rate approximations,” Water Resour. Res., vol. 47, no. 5, W06410, 2011.", doi: "10.1029/2010WR010256" },
  { n: 27, text: "C. D. Langevin et al., “SEAWAT Version 4,” U.S. Geological Survey Techniques and Methods 6-A22, 2008.", doi: "10.3133/tm6A22" },
  { n: 28, text: "C. D. Langevin et al., “Documentation for the MODFLOW 6 groundwater flow model,” USGS Techniques and Methods 6-A55, 2017.", doi: "10.3133/tm6A55" },
  { n: 29, text: "J. T. White, M. N. Fienen and J. E. Doherty, “A python framework for environmental model uncertainty analysis,” Environ. Model. Softw., vol. 85, pp. 217–228, 2016.", doi: "10.1016/j.envsoft.2016.08.017" },
  { n: 35, text: "M. C. Kennedy and A. O’Hagan, “Predicting the output from a complex computer code when fast approximations are available,” Biometrika, vol. 87, no. 1, pp. 1–13, 2001.", doi: "10.1093/biomet/87.1.1" },
  { n: 36, text: "M. M. Rajabi, B. Ataie-Ashtiani and C. T. Simmons, “Polynomial chaos expansions for uncertainty propagation and moment independent sensitivity analysis of seawater intrusion simulations,” J. Hydrol., vol. 520, pp. 101–122, 2015.", doi: "10.1016/j.jhydrol.2014.11.020" },
  { n: 39, text: "J. Herman and W. Usher, “SALib: an open-source Python library for sensitivity analysis,” J. Open Source Softw., vol. 2, no. 9, Art. 97, 2017.", doi: "10.21105/joss.00097" },
  { n: 40, text: "M. D. McKay, R. J. Beckman and W. J. Conover, “A comparison of three methods for selecting values of input variables in the analysis of output from a computer code,” Technometrics, vol. 20, no. 2, pp. 239–244, 1978.", doi: "10.1080/00401706.1978.10489732" },
  { n: 41, text: "M. Person, J. Z. Taylor and S. L. Dingman, “Sharp interface models of salt water intrusion and wellhead delineation on Nantucket Island, Massachusetts,” Groundwater, vol. 36, no. 5, pp. 731–742, 1998.", doi: "10.1111/j.1745-6584.1998.tb02190.x" },
  { n: 46, text: "G. W. Brier, “Verification of forecasts expressed in terms of probability,” Mon. Weather Rev., vol. 78, no. 1, pp. 1–3, 1950.", doi: "10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2" },
  { n: 47, text: "Y. Geifman and R. El-Yaniv, “Selective classification for deep neural networks,” in Advances in Neural Information Processing Systems, vol. 30, pp. 4878–4887, 2017." },
  { n: 48, text: "A. N. Angelopoulos and S. Bates, “Conformal prediction: A gentle introduction,” Found. Trends Mach. Learn., vol. 16, no. 4, pp. 494–591, 2023." },
  { n: 49, text: "D. R. Roberts et al., “Cross-validation strategies for data with temporal, spatial, hierarchical, or phylogenetic structure,” Ecography, vol. 40, no. 8, pp. 913–929, 2017.", doi: "10.1111/ecog.02881" },
  { n: 58, text: "Mines and Geosciences Bureau, Water Source Point Inventory, ArcGIS REST FeatureServer.", url: "https://controlmap.mgb.gov.ph/arcgis/rest/services/HEGS_HydrogeologicElement/Water_Source_Point_Inventory/FeatureServer" },
  { n: 63, text: "F. Pedregosa et al., “Scikit-learn: machine learning in Python,” J. Mach. Learn. Res., vol. 12, no. 85, pp. 2825–2830, 2011." },
];

function RefItem({ r }: { r: Ref }) {
  const href = r.doi ? `https://doi.org/${encodeURI(r.doi)}` : r.url;
  const label = r.doi ? `doi:${r.doi}` : r.url ? "source link" : "";
  return (
    <li style={{ display: "grid", gridTemplateColumns: "44px 1fr", fontSize: 14, lineHeight: 1.36, color: "var(--ink-secondary)", marginBottom: 9 }}>
      <span className="tabular" style={{ color: "var(--accent)" }}>[{r.n}]</span>
      <span>
        {r.text}{" "}
        {href ? <a href={href} target="_blank" rel="noreferrer" style={{ color: "var(--accent-2)", textDecoration: "underline", textUnderlineOffset: 2, overflowWrap: "anywhere" }}>{label}</a> : null}
      </span>
    </li>
  );
}

export default function Slide11References({ isStatic }: SlideProps) {
  const meta = getMeta("11");
  void isStatic;
  const half = Math.ceil(REFS.length / 2);
  return (
    <SlideFrame meta={meta} title="Sources behind every claim" sub={<span style={{ fontSize: 18 }}>IEEE style. Numbers match the proposal form. Links open the DOI or source page.</span>}>
      <div style={{ position: "absolute", left: 0, top: 22, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 64 }}>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>{REFS.slice(0, half).map((r) => <RefItem key={r.n} r={r} />)}</ol>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>{REFS.slice(half).map((r) => <RefItem key={r.n} r={r} />)}</ol>
      </div>
    </SlideFrame>
  );
}
