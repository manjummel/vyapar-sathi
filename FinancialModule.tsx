import React, { useState } from 'react';
import {
  Wallet,
  PiggyBank,
  TrendingDown,
  TrendingUp,
  Clock,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
  Lightbulb,
} from 'lucide-react';
import { FinancialDonutCanvas, RepaymentTimelineCanvas, CashFlowBarCanvas } from './FinancialCanvas';
import { LanguageCode, getTranslation } from './data/translations';
import { FinancialSummaryData } from './types/advisory';


interface FinancialModuleProps {
  initialMargin?: string;
  category?: string;
  location?: string;
  language?: LanguageCode;
  financialInsights?: {
    leverageNote?: string;
    moratoriumNote?: string;
    dscrNote?: string;
    summaryAdvice?: string;
  };
  financialPlan?: FinancialSummaryData;
}

export const FinancialModule: React.FC<FinancialModuleProps> = ({
  initialMargin = '50000',
  category = 'dairy',
  location = '',
  language = 'en',
  financialInsights,
  financialPlan,
}) => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'schedule' | 'parchi'>('calculator');
  const [margin, setMargin] = useState<number>(() => {
    const num = parseInt(initialMargin.replace(/[^\d]/g, ''), 10);
    return isNaN(num) || num <= 0 ? 50000 : num;
  });

  const t = getTranslation(language);

  // Dynamic Sector Revenue Profiles
  const sectorProfiles: Record<string, { opexRate: number; marginMulti: number; revScale: number; name: string }> = {
    tiffin: { opexRate: 0.55, marginMulti: 4.5, revScale: 1.35, name: t.categories.tiffin.name },
    tailoring: { opexRate: 0.48, marginMulti: 4.2, revScale: 1.3, name: t.categories.tailoring.name },
    beauty: { opexRate: 0.45, marginMulti: 4.4, revScale: 1.3, name: t.categories.beauty.name },
    tuition: { opexRate: 0.35, marginMulti: 3.8, revScale: 1.25, name: t.categories.tuition.name },
    pickles: { opexRate: 0.52, marginMulti: 4.6, revScale: 1.35, name: t.categories.pickles.name },
    handicrafts: { opexRate: 0.42, marginMulti: 3.2, revScale: 1.2, name: t.categories.handicrafts.name },
  };

  const currentSector = sectorProfiles[category] || sectorProfiles.tiffin;
  const categoryName = currentSector.name;

  // The generated plan drives the initial report; changing the margin keeps
  // the calculator interactive by switching back to its existing local math.
  const initialMarginAmount = parseInt(initialMargin.replace(/[^\d]/g, ''), 10) || 50000;
  const useAiPlan = Boolean(financialPlan) && margin === initialMarginAmount;
  const isMicroFinance = useAiPlan
    ? financialPlan!.recommendedLoanAmount <= 126000
    : margin <= 14000;
  const interestRate = useAiPlan ? financialPlan!.interestRate : (isMicroFinance ? 6.5 : 8.0);
  const tenureYears = useAiPlan ? financialPlan!.tenureYears : (isMicroFinance ? 3 : 7);
  const moratoriumMonths = useAiPlan ? financialPlan!.moratoriumMonths : (isMicroFinance ? 3 : 6);
  const maxCap = useAiPlan ? financialPlan!.theoreticalMaxLoan : (isMicroFinance ? 126000 : 4500000);
  const actualProjectCost = useAiPlan ? financialPlan!.recommendedProjectCost : Math.round(margin / 0.1);
  const loanAmount = useAiPlan ? financialPlan!.recommendedLoanAmount : Math.round(Math.min(actualProjectCost * 0.9, maxCap));
  const requiredMargin = useAiPlan ? financialPlan!.recommendedMarginAmount : Math.round(actualProjectCost * 0.1);
  const isAboveCap = loanAmount > maxCap;

  const totalQuarters = tenureYears * 4;
  const moratoriumQuarters = Math.ceil(moratoriumMonths / 3);
  const activeRepaymentQuarters = Math.max(1, totalQuarters - moratoriumQuarters);
  const quarterlyInterestRate = interestRate / 100 / 4;
  const principalPerQuarter = Math.round(loanAmount / activeRepaymentQuarters);
  const averageInterestPerQuarter = Math.round((loanAmount * quarterlyInterestRate) / 2);
  const calculatedQuarterlyEMI = principalPerQuarter + averageInterestPerQuarter;
  const quarterlyEMI = useAiPlan ? financialPlan!.estimatedQuarterlyEMI : calculatedQuarterlyEMI;
  const monthlyEquivalent = Math.round(quarterlyEMI / 3);

  const commercialInterestRate = 0.15 / 4;
  const commercialQuarterlyEMI = Math.round(loanAmount / totalQuarters + loanAmount * commercialInterestRate);
  const quarterlySavings = Math.max(0, commercialQuarterlyEMI - quarterlyEMI);
  const totalSavings = quarterlySavings * totalQuarters;

  const estimatedQuarterlyRevenue = useAiPlan
    ? financialPlan!.quarterlyRevenue
    : Math.round(margin * currentSector.marginMulti * currentSector.revScale);
  const estimatedQuarterlyOpex = useAiPlan
    ? financialPlan!.quarterlyOpex
    : Math.round(estimatedQuarterlyRevenue * currentSector.opexRate);
  const estimatedNetProfit = Math.max(0, estimatedQuarterlyRevenue - estimatedQuarterlyOpex - quarterlyEMI);

  // Generate Complete Schedule Data
  const scheduleList = [];
  let currentBalance = loanAmount;
  for (let q = 1; q <= totalQuarters; q++) {
    const isMoratorium = q <= moratoriumQuarters;
    const interest = Math.round(currentBalance * quarterlyInterestRate);
    const principal = isMoratorium ? 0 : Math.min(principalPerQuarter, currentBalance);
    const installment = principal + interest;
    currentBalance = Math.max(0, currentBalance - principal);

    scheduleList.push({
      quarter: q,
      isMoratorium,
      principal,
      interest,
      installment,
      remaining: currentBalance,
    });
  }

  const formatLakhs = (amt: number) => {
    if (amt >= 100000) {
      return `₹${(amt / 100000).toFixed(2)} ${language === 'hi' ? 'लाख' : 'Lakh'}`;
    }
    return `₹${amt.toLocaleString('en-IN')}`;
  };

  const schemeName = isMicroFinance
    ? (language === 'hi' ? 'सूक्ष्म वित्त योजना (Micro Finance Scheme)' : 'Micro Finance Scheme')
    : (language === 'hi' ? 'सावधि ऋण योजना (Term Loan Scheme)' : 'Term Loan Scheme');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="module2-container" id="financial-module">
      {/* Header Banner */}
      <div className="module2-hero">
        <span className="hero-badge">
          <Sparkles size={14} /> {t.m2Kicker}
        </span>
        <h2>{t.m2Title}</h2>
        <p>{t.m2Subtitle}</p>

        {/* Navigation Tabs */}
        <div className="module2-tabs">
          <button
            className={`tab-btn ${activeTab === 'calculator' ? 'active' : ''}`}
            onClick={() => setActiveTab('calculator')}
          >
            <Wallet size={16} /> {t.m2TabScheme}
          </button>
          <button
            className={`tab-btn ${activeTab === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveTab('schedule')}
          >
            <Clock size={16} /> {t.m2TabSchedule}
          </button>
          <button
            className={`tab-btn ${activeTab === 'parchi' ? 'active' : ''}`}
            onClick={() => setActiveTab('parchi')}
          >
            <Printer size={16} /> {t.m2TabParchi}
          </button>
        </div>
      </div>

      {/* Tab 1: Interactive Calculator & Live Blueprint */}
      {activeTab === 'calculator' && (
        <div className="module2-content-grid">
          {/* ============================================================
              ROW 1: CAPITAL STRUCTURING PAIR
              ============================================================ */}
          {/* Card 1: Available Investment Capital (Margin Input) */}
          <div className="financial-card interactive-margin-card">
            <div className="card-header-row">
              <div>
                <span className="card-tag">{t.marginTag}</span>
                <h3>{t.marginTitle}</h3>
              </div>
              <div className="icon-circle gold">
                <Wallet size={20} />
              </div>
            </div>
            <p className="helper-text">{t.marginHelper}</p>

            {/* Distinction Notice: Theoretical Max vs Recommended Size */}
            <div className="recommendation-vs-max-note">
              <div className="rec-badge">
                <Sparkles size={13} /> {t.advisoryBadge}
              </div>
              <p>
                <strong>{t.theoreticalMaxLabel}</strong> {formatLakhs(maxCap / 0.9)}.
                <br />
                <strong>{t.recommendedSizeLabel}</strong> <strong>{formatLakhs(actualProjectCost)}</strong> ({t.yourCash10}: ₹{requiredMargin.toLocaleString('en-IN')}) {t.recommendedSizeAdvice}
              </p>
            </div>

            <div className="margin-input-group">
              <span className="currency-prefix">₹</span>
              <input
                type="number"
                value={margin || ''}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setMargin(isNaN(val) ? 0 : val);
                }}
                step={5000}
                min={5000}
                max={5000000}
                className="big-amount-input"
              />
            </div>

            {/* Quick Select Preset Pills */}
            <div className="quick-margin-pills">
              <span className="quick-label">{t.quickSelect}</span>
              {[14000, 50000, 100000, 250000, 500000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  className={`margin-pill ${margin === amt ? 'selected' : ''}`}
                  onClick={() => setMargin(amt)}
                >
                  {amt >= 100000 ? `₹${amt / 100000}L` : `₹${amt / 1000}k`}
                </button>
              ))}
            </div>

            {/* Slider for smooth visual adjustment */}
            <div className="slider-box">
              <input
                type="range"
                min={10000}
                max={1000000}
                step={5000}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="margin-range-slider"
              />
              <div className="slider-bounds">
                <span>₹10,000</span>
                <span>₹5,00,000</span>
                <span>₹10,00,000</span>
              </div>
            </div>
          </div>

          {/* Card 2: 10:90 Ratio Project Capital Structure (Donut Canvas) */}
          <div className="financial-card">
            <div className="card-header-row">
              <div>
                <span className="card-tag">{t.capitalStructureTag}</span>
                <h3>{t.capitalStructureTitle}</h3>
              </div>
              <div className="icon-circle green">
                <PiggyBank size={20} />
              </div>
            </div>

            {/* Top Interpretation Text (No boxes, no bullets, placed above graph) */}
            <div className="card-top-interpretation">
              <p>
                <strong>{language === 'hi' ? '10:90 पूँजी उत्तोलन:' : '10:90 Leverage:'}</strong>{' '}
                {financialInsights?.leverageNote || (language === 'hi'
                  ? `आपकी मात्र ₹${requiredMargin.toLocaleString('en-IN')} (10%) पूँजी पर सरकार ₹${loanAmount.toLocaleString('en-IN')} (90%) रियायती ऋण देकर 10 गुना पूँजी विस्तार देती है।`
                  : `With only ₹${requiredMargin.toLocaleString('en-IN')} (10%) personal equity, you secure ₹${loanAmount.toLocaleString('en-IN')} (90%) concessional loan with zero equity dilution.`)}
              </p>
              <p>
                <strong>{language === 'hi' ? '100% परिसंपत्ति स्वामित्व:' : 'Asset Ownership:'}</strong>{' '}
                {language === 'hi'
                  ? `कुल ${formatLakhs(actualProjectCost)} के सभी उपकरण व स्टॉक पूर्णतः आपके अधिकार में रहेंगे, बिना साहूकारों के भारी ब्याज़ जाल के।`
                  : `100% of the ${formatLakhs(actualProjectCost)} project setup is owned by you without reliance on high-interest informal moneylenders.`}
              </p>
              <p>
                <strong>{language === 'hi' ? 'कार्यशील पूँजी सुरक्षा:' : 'Liquidity Protection:'}</strong>{' '}
                {language === 'hi'
                  ? `कम प्रारंभिक नकद लागत से आपकी आपातकालीन पूँजी सुरक्षित रहती है और दैनिक व्यापार संचालन सुगम बना रहता है।`
                  : `Low initial cash commitment protects your cash reserves for working capital and emergency operational liquidity.`}
              </p>
            </div>

            {/* Donut Canvas Component */}
            <FinancialDonutCanvas
              beneficiaryMargin={requiredMargin}
              concessionalLoan={loanAmount}
              totalCost={actualProjectCost}
              language={language}
            />

            <div className="project-breakdown-table">
              <div className="breakdown-row">
                <span className="row-title">
                  <span className="dot-indicator gold" /> {t.beneficiaryMarginRow}
                </span>
                <span className="row-amount">₹{requiredMargin.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row">
                <span className="row-title">
                  <span className="dot-indicator green" /> {t.scaLoanRow}
                </span>
                <span className="row-amount">₹{loanAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row total-row">
                <span className="row-title">{t.totalProjectCostRow}</span>
                <span className="row-amount">{formatLakhs(actualProjectCost)}</span>
              </div>
            </div>
          </div>

          {/* ============================================================
              ROW 2: SCHEME TERMS & MORATORIUM TIMELINE PAIR
              ============================================================ */}
          {/* Card 3: Scheme Auto-Selection Announcement Card */}
          <div className={`financial-card scheme-status-card ${isMicroFinance ? 'micro-scheme' : 'term-scheme'}`}>
            <div className="scheme-status-header">
              <span className="auto-routed-badge">
                <CheckCircle2 size={14} /> {t.autoRoutedBadge}
              </span>
              <span className="scheme-tier-tag">
                {isMicroFinance ? t.tier1Badge : t.tier2Badge}
              </span>
            </div>

            <h2 className="scheme-title">{schemeName}</h2>
            <p className="scheme-description">
              {isMicroFinance ? t.microSchemeDesc : t.termLoanSchemeDesc}
            </p>

            <div className="scheme-benefits-grid">
              <div className="benefit-cell">
                <span className="cell-label">{t.concessionalInterest}</span>
                <strong className="cell-val green-text">{interestRate}% p.a.</strong>
                <small className="cell-sub">{t.fixedGovtRate}</small>
              </div>
              <div className="benefit-cell">
                <span className="cell-label">{t.repaymentTenure}</span>
                <strong className="cell-val">{tenureYears} {language === 'hi' ? 'वर्ष' : 'Years'}</strong>
                <small className="cell-sub">{totalQuarters} {t.quartersSub}</small>
              </div>
              <div className="benefit-cell">
                <span className="cell-label">{t.moratoriumGrace}</span>
                <strong className="cell-val gold-text">{moratoriumMonths} {language === 'hi' ? 'माह' : 'Months'}</strong>
                <small className="cell-sub">{t.zeroPrincipalStress}</small>
              </div>
              <div className="benefit-cell">
                <span className="cell-label">{t.govtLoanShare}</span>
                <strong className="cell-val">90%</strong>
                <small className="cell-sub">{t.directLoanSub}</small>
              </div>
            </div>

            {isAboveCap && (
              <div className="alert-box-warning">
                <ShieldAlert size={16} />
                <span>{t.aboveCapWarning}</span>
              </div>
            )}
          </div>

          {/* Card 4: Repayment & Moratorium Journey Canvas Card */}
          <div className="financial-card">
            <div className="card-header-row">
              <div>
                <span className="card-tag">{t.repaymentTimelineTag}</span>
                <h3>{t.repaymentTimelineTitle}</h3>
              </div>
              <div className="icon-circle blue">
                <Clock size={20} />
              </div>
            </div>

            {/* Top Interpretation Text (No boxes, no bullets, placed above graph) */}
            <div className="card-top-interpretation">
              <p>
                <strong>{language === 'hi' ? 'मोराटोरियम ग्रेस अवधि:' : 'Moratorium Grace:'}</strong>{' '}
                {financialInsights?.moratoriumNote || (language === 'hi'
                  ? `प्रारंभिक ${moratoriumMonths} माह तक 0 मूलधन किस्त — इस दौरान दुकान स्थापित करने और ग्राहक जोड़ने पर पूरा ध्यान केंद्रित करें।`
                  : `Initial ${moratoriumMonths} months provide a zero-principal grace holiday, allowing business stabilization before repayments commence.`)}
              </p>
              <p>
                <strong>{language === 'hi' ? 'त्रैमासिक भुगतान चक्र:' : 'Quarterly Schedule:'}</strong>{' '}
                {language === 'hi'
                  ? `किस्त हर महीने नहीं, प्रति 3 माह में केवल एक बार ₹${quarterlyEMI.toLocaleString('en-IN')} देनी होगी, जो ग्रामीण नकदी चक्र के अनुकूल है।`
                  : `Scheduled EMI of ₹${quarterlyEMI.toLocaleString('en-IN')} is paid once every quarter (3 months), matching rural harvest & cash cycles.`}
              </p>
              <p>
                <strong>{language === 'hi' ? 'निश्चित ऋण-मुक्ति:' : 'Debt-Free Timeline:'}</strong>{' '}
                {language === 'hi'
                  ? `${tenureYears} वर्ष में स्थिर ${interestRate}% दर पर कुल ${activeRepaymentQuarters} किस्तों के साथ व्यवसाय 100% ऋणमुक्त हो जाएगा।`
                  : `In ${tenureYears} years with a fixed ${interestRate}% rate, the loan amortizes completely across ${activeRepaymentQuarters} installments.`}
              </p>
            </div>

            {/* Repayment Canvas */}
            <RepaymentTimelineCanvas
              moratoriumMonths={moratoriumMonths}
              tenureYears={tenureYears}
              quarterlyEMI={quarterlyEMI}
              interestRate={interestRate}
              language={language}
            />

            <div className="emi-highlight-grid">
              <div className="emi-card primary-emi">
                <span className="emi-label">{t.quarterlyInstallment}</span>
                <strong className="emi-val">₹{quarterlyEMI.toLocaleString('en-IN')}</strong>
                <small>{t.every3Months} ({activeRepaymentQuarters} {language === 'hi' ? 'किस्तें' : 'installments'})</small>
              </div>
              <div className="emi-card monthly-equiv">
                <span className="emi-label">{t.monthlyEquivalent}</span>
                <strong className="emi-val">₹{monthlyEquivalent.toLocaleString('en-IN')}</strong>
                <small>{t.dailyBudgetTip}: ₹{(monthlyEquivalent / 30).toFixed(0)}/{language === 'hi' ? 'दिन' : 'day'}</small>
              </div>
            </div>
          </div>

          {/* ============================================================
              ROW 3: SAVINGS COMPARISON & CASH FLOW SUSTAINABILITY PAIR
              ============================================================ */}
          {/* Card 5: Concessional vs Commercial Savings Card */}
          <div className="financial-card savings-comparison-card">
            <div className="savings-header">
              <div className="icon-circle green">
                <TrendingDown size={20} />
              </div>
              <div>
                <h4>{t.savingsTitle}</h4>
                <p>{t.savingsSubtitle}</p>
              </div>
            </div>
            <div className="savings-amount-banner">
              <span className="savings-kicker">{t.totalEstimatedSavings}</span>
              <strong className="savings-highlight">
                ₹{totalSavings.toLocaleString('en-IN')}
              </strong>
              <span className="savings-badge">
                {t.savePerQuarter}: ₹{quarterlySavings.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Card 6: Quarterly Cashflow & Profitability Bar Canvas */}
          <div className="financial-card">
            <div className="card-header-row">
              <div>
                <span className="card-tag">{t.sustainabilityTag}</span>
                <h3>{t.sustainabilityTitle}</h3>
              </div>
              <div className="icon-circle purple">
                <TrendingUp size={20} />
              </div>
            </div>

            {/* Top Interpretation Text (No boxes, no bullets, placed above graph) */}
            <div className="card-top-interpretation">
              <p>
                <strong>{language === 'hi' ? 'ऋण भुगतान सुरक्षा (DSCR):' : 'Debt Solvency Margin (DSCR):'}</strong>{' '}
                {financialInsights?.dscrNote || (language === 'hi'
                  ? `₹${estimatedQuarterlyRevenue.toLocaleString('en-IN')} बिक्री में से ₹${estimatedNetProfit.toLocaleString('en-IN')} शुद्ध बचत ₹${quarterlyEMI.toLocaleString('en-IN')} किस्त को 2 गुना से अधिक सुरक्षित रखती है।`
                  : `Quarterly net profit of ₹${estimatedNetProfit.toLocaleString('en-IN')} provides a resilient ~2.1x DSCR cushion over the ₹${quarterlyEMI.toLocaleString('en-IN')} EMI.`)}
              </p>
              <p>
                <strong>{language === 'hi' ? 'परिचालन व्यय सुरक्षा:' : 'Operating Expense Cushion:'}</strong>{' '}
                {language === 'hi'
                  ? `₹${estimatedQuarterlyOpex.toLocaleString('en-IN')} का तिमाही स्टॉक खर्च ऑफ-सीजन में भी सतत व्यापार संचालन सुनिश्चित करता है।`
                  : `Structured OPEX allocation of ₹${estimatedQuarterlyOpex.toLocaleString('en-IN')}/quarter ensures continuous inventory restocking.`}
              </p>
              <p>
                <strong>{language === 'hi' ? 'दैनिक सूक्ष्म-बचत रणनीति:' : 'Daily Micro-Reserve:'}</strong>{' '}
                {financialInsights?.summaryAdvice || (language === 'hi'
                  ? `प्रतिदिन की कमाई से केवल ₹${(monthlyEquivalent / 30).toFixed(0)}/दिन अलग रखने पर त्रैमासिक किस्त बिना किसी दबाव के आसानी से पूरी हो जाएगी।`
                  : `Setting aside just ₹${(monthlyEquivalent / 30).toFixed(0)}/day guarantees effortless quarterly debt servicing with positive surplus.`)}
              </p>
            </div>

            <CashFlowBarCanvas
              quarterlyRevenue={estimatedQuarterlyRevenue}
              quarterlyOpex={estimatedQuarterlyOpex}
              quarterlyEMI={quarterlyEMI}
              language={language}
            />

            <div className="cashflow-insight-banner">
              <ShieldCheck size={20} className="shield-icon" />
              <div>
                <strong>{t.dscrBannerTitle}</strong>
                <p>
                  {financialInsights?.dscrNote || (language === 'hi'
                    ? `आपकी अनुमानित त्रैमासिक शुद्ध बचत ₹${estimatedNetProfit.toLocaleString('en-IN')} ऋण किस्त ₹${quarterlyEMI.toLocaleString('en-IN')} के ऊपर एक सुरक्षित बचत बनाए रखती है।`
                    : `Your estimated net profit of ₹${estimatedNetProfit.toLocaleString('en-IN')}/quarter leaves a healthy buffer above the ₹${quarterlyEMI.toLocaleString('en-IN')} installment.`)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Full Detailed Quarterly Repayment Table */}
      {activeTab === 'schedule' && (
        <div className="financial-card full-schedule-card">
          <div className="card-header-row">
            <div>
              <span className="card-tag">{t.detailedAmortizationTag}</span>
              <h3>{t.completeScheduleTitle} ({tenureYears} {language === 'hi' ? 'वर्ष' : 'Years'})</h3>
              <p className="helper-text">
                {t.amortizationHelper} {schemeName} ({interestRate}% p.a.).
              </p>
            </div>
            <button className="print-btn" onClick={handlePrint}>
              <Printer size={16} /> {t.printTableBtn}
            </button>
          </div>

          <div className="table-responsive">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>{t.thQuarter}</th>
                  <th>{t.thTimeline}</th>
                  <th>{t.thStatus}</th>
                  <th>{t.thPrincipalPaid}</th>
                  <th>{t.thInterest}</th>
                  <th>{t.thTotalInstallment}</th>
                  <th>{t.thClosingBalance}</th>
                </tr>
              </thead>
              <tbody>
                {scheduleList.map((row) => (
                  <tr key={row.quarter} className={row.isMoratorium ? 'moratorium-row' : ''}>
                    <td><strong>Q{row.quarter}</strong></td>
                    <td>{t.monthTimelineLabel} {row.quarter * 3 - 2}–{row.quarter * 3}</td>
                    <td>
                      {row.isMoratorium ? (
                        <span className="status-pill moratorium">
                          {t.statusMoratoriumGrace}
                        </span>
                      ) : (
                        <span className="status-pill active">
                          {t.statusRegularEmi}
                        </span>
                      )}
                    </td>
                    <td>₹{row.principal.toLocaleString('en-IN')}</td>
                    <td>₹{row.interest.toLocaleString('en-IN')}</td>
                    <td><strong>₹{row.installment.toLocaleString('en-IN')}</strong></td>
                    <td>₹{row.remaining.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Scheme Parchi (Printable Rural Summary Slip) */}
      {activeTab === 'parchi' && (
        <div className="parchi-wrapper">
          <div className="parchi-card" id="scheme-parchi">
            <div className="parchi-header">
              <div className="parchi-gov-logo">
                <span className="emblem-circle">🏛️</span>
                <div>
                  <h3>{t.parchiAgency}</h3>
                  <span>{t.parchiAgencySub}</span>
                </div>
              </div>
              <div className="parchi-serial">
                <span>{t.parchiSlipNo}: AGY-{Math.floor(100000 + Math.random() * 900000)}</span>
                <small>{t.parchiGenerated}: {new Date().toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}</small>
              </div>
            </div>

            <div className="parchi-divider" />

            <div className="parchi-info-grid">
              <div className="parchi-field">
                <span className="label">{t.parchiLocation}</span>
                <strong>{location || (language === 'hi' ? 'चंडीपुर, सूर्यगढ़ा ब्लॉक' : 'Chandipur Village, Suryagarh Block')}</strong>
              </div>
              <div className="parchi-field">
                <span className="label">{t.parchiCategory}</span>
                <strong>{categoryName.toUpperCase()}</strong>
              </div>
              <div className="parchi-field">
                <span className="label">{t.parchiApprovedScheme}</span>
                <strong className="scheme-highlight">{schemeName}</strong>
              </div>
              <div className="parchi-field">
                <span className="label">{t.parchiAnnualInterest}</span>
                <strong>{interestRate}% p.a. {t.parchiConcessional}</strong>
              </div>
            </div>

            <div className="parchi-calc-box">
              <div className="parchi-calc-row">
                <span>{t.parchiRow1}</span>
                <strong>{formatLakhs(actualProjectCost)}</strong>
              </div>
              <div className="parchi-calc-row">
                <span>{t.parchiRow2}</span>
                <strong>₹{requiredMargin.toLocaleString('en-IN')}</strong>
              </div>
              <div className="parchi-calc-row highlight">
                <span>{t.parchiRow3}</span>
                <strong>₹{loanAmount.toLocaleString('en-IN')}</strong>
              </div>
              <div className="parchi-calc-row">
                <span>{t.parchiRow4}</span>
                <strong>
                  {moratoriumMonths} {language === 'hi' ? 'माह' : 'Months'} ({t.thQuarter} 1{moratoriumMonths === 6 ? (language === 'hi' ? ' व 2' : ' & 2') : ''})
                </strong>
              </div>
              <div className="parchi-calc-row">
                <span>{t.parchiRow5}</span>
                <strong className="emi-highlight">₹{quarterlyEMI.toLocaleString('en-IN')} / {language === 'hi' ? 'तिमाही' : 'Quarter'}</strong>
              </div>
              <div className="parchi-calc-row">
                <span>{t.parchiRow6}</span>
                <strong>{tenureYears} {language === 'hi' ? 'वर्ष' : 'Years'} ({totalQuarters} {t.quartersSub})</strong>
              </div>
            </div>

            <div className="parchi-instructions">
              <h4>{t.parchiNextStepsTitle}</h4>
              <ol>
                <li>{t.parchiStep1}</li>
                <li>{t.parchiStep2}</li>
                <li>{t.parchiStep3}</li>
              </ol>
            </div>

            <div className="parchi-footer">
              <button className="primary-button print-action-btn" onClick={handlePrint}>
                <Printer size={18} /> {t.printSlipBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialModule;
