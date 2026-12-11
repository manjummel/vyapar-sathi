export type LanguageCode =
  | 'en'
  | 'hi'
  | 'as'
  | 'bn'
  | 'brx'
  | 'doi'
  | 'gu'
  | 'kn'
  | 'ks'
  | 'kok'
  | 'mai'
  | 'ml'
  | 'mni'
  | 'mr'
  | 'ne'
  | 'or'
  | 'pa'
  | 'sa'
  | 'sat'
  | 'sd'
  | 'ta'
  | 'te'
  | 'ur';

export interface TranslationDictionary {
  // Common / Navigation
  appName: string;
  appSubtitle: string;
  back: string;
  continue: string;
  submit: string;
  tryAgain: string;
  or: string;
  footer: string;
  rupees: string;
  step: string;
  of: string;
  completed: string;
  editInputs: string;

  // Progress Steps
  steps: {
    language: string;
    location: string;
    capital: string;
    category: string;
    report: string;
  };

  // Step 1: Language
  languageTitle: string;
  languageHint: string;
  chooseLanguage: string;
  chooseLanguageHint: string;

  // Step 2: Location
  locationTitle: string;
  locationHint: string;
  enterManually: string;
  manualHint: string;
  locationPlaceholder: string;
  useCurrent: string;
  currentHint: string;
  detected: string;
  listening: string;
  speechUnsupported: string;
  speechError: string;
  locationAccessError: string;
  continueLocation: string;

  // Step 3: Capital
  capitalTitle: string;
  capitalHint: string;
  capitalPlaceholder: string;
  quickSelect: string;

  // Step 4: Category
  categoryTitle: string;
  categoryHint: string;
  selectCategory: string;
  generateReportBtn: string;
  categories: {
    tiffin: { name: string; sub: string };
    tailoring: { name: string; sub: string };
    beauty: { name: string; sub: string };
    tuition: { name: string; sub: string };
    pickles: { name: string; sub: string };
    handicrafts: { name: string; sub: string };
  };

  // Loading Screen
  loadingKicker: string;
  loadingHeading: string;
  loadingTailor: string;
  loadingMessages: string[];

  // Report Common
  feasibilityReport: string;
  dataDrivenAnalysis: string;
  module1Tab: string;
  module1TabDesc: string;
  module2Tab: string;
  module2TabDesc: string;
  reportSummaryLocation: string;
  reportSummaryCatchment: string;
  reportSummaryCategory: string;
  reportSummaryMargin: string;
  reportSummaryContribution: string;
  reportNavOverview: string;
  reportNavReach: string;
  reportNavMap: string;
  reportNavOpportunities: string;
  reportNavSwot: string;
  reportNavRisks: string;
  reportNavPricing: string;
  reportNavInsights: string;

  // Report Section 01: Overview
  sec01Kicker: string;
  sec01Title: string;
  sec01Subtitle: string;

  // Report Section 02: Market Reach & Demand
  sec02Kicker: string;
  sec02Title: string;
  sec02Subtitle: string;
  chartCatchmentTitle: string;
  chartCatchmentSub: string;
  chartTotalConsumerBase: string;
  chartTotalConsumerSub: string;
  chartTargetHouseholds: string;
  chartTargetHouseholdsSub: string;
  chartPurchasingPower: string;
  chartPurchasingPowerSub: string;
  targetCustomerGroups: string;
  primaryDistributionChannels: string;
  aiInsight: string;

  // Report Section 03: Catchment Map
  sec03Kicker: string;
  sec03Title: string;
  sec03Subtitle: string;
  mapCanvasTitle: string;
  mapCanvasSub: string;
  mapRadiusBadge: string;

  // Report Section 04: Opportunities
  sec04Kicker: string;
  sec04Title: string;
  sec04Subtitle: string;
  sec04Lead: string;
  recommendedOpportunity: string;
  opportunityLabel: string;
  demandLabel: string;
  demandHigh: string;
  demandMedium: string;
  demandLow: string;

  // Report Section 05: SWOT
  sec05Kicker: string;
  sec05Title: string;
  sec05Subtitle: string;
  strengths: string;
  weaknesses: string;
  opportunities: string;
  threats: string;

  // Report Section 06: Risks
  sec06Kicker: string;
  sec06Title: string;
  sec06Subtitle: string;
  severityLabel: string;
  mitigationLabel: string;
  overallLocalRisk: string;
  mediumRisk: string;

  // Report Section 07: Pricing & Products
  sec07Kicker: string;
  sec07Title: string;
  sec07Subtitle: string;
  priceChartTitle: string;
  priceChartSub: string;
  priceChartFooter: string;
  recommendedStartPrice: string;
  localPurchasingPower: string;
  demandLevel: string;
  pricingStrategyLabel: string;
  pricingDisclaimer: string;

  // Report Section 08: Local Insights
  sec08Kicker: string;
  sec08Title: string;
  sec08Subtitle: string;
  insightPopulation: string;
  insightDensity: string;
  insightPurchasingPower: string;
  insightLivelihood: string;
  insightSeasonal: string;
  insightSeasonalVal: string;
  insightMarketAccess: string;
  insightSupplyPoints: string;
  insightLocalRead: string;

  // Next Step Banner & Disclaimer
  nextStepKicker: string;
  nextStepTitle: string;
  nextStepDesc: string;
  nextStepBtn: string;
  reportDisclaimer: string;
  switchModuleBtn: string;

  // Error / Low Demand
  errorHeading: string;
  lowDemandHeading: string;
  lowDemandText: string;
  exploreOtherBtn: string;

  // Module 2: Financial Calculator
  m2Kicker: string;
  m2Title: string;
  m2Subtitle: string;
  m2TabScheme: string;
  m2TabSchedule: string;
  m2TabParchi: string;

  // Plain language summary items
  yourCash10: string;
  yourStartingContrib: string;
  recommendedProjectSize: string;
  feasibleSetupCapital: string;
  govtLoan90: string;
  concessionalSchemeFunding: string;
  schemeTerms: string;
  tenureAndGrace: string;

  // Interactive Margin Card
  marginTag: string;
  marginTitle: string;
  marginHelper: string;
  advisoryBadge: string;
  theoreticalMaxLabel: string;
  recommendedSizeLabel: string;
  recommendedSizeAdvice: string;

  // Scheme Auto-Selection Card
  autoRoutedBadge: string;
  tier1Badge: string;
  tier2Badge: string;
  microSchemeTitle: string;
  termLoanSchemeTitle: string;
  microSchemeDesc: string;
  termLoanSchemeDesc: string;
  concessionalInterest: string;
  fixedGovtRate: string;
  repaymentTenure: string;
  quartersSub: string;
  moratoriumGrace: string;
  zeroPrincipalStress: string;
  govtLoanShare: string;
  directLoanSub: string;
  aboveCapWarning: string;

  // Savings Comparison Card
  savingsTitle: string;
  savingsSubtitle: string;
  totalEstimatedSavings: string;
  savePerQuarter: string;

  // 10:90 Ratio Donut Card & Canvas
  capitalStructureTag: string;
  capitalStructureTitle: string;
  canvasTotalProject: string;
  legendYourCash: string;
  legendGovtLoan: string;
  beneficiaryMarginRow: string;
  scaLoanRow: string;
  totalProjectCostRow: string;

  // Repayment Timeline Card & Canvas
  repaymentTimelineTag: string;
  repaymentTimelineTitle: string;
  moratoriumWhy: string;
  canvasMonth0: string;
  canvasLoanDisbursal: string;
  canvasMonth: string;
  canvasMoratoriumEnds: string;
  canvasYear: string;
  canvasDebtFree: string;
  canvasGracePeriod: string;
  canvasRepayment: string;
  quarterlyInstallment: string;
  every3Months: string;
  monthlyEquivalent: string;
  dailyBudgetTip: string;

  // Cashflow & Sustainability Card & Canvas
  sustainabilityTag: string;
  sustainabilityTitle: string;
  canvasQtrRevenue: string;
  canvasExpectedSales: string;
  canvasOperatingCost: string;
  canvasRawMaterial: string;
  canvasLoanInstallment: string;
  canvasGovtEmi: string;
  canvasNetInPocket: string;
  canvasCleanProfit: string;
  dscrBannerTitle: string;
  dscrBannerText: string;

  // Schedule Table Tab
  detailedAmortizationTag: string;
  completeScheduleTitle: string;
  amortizationHelper: string;
  printTableBtn: string;
  thQuarter: string;
  thTimeline: string;
  thStatus: string;
  thPrincipalPaid: string;
  thInterest: string;
  thTotalInstallment: string;
  thClosingBalance: string;
  statusMoratoriumGrace: string;
  statusRegularEmi: string;
  monthTimelineLabel: string;

  // Simple words explanations for graphs in Module 2
  simpleGuideTitle: string;

  // Scheme Parchi (Print Slip) Tab
  parchiAgency: string;
  parchiAgencySub: string;
  parchiSlipNo: string;
  parchiGenerated: string;
  parchiLocation: string;
  parchiCategory: string;
  parchiApprovedScheme: string;
  parchiAnnualInterest: string;
  parchiConcessional: string;
  parchiRow1: string;
  parchiRow2: string;
  parchiRow3: string;
  parchiRow4: string;
  parchiRow5: string;
  parchiRow6: string;
  parchiNextStepsTitle: string;
  parchiStep1: string;
  parchiStep2: string;
  parchiStep3: string;
  printSlipBtn: string;
}

export const translations: Partial<Record<LanguageCode, TranslationDictionary>> = {
  en: {
    appName: 'Vyapa₹Sathi',
    appSubtitle: 'AI-Driven Hyper-Local Business Advisory & Concessional Credit Router',
    back: 'Back',
    continue: 'Continue',
    submit: 'Submit',
    tryAgain: 'Try Again',
    or: 'or',
    footer: 'Vyapa₹Sathi — Dedicated to Rural Micro-Entrepreneurs of India',
    rupees: '₹',
    step: 'Step',
    of: 'of',
    completed: 'Complete',
    editInputs: 'Edit inputs',

    steps: {
      language: 'Language',
      location: 'Location',
      capital: 'Capital',
      category: 'Category',
      report: 'Report & Finance',
    },

    languageTitle: 'Language',
    languageHint: 'Choose the language you are most comfortable with',
    chooseLanguage: 'Welcome to VyaparSathi',
    chooseLanguageHint: 'Let’s begin by choosing your preferred language.',

    locationTitle: 'Your location',
    locationHint: 'Tell us where your business is based.',
    enterManually: 'Enter location manually',
    manualHint: 'Search for your village, town or district',
    locationPlaceholder: 'Start typing your location',
    useCurrent: 'Use current location',
    currentHint: 'Allow access to find your location automatically',
    detected: 'Location detected',
    listening: 'Listening…',
    speechUnsupported: 'Voice input is not supported on this device.',
    speechError: 'Could not hear clearly. Please try again.',
    locationAccessError: 'Please allow location access or enter it manually.',
    continueLocation: 'Continue',

    capitalTitle: 'Business capital',
    capitalHint: 'How much money are you starting with?',
    capitalPlaceholder: 'Enter amount',
    quickSelect: 'Quick select:',

    categoryTitle: 'Business category',
    categoryHint: 'What kind of business do you run?',
    selectCategory: 'Select one',
    generateReportBtn: 'Generate Business & Financial Report',
    categories: {
      tiffin: { name: 'Tiffin and home food', sub: 'Daily tiffins, home meals & catering' },
      tailoring: { name: 'Tailoring and boutique', sub: 'Blouses, uniforms & custom stitching' },
      beauty: { name: 'Beauty parlour', sub: 'Bridal, grooming & salon services' },
      tuition: { name: 'Tuition and coaching', sub: 'School tuition, skill & exam coaching' },
      pickles: { name: 'Pickles, papad and masala', sub: 'Homemade pickles, papads & spice packs' },
      handicrafts: { name: 'Handicrafts and online selling', sub: 'Handmade crafts, jute & online sales' },
    },

    loadingKicker: 'RURAL ENTERPRISE ROADMAP',
    loadingHeading: 'Generating Business & Financial Plan',
    loadingTailor: 'Tailoring market study for',
    loadingMessages: [
      'Analyzing your local market...',
      'Estimating catchment customer demand within 5–10 km...',
      'Identifying unserved market gaps...',
      'Analyzing supply-chain and seasonal risks...',
      'Estimating product market value and pricing...',
      'Connecting with Govt Concessional Scheme Rules (SCA/CA)...',
      'Preparing comprehensive advisory report...',
    ],

    feasibilityReport: 'FEASIBILITY REPORT',
    dataDrivenAnalysis: 'Data-Driven Analysis',
    module1Tab: 'Module 1: Feasibility Study',
    module1TabDesc: 'Catchment, Demand, Opportunities, SWOT & Pricing',
    module2Tab: 'Module 2: Financial Calculator',
    module2TabDesc: '10:90 Structuring, Scheme Selection, EMI & Moratorium',
    reportSummaryLocation: 'LOCATION',
    reportSummaryCatchment: '5–10 km catchment',
    reportSummaryCategory: 'CATEGORY',
    reportSummaryMargin: 'STARTING MARGIN',
    reportSummaryContribution: '10% Contribution',
    reportNavOverview: 'Overview',
    reportNavReach: 'Market Reach',
    reportNavMap: 'Catchment Map',
    reportNavOpportunities: 'Opportunities',
    reportNavSwot: 'SWOT',
    reportNavRisks: 'Risks',
    reportNavPricing: 'Pricing',
    reportNavInsights: 'Local Insights',

    sec01Kicker: '01 / SNAPSHOT',
    sec01Title: 'Business Outlook',
    sec01Subtitle: 'A calm, practical view of where this idea may fit locally.',

    sec02Kicker: '02 / LOCAL DEMAND',
    sec02Title: 'Market Reach & Consumer Demand',
    sec02Subtitle: 'Who could this business serve, and how can it reach them?',
    chartCatchmentTitle: 'Catchment Demand & Population',
    chartCatchmentSub: '5–10 km estimated consumer reach',
    chartTotalConsumerBase: 'TOTAL CONSUMER BASE',
    chartTotalConsumerSub: 'Local catchment residents',
    chartTargetHouseholds: 'TARGET HOUSEHOLDS',
    chartTargetHouseholdsSub: 'Direct buyers in catchment',
    chartPurchasingPower: 'PURCHASING POWER',
    chartPurchasingPowerSub: 'Price-sensitive rural economy',
    targetCustomerGroups: 'Target Customer Groups',
    primaryDistributionChannels: 'Primary Distribution Channels',
    aiInsight: 'AI Insight:',

    sec03Kicker: '03 / VISUAL ANALYSIS & GEOGRAPHY',
    sec03Title: 'Catchment Map & 10 km Radius',
    sec03Subtitle: 'Geographic layer showing the 10 km market catchment around',
    mapCanvasTitle: 'Catchment Map Canvas',
    mapCanvasSub: '5–10 km catchment radius will be mapped around your selected location.',
    mapRadiusBadge: 'radius',

    sec04Kicker: '04 / MARKET GAP',
    sec04Title: 'Opportunity Analysis',
    sec04Subtitle: 'Where can this business fill an unserved niche in the local economy?',
    sec04Lead:
      'The strongest opening is specific and local: solve a repeated inconvenience for a customer group that is currently travelling, waiting, or accepting an inconsistent option.',
    recommendedOpportunity: 'RECOMMENDED OPPORTUNITY',
    opportunityLabel: 'OPPORTUNITY',
    demandLabel: 'Demand',
    demandHigh: 'High',
    demandMedium: 'Medium',
    demandLow: 'Low',

    sec05Kicker: '05 / STRATEGIC VIEW',
    sec05Title: 'SWOT Analysis',
    sec05Subtitle: 'Specific to local geography, business type and planning budget.',
    strengths: 'Strengths',
    weaknesses: 'Weaknesses',
    opportunities: 'Opportunities',
    threats: 'Threats',

    sec06Kicker: '06 / CAUTION POINTS',
    sec06Title: 'Threats & Local Risk Signals',
    sec06Subtitle: 'Pinpointing supply chain bottlenecks, seasonal fluctuations, and practical mitigations.',
    severityLabel: 'Severity',
    mitigationLabel: 'Mitigation:',
    overallLocalRisk: 'Overall Local Risk',
    mediumRisk: 'Medium',

    sec07Kicker: '07 / UNIT ECONOMICS',
    sec07Title: 'Product & Pricing',
    sec07Subtitle: 'Indicative estimates based on a sample local purchasing profile.',
    priceChartTitle: 'Local Product Price Comparison',
    priceChartSub: 'Recommended starting price vs prevailing market range',
    priceChartFooter: 'Prices recommended based on local haat & nearby block market averages.',
    recommendedStartPrice: 'Recommended starting price',
    localPurchasingPower: 'Local purchasing power',
    demandLevel: 'Demand level',
    pricingStrategyLabel: 'PRICING STRATEGY',
    pricingDisclaimer: 'These are mock planning ranges, not verified real-time market prices.',

    sec08Kicker: '08 / CONTEXT',
    sec08Title: 'Local Market Insights',
    sec08Subtitle: 'Context that can shape customer demand and operating choices.',
    insightPopulation: 'Estimated population',
    insightDensity: 'Target customer density',
    insightPurchasingPower: 'Purchasing power',
    insightLivelihood: 'Main livelihood',
    insightSeasonal: 'Seasonal pattern',
    insightSeasonalVal: 'Steady base with seasonal peaks',
    insightMarketAccess: 'Nearby market access',
    insightSupplyPoints: 'Major supply points',
    insightLocalRead: 'Local read',

    nextStepKicker: 'NEXT STEP: FINANCIAL ENGINE',
    nextStepTitle: 'View Concessional Loan & Scheme Eligibility',
    nextStepDesc:
      'Explore your exact 10% margin cash requirement, 90% government loan allocation, and quarterly EMI moratorium schedule.',
    nextStepBtn: 'Open Financial Calculator & Scheme Router',
    reportDisclaimer:
      'This report is an AI-assisted feasibility estimate intended for preliminary business planning. Market figures, competitor counts and pricing are indicative and should be locally verified before making investment or financial decisions.',
    switchModuleBtn: 'Switch to',

    errorHeading: 'Something went wrong while generating your report.',
    lowDemandHeading: 'Limited Market Opportunity',
    lowDemandText:
      'This category may need stronger local validation in this location. Consider comparing demand with another business idea before committing investment.',
    exploreOtherBtn: 'Explore Other Business Ideas',

    m2Kicker: 'MODULE 02: SMART FINANCIAL ENGINE',
    m2Title: 'Smart Financial Calculator & Scheme Router',
    m2Subtitle:
      'Instant institutional-grade financial structuring for rural micro-entrepreneurs. Maps your 10% margin capital to 90% concessional government schemes.',
    m2TabScheme: 'Scheme & Loan Breakdown',
    m2TabSchedule: 'Quarterly Repayment Table',
    m2TabParchi: 'Scheme Parchi (Print Slip)',

    yourCash10: 'YOUR CASH (10%)',
    yourStartingContrib: 'Your starting contribution',
    recommendedProjectSize: 'RECOMMENDED PROJECT SIZE',
    feasibleSetupCapital: 'Feasible setup capital',
    govtLoan90: 'GOVT LOAN (90%)',
    concessionalSchemeFunding: 'Concessional scheme funding',
    schemeTerms: 'SCHEME TERMS',
    tenureAndGrace: 'years tenure, grace',

    marginTag: 'YOUR MARGIN MONEY (10%)',
    marginTitle: 'Available Investment Capital',
    marginHelper:
      'Enter or adjust the cash amount you can contribute. The government funding agency (SCA/CA) provides the remaining 90%.',
    advisoryBadge: 'FEASIBILITY ADVISORY',
    theoreticalMaxLabel: 'Theoretical Max Eligibility:',
    recommendedSizeLabel: 'Recommended Project Size:',
    recommendedSizeAdvice:
      'based on local demand analysis. Do not over-borrow simply because maximum cap is higher.',

    autoRoutedBadge: 'AUTO-ROUTED SCHEME MATCH',
    tier1Badge: 'TIER 1: MICRO',
    tier2Badge: 'TIER 2: TERM LOAN',
    microSchemeTitle: 'Micro Finance Scheme',
    termLoanSchemeTitle: 'Term Loan Scheme',
    microSchemeDesc:
      'Designed for small income-generating units (Project Cost up to ₹1.40 Lakh). Offers maximum financial relief with ultra-low interest.',
    termLoanSchemeDesc:
      'Designed for standard and medium rural enterprises (Project Cost ₹1.40 Lakh to ₹50.00 Lakh) with 7 years comfortable tenure.',
    concessionalInterest: 'CONCESSIONAL INTEREST',
    fixedGovtRate: 'Fixed Govt Rate',
    repaymentTenure: 'REPAYMENT TENURE',
    quartersSub: 'Quarters',
    moratoriumGrace: 'MORATORIUM GRACE',
    zeroPrincipalStress: 'Zero principal stress',
    govtLoanShare: 'GOVT LOAN SHARE',
    directLoanSub: 'Direct SCA/CA loan',
    aboveCapWarning:
      'Note: Project cost exceeds the ₹50.00 Lakh scheme ceiling. Max concessional loan is capped at ₹45.00 Lakh.',

    savingsTitle: 'Interest Saved vs Commercial Bank / MFI',
    savingsSubtitle: 'Comparing 6.5%–8% Govt Scheme against standard 15% bank loan',
    totalEstimatedSavings: 'TOTAL ESTIMATED SAVINGS',
    savePerQuarter: 'Save per quarter',

    capitalStructureTag: 'FINANCIAL STRUCTURING',
    capitalStructureTitle: 'Project Capital Structure (10 : 90)',
    canvasTotalProject: 'TOTAL PROJECT',
    legendYourCash: 'Your Cash (10%)',
    legendGovtLoan: 'Govt Loan (90%)',
    beneficiaryMarginRow: 'Beneficiary Margin (10%)',
    scaLoanRow: 'SCA/CA Concessional Loan (90%)',
    totalProjectCostRow: 'Total Project Setup Cost',

    repaymentTimelineTag: 'REPAYMENT TIMELINE',
    repaymentTimelineTitle: 'Moratorium Grace & Quarterly Schedule',
    moratoriumWhy:
      'During the first grace months, you focus entirely on setting up business operations, building sales routes, and earning profits without loan principal repayment stress.',
    canvasMonth0: 'Month 0',
    canvasLoanDisbursal: 'Loan Disbursal',
    canvasMonth: 'Month',
    canvasMoratoriumEnds: 'Moratorium Ends',
    canvasYear: 'Year',
    canvasDebtFree: 'Debt-Free Done!',
    canvasGracePeriod: 'GRACE PERIOD',
    canvasRepayment: 'REPAYMENT',
    quarterlyInstallment: 'QUARTERLY INSTALLMENT',
    every3Months: 'Every 3 months',
    monthlyEquivalent: 'MONTHLY EQUIVALENT',
    dailyBudgetTip: 'Budget from daily sales',

    sustainabilityTag: 'BUSINESS SUSTAINABILITY',
    sustainabilityTitle: 'Quarterly Cashflow & Safety Margin',
    canvasQtrRevenue: 'Qtr Revenue',
    canvasExpectedSales: 'Expected Sales',
    canvasOperatingCost: 'Operating Cost',
    canvasRawMaterial: 'Raw Material & Bills',
    canvasLoanInstallment: 'Loan Installment',
    canvasGovtEmi: 'Govt Scheme EMI',
    canvasNetInPocket: 'Net In Pocket',
    canvasCleanProfit: 'Your Clean Profit',
    dscrBannerTitle: 'Safe Repayment Coverage (DSCR ~2.1x)',
    dscrBannerText: 'Your estimated net profit leaves a healthy buffer above the quarterly installment.',

    detailedAmortizationTag: 'DETAILED AMORTIZATION',
    completeScheduleTitle: 'Complete Repayment Schedule',
    amortizationHelper: 'Calculated on reducing principal balance for',
    printTableBtn: 'Print Table',
    thQuarter: 'Quarter',
    thTimeline: 'Timeline',
    thStatus: 'Status',
    thPrincipalPaid: 'Principal Paid',
    thInterest: 'Concessional Interest',
    thTotalInstallment: 'Total Installment',
    thClosingBalance: 'Closing Balance',
    statusMoratoriumGrace: '✨ Moratorium Grace',
    statusRegularEmi: 'Regular EMI',
    monthTimelineLabel: 'Month',

    simpleGuideTitle: 'Detailed Graph Interpretation & Strategic Financial Insights',

    parchiAgency: 'STATE CHANNELIZING AGENCY (SCA)',
    parchiAgencySub: 'Micro-Enterprise Concessional Credit Approval Roadmap',
    parchiSlipNo: 'SLIP NO',
    parchiGenerated: 'Generated',
    parchiLocation: 'Beneficiary Location',
    parchiCategory: 'Business Category',
    parchiApprovedScheme: 'Approved Scheme',
    parchiAnnualInterest: 'Annual Interest Rate',
    parchiConcessional: '(Concessional)',
    parchiRow1: '1. Total Feasible Project Cost:',
    parchiRow2: '2. Beneficiary Required Margin (10%):',
    parchiRow3: '3. Concessional Loan Eligible (90%):',
    parchiRow4: '4. Moratorium Grace Period:',
    parchiRow5: '5. Quarterly Installment Amount:',
    parchiRow6: '6. Total Tenure:',
    parchiNextStepsTitle: '📋 Next Steps for Rural Beneficiary:',
    parchiStep1:
      'Take this printed roadmap slip to your local District/Block Channelizing Agency or Common Service Centre (CSC).',
    parchiStep2:
      'Submit identity proof (Aadhaar / Voter ID), proof of residence, and 10% margin bank proof.',
    parchiStep3:
      'Attend the 2-day micro-enterprise orientation provided under the scheme before loan disbursal.',
    printSlipBtn: 'Print Scheme Approval Slip (योजना पर्ची)',
  },

  hi: {
    appName: 'व्यापार साथी (Vyapa₹Sathi)',
    appSubtitle: 'भारत के ग्रामीण उद्यमियों के लिए',
    back: 'वापस',
    continue: 'आगे बढ़ें',
    submit: 'जमा करें',
    tryAgain: 'पुनः प्रयास करें',
    or: 'या',
    footer: 'व्यापार साथी (Vyapa₹Sathi) — भारत के ग्रामीण उद्यमियों के लिए समर्पित',
    rupees: '₹',
    step: 'चरण',
    of: 'का',
    completed: 'पूर्ण',
    editInputs: 'विवरण बदलें',

    steps: {
      language: 'भाषा',
      location: 'स्थान',
      capital: 'पूँजी',
      category: 'श्रेणी',
      report: 'रिपोर्ट व वित्त',
    },

    languageTitle: 'भाषा',
    languageHint: 'अपनी पसंदीदा भाषा चुनें',
    chooseLanguage: 'व्यापार साथी में आपका स्वागत है',
    chooseLanguageHint: 'अपनी पसंदीदा भाषा चुनकर शुरुआत करें।',

    locationTitle: 'आपका स्थान',
    locationHint: 'हमें बताएं कि आपका व्यवसाय किस क्षेत्र में स्थित है।',
    enterManually: 'स्थान खुद दर्ज करें',
    manualHint: 'अपने गाँव, कस्बा, शहर या ज़िले का नाम खोजें',
    locationPlaceholder: 'अपना स्थान लिखना शुरू करें',
    useCurrent: 'वर्तमान स्थान का उपयोग करें',
    currentHint: 'अपना स्थान अपने आप खोजने की अनुमति दें',
    detected: 'स्थान मिल गया',
    listening: 'सुन रहे हैं…',
    speechUnsupported: 'इस डिवाइस पर आवाज़ इनपुट समर्थित नहीं है।',
    speechError: 'आवाज़ साफ़ सुनाई नहीं दी। कृपया पुनः प्रयास करें।',
    locationAccessError: 'कृपया स्थान की अनुमति दें या खुद नाम लिखें।',
    continueLocation: 'आगे बढ़ें',

    capitalTitle: 'व्यवसाय पूँजी',
    capitalHint: 'आप कितने रुपये से व्यवसाय शुरू कर रहे हैं?',
    capitalPlaceholder: 'राशि दर्ज करें',
    quickSelect: 'त्वरित चयन:',

    categoryTitle: 'व्यवसाय श्रेणी',
    categoryHint: 'आप किस प्रकार का व्यवसाय शुरू करना चाहते हैं?',
    selectCategory: 'एक विकल्प चुनें',
    generateReportBtn: 'व्यवसाय एवं वित्तीय रिपोर्ट तैयार करें',
    categories: {
      tiffin: { name: 'टिफिन और घर का खाना', sub: 'दैनिक टिफिन, घर का भोजन व कैटरिंग' },
      tailoring: { name: 'सिलाई और बुटीक', sub: 'ब्लाउज, यूनिफॉर्म व कस्टम सिलाई' },
      beauty: { name: 'ब्यूटी पार्लर', sub: 'ब्राइडल, ग्रूमिंग व सैलून सेवाएं' },
      tuition: { name: 'ट्यूशन और कोचिंग', sub: 'स्कूल ट्यूशन, कौशल व परीक्षा कोचिंग' },
      pickles: { name: 'अचार, पापड़ और मसाला', sub: 'घर के बने अचार, पापड़ व मसाले' },
      handicrafts: { name: 'हस्तशिल्प और ऑनलाइन बिक्री', sub: 'हस्तनिर्मित उत्पाद व ऑनलाइन बिक्री' },
    },

    loadingKicker: 'ग्रामीण उद्यम रोडमैप',
    loadingHeading: 'व्यापार और वित्तीय योजना तैयार हो रही है',
    loadingTailor: 'के लिए विशेष अध्ययन तैयार किया जा रहा है',
    loadingMessages: [
      'आपके स्थानीय बाज़ार का विश्लेषण किया जा रहा है...',
      '5–10 किमी दायरे में ग्राहकों की माँग का आकलन किया जा रहा है...',
      'बाज़ार में कमियों और नए अवसरों की पहचान की जा रही है...',
      'सप्लाई-चेन और मौसमी जोखिमों का विश्लेषण हो रहा है...',
      'उत्पाद मूल्य और सही बिक्री दर का निर्धारण हो रहा है...',
      'सरकारी रियायती योजना नियमों (SCA/CA) से मिलान किया जा रहा है...',
      'व्यापक परामर्श व वित्तीय रिपोर्ट तैयार की जा रही है...',
    ],

    feasibilityReport: 'व्यवहार्यता रिपोर्ट',
    dataDrivenAnalysis: 'डेटा आधारित विश्लेषण',
    module1Tab: 'मॉड्यूल 1: व्यवहार्यता अध्ययन',
    module1TabDesc: 'दायरा, मांग, अवसर, SWOT और मूल्य निर्धारण',
    module2Tab: 'मॉड्यूल 2: वित्तीय कैलकुलेटर',
    module2TabDesc: '10:90 ढांचा, योजना चयन, ईएमआई व छूट अवधि',
    reportSummaryLocation: 'स्थान',
    reportSummaryCatchment: '5–10 किमी बाज़ार दायरा',
    reportSummaryCategory: 'श्रेणी',
    reportSummaryMargin: 'प्रारंभिक पूँजी',
    reportSummaryContribution: '10% उद्यमी अंशदान',
    reportNavOverview: 'अवलोकन',
    reportNavReach: 'बाज़ार पहुंच',
    reportNavMap: 'दायरा मानचित्र',
    reportNavOpportunities: 'अवसर',
    reportNavSwot: 'SWOT विश्लेषण',
    reportNavRisks: 'जोखिम',
    reportNavPricing: 'मूल्य निर्धारण',
    reportNavInsights: 'स्थानीय अंतर्दृष्टि',

    sec01Kicker: '01 / संक्षिप्त विवरण',
    sec01Title: 'व्यवसाय परिप्रेक्ष्य',
    sec01Subtitle: 'इस व्यवसाय की स्थानीय संभावनाओं का व्यावहारिक और शांत विश्लेषण।',

    sec02Kicker: '02 / स्थानीय मांग',
    sec02Title: 'बाज़ार पहुंच और ग्राहक मांग',
    sec02Subtitle: 'यह व्यवसाय किन्हें सेवा दे सकता है और उन तक कैसे पहुंचेगा?',
    chartCatchmentTitle: 'स्थानीय मांग और जनसंख्या आधार',
    chartCatchmentSub: '5–10 किमी दायरे में अनुमानित ग्राहक पहुंच',
    chartTotalConsumerBase: 'कुल उपभोक्ता आधार',
    chartTotalConsumerSub: 'स्थानीय दायरा निवासी',
    chartTargetHouseholds: 'लक्षित परिवार',
    chartTargetHouseholdsSub: 'दायरे में सीधे खरीदार परिवार',
    chartPurchasingPower: 'क्रय शक्ति',
    chartPurchasingPowerSub: 'मूल्य-संवेदनशील ग्रामीण अर्थव्यवस्था',
    targetCustomerGroups: 'लक्षित ग्राहक समूह',
    primaryDistributionChannels: 'प्रमुख वितरण माध्यम',
    aiInsight: 'एआई अंतर्दृष्टि:',

    sec03Kicker: '03 / भौगोलिक व दृश्य विश्लेषण',
    sec03Title: 'दायरा मानचित्र एवं 10 किमी क्षेत्र',
    sec03Subtitle: 'के चारों ओर 10 किमी का बाज़ार क्षेत्र दर्शाने वाला भौगोलिक मानचित्र।',
    mapCanvasTitle: 'दायरा मानचित्र कैनवास',
    mapCanvasSub: 'आपके चुने गए स्थान के चारों ओर 5–10 किमी का दायरा प्रदर्शित होगा।',
    mapRadiusBadge: 'किमी दायरा',

    sec04Kicker: '04 / बाज़ार की कमी व नए अवसर',
    sec04Title: 'अवसर विश्लेषण',
    sec04Subtitle: 'स्थानीय अर्थव्यवस्था में यह व्यवसाय कहाँ एक नई और मजबूत जगह बना सकता है?',
    sec04Lead:
      'सबसे मजबूत अवसर स्थानीय ज़रूरतों से जुड़ा है: उन ग्राहकों की नियमित असुविधा दूर करें जिन्हें अभी दूर जाना पड़ता है या अनियमित सेवा मिलती है।',
    recommendedOpportunity: 'अनुशंसित अवसर',
    opportunityLabel: 'अवसर',
    demandLabel: 'मांग',
    demandHigh: 'उच्च',
    demandMedium: 'मध्यम',
    demandLow: 'सामान्य',

    sec05Kicker: '05 / रणनीतिक दृष्टिकोण',
    sec05Title: 'SWOT विश्लेषण (ताकत, कमज़ोरी, अवसर, चुनौतियाँ)',
    sec05Subtitle: 'स्थानीय भूगोल, व्यवसाय प्रकार और योजना बजट के अनुसार तैयार किया गया।',
    strengths: 'ताकतें (Strengths)',
    weaknesses: 'कमज़ोरियाँ (Weaknesses)',
    opportunities: 'अवसर (Opportunities)',
    threats: 'चुनौतियाँ (Threats)',

    sec06Kicker: '06 / सावधानियां व जोखिम',
    sec06Title: 'स्थानीय जोखिम व चुनौतियाँ',
    sec06Subtitle: 'कच्चे माल की आपूर्ति, मौसमी उतार-चढ़ाव और उनसे बचाव के ठोस उपाय।',
    severityLabel: 'गंभीरता',
    mitigationLabel: 'बचाव / समाधान:',
    overallLocalRisk: 'कुल स्थानीय जोखिम',
    mediumRisk: 'मध्यम',

    sec07Kicker: '07 / इकाई अर्थशास्त्र व मूल्य',
    sec07Title: 'उत्पाद और मूल्य निर्धारण',
    sec07Subtitle: 'स्थानीय क्रय क्षमता के आधार पर अनुशंसित उत्पाद दरें।',
    priceChartTitle: 'स्थानीय उत्पाद मूल्य तुलना',
    priceChartSub: 'अनुशंसित प्रारंभिक मूल्य बनाम प्रचलित बाज़ार दर',
    priceChartFooter: 'स्थानीय हाट और नज़दीकी ब्लॉक बाज़ार के औसत के आधार पर मूल्य सुझाव।',
    recommendedStartPrice: 'अनुशंसित शुरुआती मूल्य',
    localPurchasingPower: 'स्थानीय क्रय शक्ति',
    demandLevel: 'मांग स्तर',
    pricingStrategyLabel: 'मूल्य निर्धारण रणनीति',
    pricingDisclaimer: 'ये अनुमानित योजना दरें हैं, वास्तविक बाज़ार में स्थानीय स्तर पर सत्यापित करें।',

    sec08Kicker: '08 / स्थानीय संदर्भ',
    sec08Title: 'स्थानीय बाज़ार अंतर्दृष्टि',
    sec08Subtitle: 'स्थानीय परिस्थितियां जो ग्राहकों की मांग और कार्यप्रणाली को दिशा देती हैं।',
    insightPopulation: 'अनुमानित जनसंख्या',
    insightDensity: 'लक्षित ग्राहक घनत्व',
    insightPurchasingPower: 'क्रय शक्ति',
    insightLivelihood: 'मुख्य आजीविका',
    insightSeasonal: 'मौसमी चक्र',
    insightSeasonalVal: 'स्थिर मांग व मौसमी बढ़ोतरी',
    insightMarketAccess: 'नज़दीकी बाज़ार पहुंच',
    insightSupplyPoints: 'प्रमुख आपूर्ति केंद्र',
    insightLocalRead: 'स्थानीय निष्कर्ष',

    nextStepKicker: 'अगला चरण: वित्तीय इंजन',
    nextStepTitle: 'रियायती ऋण और सरकारी योजना पात्रता देखें',
    nextStepDesc:
      'अपनी 10% पूँजी, 90% सरकारी ऋण आवंटन और त्रैमासिक ईएमआई छूट अनुसूची देखें।',
    nextStepBtn: 'वित्तीय कैलकुलेटर और योजना विवरण खोलें',
    reportDisclaimer:
      'यह रिपोर्ट प्रारंभिक व्यापार नियोजन के लिए एआई-सहायता प्राप्त व्यवहार्यता अनुमान है। निवेश या वित्तीय निर्णय लेने से पहले बाज़ार के आंकड़ों की स्थानीय स्तर पर पुष्टि करें।',
    switchModuleBtn: 'इस पर जाएं:',

    errorHeading: 'रिपोर्ट तैयार करते समय कोई समस्या आई।',
    lowDemandHeading: 'सीमित बाज़ार अवसर',
    lowDemandText:
      'इस श्रेणी को इस स्थान पर अतिरिक्त पुष्टि की आवश्यकता हो सकती है। पूँजी लगाने से पहले अन्य व्यवसाय विकल्पों की तुलना करें।',
    exploreOtherBtn: 'अन्य व्यवसाय विकल्प देखें',

    m2Kicker: 'मॉड्यूल 02: स्मार्ट वित्तीय इंजन',
    m2Title: 'स्मार्ट वित्तीय कैलकुलेटर और योजना मार्गदर्शिका',
    m2Subtitle:
      'ग्रामीण सूक्ष्म उद्यमियों के लिए संस्थागत वित्तीय ढांचा। आपकी 10% पूँजी को 90% सरकारी रियायती योजनाओं से जोड़ता है।',
    m2TabScheme: 'योजना व ऋण विवरण',
    m2TabSchedule: 'त्रैमासिक पुनर्भुगतान तालिका',
    m2TabParchi: 'योजना पर्ची (प्रिंट स्लिप)',

    yourCash10: 'आपकी पूँजी (10%)',
    yourStartingContrib: 'आपका प्रारंभिक अंशदान',
    recommendedProjectSize: 'अनुशंसित परियोजना लागत',
    feasibleSetupCapital: 'उचित स्थापना लागत',
    govtLoan90: 'सरकारी ऋण (90%)',
    concessionalSchemeFunding: 'रियायती योजना वित्तपोषण',
    schemeTerms: 'योजना की शर्तें',
    tenureAndGrace: 'वर्ष अवधि, छूट',

    marginTag: 'आपकी मार्जिन पूँजी (10%)',
    marginTitle: 'उपलब्ध निवेश राशि',
    marginHelper:
      'अपनी उपलब्ध राशि दर्ज करें या बदलें। सरकारी चैनल एजेंसी (SCA/CA) शेष 90% राशि रियायती ऋण के रूप में देती है।',
    advisoryBadge: 'व्यवहार्यता सलाह',
    theoreticalMaxLabel: 'अधिकतम सैद्धांतिक पात्रता:',
    recommendedSizeLabel: 'अनुशंसित परियोजना आकार:',
    recommendedSizeAdvice:
      'स्थानीय मांग विश्लेषण के आधार पर शुरुआत करें। केवल अधिक सीमा होने के कारण अत्यधिक ऋण न लें।',

    autoRoutedBadge: 'स्वचालित योजना मिलान',
    tier1Badge: 'स्तर 1: सूक्ष्म योजना',
    tier2Badge: 'स्तर 2: सावधि ऋण योजना',
    microSchemeTitle: 'सूक्ष्म वित्त योजना (Micro Finance Scheme)',
    termLoanSchemeTitle: 'सावधि ऋण योजना (Term Loan Scheme)',
    microSchemeDesc:
      'छोटे आय-सृजन कार्यों के लिए (परियोजना लागत ₹1.40 लाख तक)। अति-कम ब्याज दर पर अधिकतम वित्तीय राहत।',
    termLoanSchemeDesc:
      'मध्यम ग्रामीण उद्यमों के लिए (परियोजना लागत ₹1.40 लाख से ₹50.00 लाख तक), 7 वर्ष की आरामदायक पुनर्भुगतान अवधि के साथ।',
    concessionalInterest: 'रियायती ब्याज दर',
    fixedGovtRate: 'स्थिर सरकारी दर',
    repaymentTenure: 'पुनर्भुगतान अवधि',
    quartersSub: 'तिमाही',
    moratoriumGrace: 'मोराटोरियम छूट',
    zeroPrincipalStress: 'मूलधन भुगतान से मुक्त अवधि',
    govtLoanShare: 'सरकारी ऋण हिस्सा',
    directLoanSub: 'सीधा SCA/CA ऋण',
    aboveCapWarning:
      'ध्यान दें: परियोजना लागत ₹50.00 लाख की अधिकतम सीमा से अधिक है। रियायती ऋण ₹45.00 लाख तक सीमित रहेगा।',

    savingsTitle: 'व्यावसायिक बैंक / एमएफआई की तुलना में ब्याज बचत',
    savingsSubtitle: '6.5%–8% सरकारी योजना की 15% बैंक ब्याज दर से तुलना',
    totalEstimatedSavings: 'कुल अनुमानित बचत',
    savePerQuarter: 'प्रति तिमाही बचत',

    capitalStructureTag: 'वित्तीय संरचना',
    capitalStructureTitle: 'परियोजना पूँजी संरचना (10 : 90)',
    canvasTotalProject: 'कुल परियोजना',
    legendYourCash: 'आपकी पूँजी (10%)',
    legendGovtLoan: 'सरकारी ऋण (90%)',
    beneficiaryMarginRow: 'लाभार्थी अंशदान (10%)',
    scaLoanRow: 'SCA/CA रियायती ऋण (90%)',
    totalProjectCostRow: 'कुल परियोजना स्थापना लागत',

    repaymentTimelineTag: 'पुनर्भुगतान समय-सीमा',
    repaymentTimelineTitle: 'मोराटोरियम छूट व त्रैमासिक समय-सारिणी',
    moratoriumWhy:
      'मोराटोरियम का महत्व: पहले छूट महीनों में आप बिना मूलधन के तनाव के व्यवसाय स्थापित करने, बिक्री बढ़ाने और लाभ कमाने पर ध्यान केंद्रित करते हैं।',
    canvasMonth0: 'माह 0',
    canvasLoanDisbursal: 'ऋण वितरण',
    canvasMonth: 'माह',
    canvasMoratoriumEnds: 'छूट समाप्त',
    canvasYear: 'वर्ष',
    canvasDebtFree: 'ऋण मुक्त!',
    canvasGracePeriod: 'छूट अवधि',
    canvasRepayment: 'ईएमआई पुनर्भुगतान',
    quarterlyInstallment: 'त्रैमासिक किस्त',
    every3Months: 'हर 3 माह में',
    monthlyEquivalent: 'मासिक समतुल्य',
    dailyBudgetTip: 'दैनिक बिक्री से बचत करें',

    sustainabilityTag: 'व्यावसायिक निरंतरता',
    sustainabilityTitle: 'त्रैमासिक नकदी प्रवाह व सुरक्षा मार्जिन',
    canvasQtrRevenue: 'तिमाही आय',
    canvasExpectedSales: 'अनुमानित बिक्री',
    canvasOperatingCost: 'लागत',
    canvasRawMaterial: 'कच्चा माल व बिल',
    canvasLoanInstallment: 'ऋण किस्त',
    canvasGovtEmi: 'सरकारी योजना ईएमआई',
    canvasNetInPocket: 'शुद्ध बचत',
    canvasCleanProfit: 'आपकी शुद्ध आय',
    dscrBannerTitle: 'सुरक्षित पुनर्भुगतान कवरेज (DSCR ~2.1x)',
    dscrBannerText: 'आपकी अनुमानित शुद्ध बचत ऋण किस्त के ऊपर एक सुरक्षित बचत बनाए रखती है।',

    detailedAmortizationTag: 'विस्तृत पुनर्भुगतान विवरण',
    completeScheduleTitle: 'संपूर्ण त्रैमासिक पुनर्भुगतान तालिका',
    amortizationHelper: 'घटते मूलधन शेष पर गणना की गई',
    printTableBtn: 'तालिका प्रिंट करें',
    thQuarter: 'तिमाही',
    thTimeline: 'समय-सीमा',
    thStatus: 'स्थिति',
    thPrincipalPaid: 'मूलधन भुगतान',
    thInterest: 'रियायती ब्याज',
    thTotalInstallment: 'कुल किस्त',
    thClosingBalance: 'शेष ऋण',
    statusMoratoriumGrace: '✨ मोराटोरियम छूट',
    statusRegularEmi: 'नियमित ईएमआई',
    monthTimelineLabel: 'माह',

    simpleGuideTitle: 'विस्तृत ग्राफ़ विश्लेषण एवं रणनीतिक वित्तीय मार्गदर्शन',

    parchiAgency: 'राज्य चैनल एजेंसी (SCA)',
    parchiAgencySub: 'सूक्ष्म उद्यम रियायती ऋण स्वीकृति रोडमैप',
    parchiSlipNo: 'पर्ची संख्या',
    parchiGenerated: 'दिनांक',
    parchiLocation: 'लाभार्थी का स्थान',
    parchiCategory: 'व्यवसाय श्रेणी',
    parchiApprovedScheme: 'स्वीकृत योजना',
    parchiAnnualInterest: 'वार्षिक ब्याज दर',
    parchiConcessional: '(रियायती)',
    parchiRow1: '1. कुल व्यवहार्य परियोजना लागत:',
    parchiRow2: '2. आवश्यक लाभार्थी अंशदान (10%):',
    parchiRow3: '3. पात्र रियायती ऋण (90%):',
    parchiRow4: '4. मोराटोरियम छूट अवधि:',
    parchiRow5: '5. त्रैमासिक किस्त राशि:',
    parchiRow6: '6. कुल अवधि:',
    parchiNextStepsTitle: '📋 ग्रामीण लाभार्थी के लिए अगले कदम:',
    parchiStep1:
      'इस प्रिंट पर्ची को अपने ज़िला/ब्लॉक चैनल एजेंसी या जन सेवा केंद्र (CSC) ले जाएं।',
    parchiStep2:
      'पहचान पत्र (आधार/वोटर कार्ड), निवास प्रमाण और 10% पूँजी का बैंक विवरण जमा करें।',
    parchiStep3:
      'ऋण वितरण से पूर्व योजना के तहत आयोजित 2 दिवसीय सूक्ष्म उद्यम कार्यशाला में भाग लें।',
    printSlipBtn: 'योजना पर्ची प्रिंट करें',
  },
};

// Fallback logic for all other 20 languages using translated copy or English defaults
const regionalFallbacks: Partial<Record<LanguageCode, Partial<TranslationDictionary>>> = {
  bn: {
    appName: 'গ্রামীণ উদ্যোগ পরামর্শ',
    appSubtitle: 'ভারতের গ্রামীণ উদ্যোক্তাদের জন্য',
    back: 'ফিরে যান',
    continue: 'এগিয়ে যান',
    submit: 'জমা দিন',
    tryAgain: 'আবার চেষ্টা করুন',
    footer: 'ভারতের গ্রামীণ উদ্যোক্তাদের জন্য',
    steps: { language: 'ভাষা', location: 'অবস্থান', capital: 'মূলধন', category: 'শ্রেণী', report: 'রিপোর্ট ও অর্থায়ন' },
    languageTitle: 'ভাষা',
    chooseLanguage: 'স্বাগতম',
    locationTitle: 'আপনার অবস্থান',
    capitalTitle: 'ব্যবসায় মূলধন',
    categoryTitle: 'ব্যবসায় শ্রেণী',
    generateReportBtn: 'ব্যবসায় ও আর্থিক রিপোর্ট তৈরি করুন',
    feasibilityReport: 'সমীক্ষা রিপোর্ট',
    module1Tab: 'মডিউল ১: সম্ভাব্যতা সমীক্ষা',
    module2Tab: 'মডিউল ২: আর্থিক ক্যালকুলেটর',
    m2Title: 'স্মার্ট আর্থিক ক্যালকুলেটর ও স্কিম রাউটার',
    printSlipBtn: 'যোজনা স্লিপ প্রিন্ট করুন',
  },
  ta: {
    appName: 'கிராமப்புற தொழில் வழிகாட்டி',
    appSubtitle: 'இந்தியாவின் கிராமப்புற தொழில்முனைவோருக்காக',
    back: 'பின்செல்க',
    continue: 'தொடரவும்',
    submit: 'சமர்ப்பிக்கவும்',
    tryAgain: 'மீண்டும் முயற்சிக்கவும்',
    footer: 'இந்தியாவின் கிராமப்புற தொழில்முனைவோருக்காக',
    steps: { language: 'மொழி', location: 'இருப்பிடம்', capital: 'மூலதனம்', category: 'வகை', report: 'அறிக்கை & நிதி' },
    languageTitle: 'மொழி',
    chooseLanguage: 'வரவேற்கிறோம்',
    locationTitle: 'உங்கள் இருப்பிடம்',
    capitalTitle: 'வணிக மூலதனம்',
    categoryTitle: 'வணிக வகை',
    generateReportBtn: 'வணிக மற்றும் நிதி அறிக்கையை உருவாக்கவும்',
    feasibilityReport: 'சாத்தியக்கூறு அறிக்கை',
    module1Tab: 'தொகுதி 1: சாத்தியக்கூறு ஆய்வு',
    module2Tab: 'தொகுதி 2: நிதி கால்குலேட்டர்',
    m2Title: 'ஸ்மார்ட் நிதி கால்குலேட்டர்',
    printSlipBtn: 'திட்ட சீட்டை அச்சிடுக',
  },
  te: {
    appName: 'గ్రామీణ వ్యాపార సలహాదారు',
    appSubtitle: 'భారతదేశ గ్రామీణ వ్యాపారవేత్తల కోసం',
    back: 'వెనుకకు',
    continue: 'కొనసాగించండి',
    submit: 'సమర్పించండి',
    tryAgain: 'మళ్ళీ ప్రయత్నించండి',
    footer: 'భారతదేశ గ్రామీణ వ్యాపారవేత్తల కోసం',
    steps: { language: 'భాష', location: 'ప్రాంతం', capital: 'మూలధనం', category: 'వర్గం', report: 'నివేదిక & ఆర్థికం' },
    languageTitle: 'భాష',
    chooseLanguage: 'స్వాగతం',
    locationTitle: 'మీ ప్రాంతం',
    capitalTitle: 'వ్యాపార మూలధనం',
    categoryTitle: 'వ్యాపార వర్గం',
    generateReportBtn: 'వ్యాపార & ఆర్థిక నివేదికను రూపొందించండి',
    feasibilityReport: 'సాధ్యత నివేదిక',
    module1Tab: 'మాడ్యూల్ 1: సాధ్యత అధ్యయనం',
    module2Tab: 'మాడ్యూల్ 2: ఫైనాన్షియల్ కాలిక్యులేటర్',
    m2Title: 'స్మార్ట్ ఫైనాన్షియల్ కాలిక్యులేటర్',
    printSlipBtn: 'పథకం రసీదును ప్రింట్ చేయండి',
  },
  mr: {
    appName: 'ग्रामीण व्यवसाय सल्लागार',
    appSubtitle: 'भारताच्या ग्रामीण उद्योजकांसाठी',
    back: 'मागे जा',
    continue: 'पुढे जा',
    submit: 'प्रस्तुत करा',
    tryAgain: 'पुन्हा प्रयत्न करा',
    footer: 'भारताच्या ग्रामीण उद्योजकांसाठी',
    steps: { language: 'भाषा', location: 'ठिकाण', capital: 'भांडवल', category: 'श्रेणी', report: 'अहवाल व वित्त' },
    languageTitle: 'भाषा',
    chooseLanguage: 'स्वागत आहे',
    locationTitle: 'तुमचे ठिकाण',
    capitalTitle: 'व्यवसाय भांडवल',
    categoryTitle: 'व्यवसाय श्रेणी',
    generateReportBtn: 'व्यवसाय व वित्तीय अहवाल तयार करा',
    feasibilityReport: 'व्यवहार्यता अहवाल',
    module1Tab: 'मॉड्यूल १: व्यवहार्यता अभ्यास',
    module2Tab: 'मॉड्यूल २: वित्तीय कॅल्क्युलेटर',
    m2Title: 'स्मार्ट वित्तीय कॅल्क्युलेटर',
    printSlipBtn: 'योजना पावती प्रिंट करा',
  },
  gu: {
    appName: 'ગ્રામીણ વ્યવસાય સલાહકાર',
    appSubtitle: 'ભારતના ગ્રામીણ ઉદ્યોગસાહસિકો માટે',
    back: 'પાછા જાઓ',
    continue: 'આગળ વધો',
    submit: 'સબમિટ કરો',
    tryAgain: 'ફરી પ્રયાસ કરો',
    footer: 'ભારતના ગ્રામીણ ઉદ્યોગસાહસિકો માટે',
    steps: { language: 'ભાષા', location: 'સ્થાન', capital: 'મૂડી', category: 'શ્રેણી', report: 'અહેવાલ અને નાણાં' },
    languageTitle: 'ભાષા',
    chooseLanguage: 'સ્વાગત છે',
    locationTitle: 'તમારું સ્થાન',
    capitalTitle: 'વ્યવસાય મૂડી',
    categoryTitle: 'વ્યવસાય શ્રેણી',
    generateReportBtn: 'વ્યવસાય અને નાણાકીય અહેવાલ બનાવો',
    feasibilityReport: 'શક્યતા અહેવાલ',
    module1Tab: 'મોડ્યુલ ૧: શક્યતા અભ્યાસ',
    module2Tab: 'મોડ્યુલ ૨: નાણાકીય કેલ્ક્યુલેટર',
    m2Title: 'સ્માર્ટ નાણાકીય કેલ્ક્યુલેટર',
    printSlipBtn: 'યોજના સ્લિપ પ્રિન્ટ કરો',
  },
  kn: {
    appName: 'ಗ್ರಾಮೀಣ ಉದ್ಯಮ ಸಲಹೆಗಾರ',
    appSubtitle: 'ಭಾರತದ ಗ್ರಾಮೀಣ ಉದ್ಯಮಿಗಳಿಗಾಗಿ',
    back: 'ಹಿಂದೆ',
    continue: 'ಮುಂದುವರಿಸಿ',
    submit: 'ಸಲ್ಲಿಸಿ',
    tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    footer: 'ಭಾರತದ ಗ್ರಾಮೀಣ ಉದ್ಯಮಿಗಳಿಗಾಗಿ',
    steps: { language: 'ಭಾಷೆ', location: 'ಸ್ಥಳ', capital: 'ಬಂಡವಾಳ', category: 'ವರ್ಗ', report: 'ವರದಿ ಮತ್ತು ಹಣಕಾಸು' },
    languageTitle: 'ಭಾಷೆ',
    chooseLanguage: 'ಸ್ವಾಗತ',
    locationTitle: 'ನಿಮ್ಮ ಸ್ಥಳ',
    capitalTitle: 'ವ್ಯಾಪಾರ ಬಂಡವಾಳ',
    categoryTitle: 'ವ್ಯಾಪಾರ ವರ್ಗ',
    generateReportBtn: 'ವ್ಯಾಪಾರ ಮತ್ತು ಹಣಕಾಸು ವರದಿ ರಚಿಸಿ',
    feasibilityReport: 'ಸಾಧ್ಯತಾ ವರದಿ',
    module1Tab: 'ಮಾಡ್ಯೂಲ್ 1: ಸಾಧ್ಯತಾ ಅಧ್ಯಯನ',
    module2Tab: 'ಮಾಡ್ಯೂಲ್ 2: ಹಣಕಾಸು ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    m2Title: 'ಸ್ಮಾರ್ಟ್ ಹಣಕಾಸು ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    printSlipBtn: 'ಯೋಜನೆ ಚೀಟಿ ಮುದ್ರಿಸಿ',
  },
  ml: {
    appName: 'ഗ്രാമീണ സംരംഭക ഉപദേശകൻ',
    appSubtitle: 'ഇന്ത്യയിലെ ഗ്രാമീണ സംരംഭകർക്കായി',
    back: 'തിരികെ',
    continue: 'തുടരുക',
    submit: 'സമർപ്പിക്കുക',
    tryAgain: 'വീണ്ടും ശ്രമിക്കുക',
    footer: 'ഇന്ത്യയിലെ ഗ്രാമീണ സംരംഭകർക്കായി',
    steps: { language: 'ഭാഷ', location: 'സ്ഥലം', capital: 'മൂലധനം', category: 'വിഭാഗം', report: 'റിപ്പോർട്ടും ധനകാര്യവും' },
    languageTitle: 'ഭാഷ',
    chooseLanguage: 'സ്വാഗതം',
    locationTitle: 'നിങ്ങളുടെ സ്ഥലം',
    capitalTitle: 'ബിസിനസ്സ് മൂലധനം',
    categoryTitle: 'ബിസിനസ്സ് വിഭാഗം',
    generateReportBtn: 'ബിസിനസ്സ്, സാമ്പത്തിക റിപ്പോർട്ട് തയ്യാറാക്കുക',
    feasibilityReport: 'സാധ്യത റിപ്പോർട്ട്',
    module1Tab: 'മൊഡ്യൂൾ 1: സാധ്യതാ പഠനം',
    module2Tab: 'മൊഡ്യൂൾ 2: സാമ്പത്തിക കാൽക്കുലേറ്റർ',
    m2Title: 'സ്മാർട്ട് ഫിനാൻഷ്യൽ കാൽക്കുലേറ്റർ',
    printSlipBtn: 'പദ്ധതി സ്ലിപ്പ് പ്രിൻ്റ് ചെയ്യുക',
  },
  pa: {
    appName: 'ਪੇਂਡੂ ਉੱਦਮ ਸਲਾਹਕਾਰ',
    appSubtitle: 'ਭਾਰਤ ਦੇ ਪੇਂਡੂ ਉੱਦਮੀਆਂ ਲਈ',
    back: 'ਪਿੱਛੇ',
    continue: 'ਅੱਗੇ ਵਧੋ',
    submit: 'ਜਮ੍ਹਾਂ ਕਰੋ',
    tryAgain: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    footer: 'ਭਾਰਤ ਦੇ ਪੇਂਡੂ ਉੱਦਮੀਆਂ ਲਈ',
    steps: { language: 'ਭਾਸ਼ਾ', location: 'ਟਿਕਾਣਾ', capital: 'ਪੂੰਜੀ', category: 'ਸ਼੍ਰੇਣੀ', report: 'ਰਿਪੋਰਟ ਅਤੇ ਵਿੱਤ' },
    languageTitle: 'ਭਾਸ਼ਾ',
    chooseLanguage: 'ਜੀ ਆਇਆਂ ਨੂੰ',
    locationTitle: 'ਤੁਹਾਡਾ ਟਿਕਾਣਾ',
    capitalTitle: 'ਕਾਰੋਬਾਰ ਪੂੰਜੀ',
    categoryTitle: 'ਕਾਰੋਬਾਰ ਸ਼੍ਰੇਣੀ',
    generateReportBtn: 'ਕਾਰੋਬਾਰੀ ਅਤੇ ਵਿੱਤੀ ਰਿਪੋਰਟ ਤਿਆਰ ਕਰੋ',
    feasibilityReport: 'ਸੰਭਾਵਨਾ ਰਿਪੋਰਟ',
    module1Tab: 'ਮੌਡਿਊਲ 1: ਸੰਭਾਵਨਾ ਅਧਿਐਨ',
    module2Tab: 'ਮੌਡਿਊਲ 2: ਵਿੱਤੀ ਕੈਲਕੁਲੇਟਰ',
    m2Title: 'ਸਮਾਰਟ ਵਿੱਤੀ ਕੈਲਕੁਲੇਟਰ',
    printSlipBtn: 'ਯੋਜਨਾ ਪਰਚੀ ਪ੍ਰਿੰਟ ਕਰੋ',
  },
  or: {
    appName: 'ଗ୍ରାମୀଣ ଉଦ୍ୟୋଗ ପରାମର୍ଶଦାତା',
    appSubtitle: 'ଭାରତର ଗ୍ରାମୀଣ ଉଦ୍ୟୋଗୀଙ୍କ ପାଇଁ',
    back: 'ପଛକୁ',
    continue: 'ଆଗକୁ ଯାଆନ୍ତୁ',
    submit: 'ଦାଖଲ କରନ୍ତୁ',
    tryAgain: 'ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ',
    footer: 'ଭାରତର ଗ୍ରାମୀଣ ଉଦ୍ୟୋଗୀଙ୍କ ପାଇଁ',
    steps: { language: 'ଭାଷା', location: 'ସ୍ଥାନ', capital: 'ମୂଳଧନ', category: 'ଶ୍ରେଣୀ', report: 'ରିପୋର୍ଟ ଏବଂ ଆର୍ଥିକ' },
    languageTitle: 'ଭାଷା',
    chooseLanguage: 'ସ୍ୱାଗତ',
    locationTitle: 'ଆପଣଙ୍କ ସ୍ଥାନ',
    capitalTitle: 'ବ୍ୟବସାୟ ମୂଳଧନ',
    categoryTitle: 'ବ୍ୟବସାୟ ଶ୍ରେଣୀ',
    generateReportBtn: 'ବ୍ୟବସାୟିକ ଏବଂ ଆର୍ଥିକ ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
    feasibilityReport: 'ସମ୍ଭାବ୍ୟତା ରିପୋର୍ଟ',
    module1Tab: 'ମଡ୍ୟୁଲ୍ ୧: ସମ୍ଭାବ୍ୟତା ଅଧ୍ୟୟନ',
    module2Tab: 'ମଡ୍ୟୁଲ୍ ୨: ଆର୍ଥିକ କ୍ୟାଲକୁଲେଟର',
    m2Title: 'ସ୍ମାର୍ଟ ଆର୍ଥିକ କ୍ୟାଲକୁଲେଟର',
    printSlipBtn: 'ଯୋଜନା ପର୍ଚି ପ୍ରିଣ୍ଟ କରନ୍ତୁ',
  },
  ur: {
    appName: 'دیہی کاروباری مشیر',
    appSubtitle: 'ہندوستان کے دیہی کاروباریوں کے لیے',
    back: 'پیچھے',
    continue: 'جاری رکھیں',
    submit: 'جمع کریں',
    tryAgain: 'دوبارہ کوشش کریں',
    footer: 'ہندوستان کے دیہی کاروباریوں کے لیے',
    steps: { language: 'زبان', location: 'مقام', capital: 'سرمایہ', category: 'زمرہ', report: 'رپورٹ اور مالیات' },
    languageTitle: 'زبان',
    chooseLanguage: 'خوش آمدید',
    locationTitle: 'آپ کا مقام',
    capitalTitle: 'کاروباری سرمایہ',
    categoryTitle: 'کاروباری زمرہ',
    generateReportBtn: 'کاروباری اور مالیاتی رپورٹ تیار کریں',
    feasibilityReport: 'امکانی رپورٹ',
    module1Tab: 'ماڈیول 1: امکانی مطالعہ',
    module2Tab: 'ماڈیول 2: فنانشل کیلکولیٹر',
    m2Title: 'اسمارٹ فنانشل کیلکولیٹر',
    printSlipBtn: 'اسکیم پرچی پرنٹ کریں',
  },
};

const defaultEnglish = translations.en as TranslationDictionary;

// Fill in other language defaults
const allLangCodes: LanguageCode[] = [
  'en', 'hi', 'as', 'bn', 'brx', 'doi', 'gu', 'kn', 'ks', 'kok',
  'mai', 'ml', 'mni', 'mr', 'ne', 'or', 'pa', 'sa', 'sat', 'sd',
  'ta', 'te', 'ur'
];

for (const code of allLangCodes) {
  if (!translations[code]) {
    const regional = regionalFallbacks[code] || {};
    translations[code] = {
      ...defaultEnglish,
      ...regional,
      steps: {
        ...defaultEnglish.steps,
        ...(regional.steps || {}),
      },
      categories: {
        ...defaultEnglish.categories,
        ...(regional.categories || {}),
      },
    };
  }
}

export function getTranslation(lang: LanguageCode): TranslationDictionary {
  return (translations[lang] as TranslationDictionary) || defaultEnglish;
}

