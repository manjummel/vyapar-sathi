/// <reference types="vite/client" />

export interface VyaparFinancials {
  projectCost?: number;
  loanAmount?: number;
  interestRate?: number;
  tenureYears?: number;
  moratoriumMonths?: number;
  availableCapital?: number;
  actualMargin?: number;
  requiredMargin?: number;
  quarterlyEmi?: number;
  monthlyEquivalent?: number;
  quarterlySavings?: number;
  totalSavings?: number;
  estimatedQuarterlyRevenue?: number;
  estimatedQuarterlyOpex?: number;
  estimatedNetProfit?: number;
  isMicroFinance?: boolean;
}

export interface VyaparReportContext {
  sector?: string;
  sectorId?: string;
  business?: string;
  location?: string;
  heading?: string;
  scale?: string;
  overview?: string;
  recommendation?: string;
  financials?: VyaparFinancials;
  market?: {
    population?: string;
    households?: string;
    purchasingPower?: string;
    livelihood?: string;
    customers?: string[];
    channels?: string[];
  };
  risks?: Array<{ name: string; severity: string; why?: string; mitigation?: string }>;
  opportunities?: Array<{ title: string; demand?: string; description?: string }>;
  products?: Array<{ name: string; range?: string; start?: number; demand?: string }>;
}

export interface VyaparContext {
  language?: string;
  sector?: string;
  sectorId?: string;
  location?: string;
  availableCapital?: string | number;
  avgCost?: string | number;
  report?: VyaparReportContext;
  scenarioData?: unknown;
}

declare global {
  interface Window {
    VYAPAR_CONTEXT?: VyaparContext;
    VYAPAR_API_URL?: string;
    VYAPAR_COPILOT_WIDGET?: {
      setLanguage: (lang: string, userExplicit?: boolean) => void;
      ask: (question: string) => void;
      toggleOpen: (state?: boolean) => void;
      getContextData: () => unknown;
    };
  }
}
