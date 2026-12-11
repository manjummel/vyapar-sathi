import { VyaparContext, VyaparFinancials } from '@/vite-env';

export interface SectorFinancialProfile {
  opexRate: number;
  marginMulti: number;
  revScale: number;
  defaultName: string;
}

export const SECTOR_FINANCIAL_PROFILES: Record<string, SectorFinancialProfile> = {
  tiffin: { opexRate: 0.55, marginMulti: 4.5, revScale: 1.35, defaultName: 'Tiffin & Home Food' },
  tailoring: { opexRate: 0.48, marginMulti: 4.2, revScale: 1.3, defaultName: 'Tailoring & Boutique' },
  beauty: { opexRate: 0.45, marginMulti: 4.4, revScale: 1.3, defaultName: 'Beauty Parlour' },
  tuition: { opexRate: 0.35, marginMulti: 3.8, revScale: 1.25, defaultName: 'Tuition & Coaching' },
  pickles: { opexRate: 0.52, marginMulti: 4.6, revScale: 1.35, defaultName: 'Pickles, Papad & Masala' },
  dairy: { opexRate: 0.52, marginMulti: 4.8, revScale: 1.35, defaultName: 'Dairy Farming' },
  retail: { opexRate: 0.65, marginMulti: 3.5, revScale: 1.45, defaultName: 'Retail Kirana Store' },
  textiles: { opexRate: 0.48, marginMulti: 4.2, revScale: 1.3, defaultName: 'Textiles & Tailoring' },
  poultry: { opexRate: 0.58, marginMulti: 5.0, revScale: 1.4, defaultName: 'Poultry Farm' },
  pharmacy: { opexRate: 0.7, marginMulti: 3.8, revScale: 1.25, defaultName: 'Rural Pharmacy' },
  foodProcessing: { opexRate: 0.55, marginMulti: 4.5, revScale: 1.35, defaultName: 'Agro & Food Processing' },
  handicrafts: { opexRate: 0.42, marginMulti: 3.2, revScale: 1.2, defaultName: 'Handicrafts & Artisans' },
  electronics: { opexRate: 0.6, marginMulti: 4.0, revScale: 1.3, defaultName: 'Mobile & Electronics Service' },
};

/**
 * Computes official rural enterprise scheme financials:
 * Standard 10:90 promoter equity to scheme debt ratio
 * Microfinance benchmark for capital <= ₹14,000 (6.5% interest, 3-yr tenure, 3-mo moratorium)
 * Standard benchmark for capital > ₹14,000 (8.0% interest, 7-yr tenure, 6-mo moratorium)
 */
export function computeFinancialPlan(marginInput: number | string, category: string = 'dairy'): VyaparFinancials {
  const marginNum = typeof marginInput === 'string' 
    ? parseInt(marginInput.replace(/[^\d]/g, ''), 10) 
    : marginInput;
  const margin = isNaN(marginNum) || marginNum <= 0 ? 50000 : marginNum;

  const profile = SECTOR_FINANCIAL_PROFILES[category] || SECTOR_FINANCIAL_PROFILES.dairy;

  const isMicroFinance = margin <= 14000;
  const interestRate = isMicroFinance ? 6.5 : 8.0;
  const tenureYears = isMicroFinance ? 3 : 7;
  const moratoriumMonths = isMicroFinance ? 3 : 6;
  const maxCap = isMicroFinance ? 126000 : 4500000;

  const actualProjectCost = Math.round(margin / 0.1);
  const loanAmount = Math.round(Math.min(actualProjectCost * 0.9, maxCap));
  const requiredMargin = Math.round(actualProjectCost * 0.1);

  const totalQuarters = tenureYears * 4;
  const moratoriumQuarters = Math.ceil(moratoriumMonths / 3);
  const activeRepaymentQuarters = Math.max(1, totalQuarters - moratoriumQuarters);

  const quarterlyInterestRate = interestRate / 100 / 4;
  const principalPerQuarter = Math.round(loanAmount / activeRepaymentQuarters);
  const averageInterestPerQuarter = Math.round((loanAmount * quarterlyInterestRate) / 2);
  const quarterlyEmi = principalPerQuarter + averageInterestPerQuarter;
  const monthlyEquivalent = Math.round(quarterlyEmi / 3);

  // Commercial comparison
  const commercialInterestRate = 0.15 / 4;
  const commercialQuarterlyEMI = Math.round(loanAmount / totalQuarters + loanAmount * commercialInterestRate);
  const quarterlySavings = Math.max(0, commercialQuarterlyEMI - quarterlyEmi);
  const totalSavings = quarterlySavings * totalQuarters;

  // Feasibility & cash flow
  const estimatedQuarterlyRevenue = Math.round(margin * profile.marginMulti * profile.revScale);
  const estimatedQuarterlyOpex = Math.round(estimatedQuarterlyRevenue * profile.opexRate);
  const estimatedNetProfit = Math.max(0, estimatedQuarterlyRevenue - estimatedQuarterlyOpex - quarterlyEmi);

  return {
    projectCost: actualProjectCost,
    loanAmount,
    interestRate,
    tenureYears,
    moratoriumMonths,
    availableCapital: margin,
    actualMargin: margin,
    requiredMargin,
    quarterlyEmi,
    monthlyEquivalent,
    quarterlySavings,
    totalSavings,
    estimatedQuarterlyRevenue,
    estimatedQuarterlyOpex,
    estimatedNetProfit,
    isMicroFinance,
  };
}

/**
 * Dynamically updates window.VYAPAR_CONTEXT with latest user-entered or calculated values
 */
export function syncVyaparContext(updates: Partial<VyaparContext>) {
  if (typeof window === 'undefined') return;

  const existing = window.VYAPAR_CONTEXT || {};
  const mergedReport = updates.report ? {
    ...existing.report,
    ...updates.report,
    financials: {
      ...(existing.report?.financials || {}),
      ...(updates.report.financials || {}),
    },
    market: {
      ...(existing.report?.market || {}),
      ...(updates.report.market || {}),
    },
  } : existing.report;

  window.VYAPAR_CONTEXT = {
    ...existing,
    ...updates,
    report: mergedReport,
  };

  // Sync language with Copilot widget if available
  if (updates.language && window.VYAPAR_COPILOT_WIDGET?.setLanguage) {
    try {
      window.VYAPAR_COPILOT_WIDGET.setLanguage(updates.language, false);
    } catch {
      // Ignore sync error if widget is not ready
    }
  }

  // Debug log in development to confirm real-time synchronization
  if (import.meta.env.DEV) {
    const ctx = window.VYAPAR_CONTEXT;
    console.debug('[Vyapar Copilot Sync] Updated window.VYAPAR_CONTEXT:', {
      sector: ctx?.sector,
      location: ctx?.location,
      availableCapital: ctx?.availableCapital,
      loanAmount: ctx?.report?.financials?.loanAmount,
      projectCost: ctx?.report?.financials?.projectCost,
    });
  }
}
