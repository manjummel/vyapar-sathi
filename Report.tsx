import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CircleAlert,
  Lightbulb,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { AnalysisMap } from './components/maps/AnalysisMap';
import { WomenSchemesSection } from './components/women-schemes/WomenSchemesSection';
import { DemographicDemandChart } from './components/charts/DemographicDemandChart';
import { LocationData, AnalysisReportData } from './types/advisory';
import { LanguageCode, getTranslation } from './data/translations';
import { syncVyaparContext, computeFinancialPlan } from './services/vyaparSync';

type CategoryKey = 'tiffin' | 'tailoring' | 'beauty' | 'tuition' | 'pickles' | 'handicrafts';
type ReportModule = 'market' | 'swot' | 'schemes';
type ReportState = 'loading' | 'success' | 'error' | 'low';
type Level = 'Low' | 'Medium' | 'High';

const levelClass = (level: Level) => level.toLowerCase();

function MetricCard({ label, value, detail, icon: Icon }: { label: string; value: string; detail: string; icon: typeof Users }) {
  return (
    <div className="report-metric">
      <Icon size={18} className="metric-icon" />
      <div>
        <span className="report-eyebrow">{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

export function Report({
  category,
  location,
  locationData,
  capital,
  state,
  language = 'en',
  onRetry,
  onBack,
  onExplore,
  onStepNavigate,
  analysisData,
  errorMessage,
}: {
  category: CategoryKey;
  location?: string;
  locationData?: LocationData | null;
  capital: string;
  state: ReportState;
  language?: LanguageCode;
  onRetry: () => void;
  onBack: () => void;
  onExplore: () => void;
  onStepNavigate?: (step: 'language' | 'location' | 'capital' | 'category' | 'report') => void;
  analysisData?: AnalysisReportData;
  errorMessage?: string;
}) {
  const [loadingIndex, setLoadingIndex] = useState(0);
  const [activeModule, setActiveModule] = useState<ReportModule>('market');

  const t = getTranslation(language);

  // User-entered location takes precedence over generic 'Current Location'
  const userEnteredLocation = location?.trim();
  const locDataName = locationData?.village?.trim() || locationData?.address?.trim();
  const isGeneric = (name?: string) =>
    !name ||
    name === 'Current Location' ||
    name === 'वर्तमान स्थान' ||
    name === 'Selected Location' ||
    name === 'चयनित स्थान';

  const displayLocation =
    userEnteredLocation && !isGeneric(userEnteredLocation)
      ? userEnteredLocation
      : locDataName && !isGeneric(locDataName)
      ? locDataName
      : userEnteredLocation || locDataName || (language === 'hi' ? 'चयनित स्थान' : 'Selected Location');

  const activeLocData: LocationData = {
    ...locationData,
    village: displayLocation,
    address: displayLocation,
    lat: locationData?.lat,
    lng: locationData?.lng,
    eLoc: locationData?.eLoc,
  };

  const displayCapital = capital ? `₹${Number(capital).toLocaleString('en-IN')}` : '₹1,00,000';

  const loadingMessages = t.loadingMessages;

  useEffect(() => {
    if (state !== 'loading') return;
    setLoadingIndex(0);
    const timer = window.setInterval(
      () => setLoadingIndex((index) => Math.min(index + 1, loadingMessages.length - 1)),
      550
    );
    return () => window.clearInterval(timer);
  }, [state, loadingMessages.length]);

  useEffect(() => {
    if (state !== 'success') return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state]);

  // Synchronize actual calculated report and financial data with Vyapar Copilot context
  useEffect(() => {
    if (state !== 'success' || !analysisData) return;
    const capitalNum = parseInt(capital.replace(/[^\d]/g, ''), 10) || 50000;
    const fallbackFin = computeFinancialPlan(capitalNum, category);

    const fp = analysisData.financialPlan;
    const fin = fp ? {
      projectCost: fp.recommendedProjectCost || fallbackFin.projectCost,
      loanAmount: fp.recommendedLoanAmount || fallbackFin.loanAmount,
      interestRate: fp.interestRate || fallbackFin.interestRate,
      tenureYears: fp.tenureYears || fallbackFin.tenureYears,
      moratoriumMonths: fp.moratoriumMonths || fallbackFin.moratoriumMonths,
      availableCapital: fp.marginCapital || fallbackFin.availableCapital,
      actualMargin: fp.recommendedMarginAmount || fallbackFin.actualMargin,
      requiredMargin: fp.recommendedMarginAmount || fallbackFin.requiredMargin,
      quarterlyEmi: fp.estimatedQuarterlyEMI || fallbackFin.quarterlyEmi,
      monthlyEquivalent: Math.round((fp.estimatedQuarterlyEMI || fallbackFin.quarterlyEmi || 0) / 3),
      quarterlySavings: fallbackFin.quarterlySavings,
      totalSavings: fallbackFin.totalSavings,
      estimatedQuarterlyRevenue: fp.quarterlyRevenue || fallbackFin.estimatedQuarterlyRevenue,
      estimatedQuarterlyOpex: fp.quarterlyOpex || fallbackFin.estimatedQuarterlyOpex,
      estimatedNetProfit: (fp.quarterlyRevenue && fp.quarterlyOpex && fp.estimatedQuarterlyEMI)
        ? Math.max(0, fp.quarterlyRevenue - fp.quarterlyOpex - fp.estimatedQuarterlyEMI)
        : fallbackFin.estimatedNetProfit,
      isMicroFinance: capitalNum <= 14000,
    } : fallbackFin;

    syncVyaparContext({
      language,
      sector: analysisData.business,
      sectorId: category,
      location: displayLocation,
      availableCapital: capitalNum,
      report: {
        sector: analysisData.business,
        sectorId: category,
        business: analysisData.business,
        location: displayLocation,
        heading: analysisData.heading,
        scale: analysisData.scale,
        overview: analysisData.overview,
        recommendation: analysisData.recommendation,
        financials: fin,
        market: {
          population: analysisData.population,
          households: analysisData.households,
          purchasingPower: analysisData.purchasingPower,
          livelihood: analysisData.livelihood,
          customers: analysisData.customers,
          channels: analysisData.channels,
        },
        risks: analysisData.risks,
        opportunities: analysisData.opportunities,
        products: analysisData.products,
      },
    });
  }, [state, analysisData, displayLocation, capital, category, language]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const getDemandTranslation = (demand: string) => {
    if (demand.toLowerCase() === 'high') return t.demandHigh;
    if (demand.toLowerCase() === 'medium') return t.demandMedium;
    return t.demandLow;
  };

  if (state === 'loading') {
    return (
      <main className="report-shell report-loading">
        <div className="report-loading-card">
          {/* Simple Circular Green Loader */}
          <div className="green-circle-loader" aria-label="Loading">
            <div className="green-spinner-ring" />
          </div>
          <span className="report-kicker">{t.loadingKicker}</span>
          <h2>{t.loadingHeading}</h2>
          <p>{loadingMessages[loadingIndex]}</p>
          <div className="loading-bar">
            <span style={{ width: `${((loadingIndex + 1) / loadingMessages.length) * 100}%` }} />
          </div>
          <small>{displayLocation} {t.loadingTailor}</small>
        </div>
      </main>
    );
  }

  if (state === 'error') {
    return (
      <main className="report-shell report-message-shell">
        <div className="report-message-card">
          <CircleAlert size={32} />
          <span className="report-kicker">{t.loadingKicker}</span>
          <h2>{t.errorHeading}</h2>
          {errorMessage && <p className="report-error-detail">{errorMessage}</p>}
          <button className="report-primary" onClick={onRetry}>
            <RefreshCw size={15} /> {t.tryAgain}
          </button>
        </div>
      </main>
    );
  }

  if (state === 'low') {
    return (
      <main className="report-shell report-message-shell">
        <div className="report-message-card">
          <Target size={32} />
          <span className="report-kicker">{t.loadingKicker}</span>
          <h2>{t.lowDemandHeading}</h2>
          <p>{t.lowDemandText}</p>
          <button className="report-primary" onClick={onExplore}>
            <ArrowLeft size={15} /> {t.exploreOtherBtn}
          </button>
        </div>
      </main>
    );
  }

  if (!analysisData) {
    return null;
  }

  const reportData = analysisData;

  return (
    <main
      className="report-shell"
      data-vyapar-sector={reportData.business}
      data-vyapar-location={displayLocation}
      data-vyapar-capital={capital}
    >
      {/* Top sticky navigation bar with VyapaSathi logo */}
      <div className="report-topbar">
        <div className="report-topbar-left">
          <img src="/logo.png" alt="Vyapa₹Sathi" className="report-brand-logo" />
          <button className="report-back" onClick={onBack}>
            <ArrowLeft size={15} /> {t.editInputs}
          </button>
        </div>

        <span className="report-date">{t.appName}</span>
      </div>

      <div className="report-page-container">
        {/* Prominent Hero Banner with Large Main Heading */}
        <header className="report-hero compact-hero">
          <div className="hero-top-row">
            <div className="feasibility-title-wrapper">
              <h1 className="report-kicker-large">{t.feasibilityReport}</h1>
              <h2 className="hero-title-compact">{reportData.heading}</h2>
            </div>
            <span className="estimate-pill">
              <Sparkles size={13} /> {t.dataDrivenAnalysis}
            </span>
          </div>

          <p className="hero-subtitle-compact">
            {language === 'hi'
              ? `${displayLocation} में ${reportData.business} के लिए विस्तृत व्यवहार्यता अध्ययन एवं सरकारी ऋण ढांचा।`
              : `Feasibility study and scheme loan structuring for ${reportData.business} in ${displayLocation}.`}
          </p>

          <div className="report-summary-grid compact-summary-grid">
            <MetricCard label={t.reportSummaryLocation} value={displayLocation} detail={t.reportSummaryCatchment} icon={MapPin} />
            <MetricCard label={t.reportSummaryCategory} value={reportData.business} detail={reportData.scale} icon={Building2} />
            <MetricCard label={t.reportSummaryMargin} value={displayCapital} detail={t.reportSummaryContribution} icon={Wallet} />
          </div>
        </header>

        {/* ============================================================
            SIMPLE 3-MODULE NAVIGATION FOR RURAL WOMEN ENTREPRENEURS
            ============================================================ */}
        <div className="module-tab-selector-bar compact-tab-selector" role="tablist" aria-label="Report modules">
          {(
            [
              ['market', '1. Market & Overview'],
              ['swot', '2. Strengths & Risks'],
              ['schemes', '3. Women Schemes'],
            ] as [ReportModule, string][]
          ).map(([mod, label]) => (
            <button
              key={mod}
              role="tab"
              aria-selected={activeModule === mod}
              className={`tab-card-btn ${activeModule === mod ? 'selected' : ''}`}
              onClick={() => {
                setActiveModule(mod);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <strong>{label}</strong>
            </button>
          ))}
        </div>

            <div className="report-content">
              {activeModule === 'market' && (
                <>
              {/* ── Section 01: Business Overview ─────────────────────────── */}
              <section className="report-section report-overview compact-section" id="overview">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec01Kicker}</span>
                  <h2>{t.sec01Title}</h2>
                  <p>{t.sec01Subtitle}</p>
                </div>
                <div className="insight-banner">
                  <Lightbulb size={20} />
                  <p>{reportData.overview}</p>
                </div>
              </section>

              {/* ── Section 02: Market Reach & Demand ─────────────────────── */}
              <section className="report-section compact-section" id="reach">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec02Kicker}</span>
                  <h2>{t.sec02Title}</h2>
                  <p>{t.sec02Subtitle}</p>
                </div>

                <DemographicDemandChart
                  data={{
                    population: parseInt(reportData.population.replace(/[^\d]/g, ''), 10) || 18500,
                    targetHouseholds: parseInt(reportData.households.replace(/[^\d]/g, ''), 10) || 4100,
                    purchasingPower: reportData.purchasingPower,
                  }}
                  language={language}
                />

                <div className="two-column" style={{ marginTop: '14px' }}>
                  <div>
                    <h3>{t.targetCustomerGroups}</h3>
                    <ul className="check-list">
                      {reportData.customers.map((item) => (
                        <li key={item}>
                          <Check size={14} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>{t.primaryDistributionChannels}</h3>
                    <ul className="check-list">
                      {reportData.channels.map((item) => (
                        <li key={item}>
                          <Check size={14} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="section-insight">
                  <TrendingUp size={16} />
                  <strong>{t.aiInsight}</strong> {reportData.insight}
                </p>
              </section>

              {/* ── Section 03: Catchment Map ──────────────────────────────── */}
              <section className="report-section analysis-map-section compact-section" id="analysis-map">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec03Kicker}</span>
                  <h2>{t.sec03Title}</h2>
                  <p>{t.sec03Subtitle} {displayLocation}.</p>
                </div>

                <AnalysisMap
                  location={activeLocData}
                  radiusKm={10}
                  height="340px"
                />
              </section>

              {/* ── Section 04: Market Opportunities ──────────────────────── */}
              <section className="report-section compact-section" id="opportunities">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec04Kicker}</span>
                  <h2>{t.sec04Title}</h2>
                  <p>{t.sec04Subtitle}</p>
                </div>

                <p className="section-lead">{t.sec04Lead}</p>

                <article className="recommended-card compact-rec-card">
                  <div className="recommended-icon">
                    <Target size={22} />
                  </div>
                  <div>
                    <span className="report-eyebrow">{t.recommendedOpportunity}</span>
                    <h3>{reportData.recommendedOpportunity.title}</h3>
                    <p>{reportData.recommendedOpportunity.description}</p>
                    <div className="signal-row">
                      <span>{t.demandLabel} <b className={levelClass(reportData.recommendedOpportunity.demand)}>{getDemandTranslation(reportData.recommendedOpportunity.demand)}</b></span>
                    </div>
                  </div>
                </article>

                <div className="opportunity-grid" style={{ marginTop: '12px' }}>
                  {reportData.opportunities.map((item) => (
                    <article className="opportunity-card" key={item.title}>
                      <div className="card-topline">
                        <Lightbulb size={17} />
                        <span className="report-eyebrow">{t.opportunityLabel}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <div className="signal-row">
                        <span>{t.demandLabel} <b className={levelClass(item.demand)}>{getDemandTranslation(item.demand)}</b></span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* ── Local Market Insights ─────────────────────── */}
              <section className="report-section compact-section" id="insights">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec08Kicker}</span>
                  <h2>{t.sec08Title}</h2>
                  <p>{t.sec08Subtitle}</p>
                </div>

                <div className="insights-grid">
                  <div><span>{t.insightPopulation}</span><strong>{reportData.population}</strong></div>
                  <div><span>{t.insightDensity}</span><strong>{reportData.households}</strong></div>
                  <div><span>{t.insightPurchasingPower}</span><strong>{reportData.purchasingPower}</strong></div>
                  <div><span>{t.insightLivelihood}</span><strong>{reportData.livelihood}</strong></div>
                  <div><span>{t.insightSeasonal}</span><strong>{t.insightSeasonalVal}</strong></div>
                  <div><span>{t.insightMarketAccess}</span><strong>{reportData.marketAccess}</strong></div>
                  <div><span>{t.insightSupplyPoints}</span><strong>{reportData.supplyDistance}</strong></div>
                  <div className="insight-wide"><span>{t.insightLocalRead}</span><strong>{reportData.localNote}</strong></div>
                </div>
              </section>
                </>
              )}

              {activeModule === 'swot' && (
                <>
              {/* ── Section 05: SWOT Analysis ──────────────────────────────── */}
              <section className="report-section compact-section" id="swot">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec05Kicker}</span>
                  <h2>{t.sec05Title}</h2>
                  <p>{t.sec05Subtitle}</p>
                </div>

                <div className="swot-wheel">
                  <div className="swot-quadrant swot-tl">
                    <div className="swot-card strengths">
                      <span className="swot-number">S</span>
                      <h3>{t.strengths}</h3>
                      <ul>{reportData.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  </div>
                  <div className="swot-quadrant swot-tr">
                    <div className="swot-card weaknesses">
                      <span className="swot-number">W</span>
                      <h3>{t.weaknesses}</h3>
                      <ul>{reportData.weaknesses.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  </div>
                  <div className="swot-hub"><span>SWOT</span></div>
                  <div className="swot-quadrant swot-bl">
                    <div className="swot-card opportunities">
                      <span className="swot-number">O</span>
                      <h3>{t.opportunities}</h3>
                      <ul>{reportData.swotOpportunities.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  </div>
                  <div className="swot-quadrant swot-br">
                    <div className="swot-card threats">
                      <span className="swot-number">T</span>
                      <h3>{t.threats}</h3>
                      <ul>{reportData.threats.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* ── Section 06: Risks ──────────────────────────────────────── */}
              <section className="report-section compact-section" id="risks">
                <div className="section-heading">
                  <span className="report-kicker">{t.sec06Kicker}</span>
                  <h2>{t.sec06Title}</h2>
                  <p>{t.sec06Subtitle}</p>
                </div>

                <div className="risk-list">
                  {reportData.risks.map((risk) => (
                    <article className="risk-card" key={risk.name}>
                      <div className="risk-heading">
                        <CircleAlert size={18} />
                        <div>
                          <span className="report-eyebrow">{risk.name}</span>
                          <b className={`severity ${levelClass(risk.severity)}`}>
                            {t.severityLabel}: {getDemandTranslation(risk.severity)}
                          </b>
                        </div>
                      </div>
                      <div>
                        <p>{risk.why}</p>
                        <small>
                          <ShieldCheck size={14} /> <strong>{t.mitigationLabel}</strong> {risk.mitigation}
                        </small>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="overall-risk">
                  <span>{t.overallLocalRisk}</span>
                  <strong>{t.mediumRisk}</strong>
                  <span className="risk-dot" />
                </div>
              </section>
                </>
              )}

              {activeModule === 'schemes' && (
                <WomenSchemesSection capital={capital} category={category} />
              )}

              <p className="report-disclaimer">{t.reportDisclaimer}</p>
            </div>

        <footer className="report-footer compact-footer">
          <button onClick={onBack}>
            <ArrowLeft size={15} /> {t.editInputs}
          </button>
        </footer>
      </div>
    </main>
  );
}

export default Report;
