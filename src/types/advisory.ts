export interface LocationData {
  address?: string;
  village?: string;
  block?: string;
  district?: string;
  state?: string;
  lat?: number | string;
  lng?: number | string;
  eLoc?: string;
}

export interface MapMarker {
  id: string;
  title: string;
  lat: number;
  lng: number;
  type?: 'business' | 'competitor' | 'poi' | 'user';
  description?: string;
  address?: string;
}

export interface MapComponentProps {
  location?: LocationData | null;
  radiusKm?: number;
  markers?: MapMarker[];
  interactive?: boolean;
  enablePlacePicker?: boolean;
  onLocationSelect?: (loc: LocationData) => void;
  height?: string | number;
  className?: string;
}

export interface UserInputs {
  language: string;
  location: LocationData;
  capital: string;
  category: string;
}

export interface OpportunityItem {
  title: string;
  description: string;
  demand: 'Low' | 'Medium' | 'High';
}

export interface RiskItem {
  name: string;
  severity: 'Low' | 'Medium' | 'High';
  why: string;
  mitigation: string;
}

export interface ProductPricingItem {
  name: string;
  range: string;
  start: number;
  demand: 'Low' | 'Medium' | 'High';
}

export interface AnalysisReportData {
  business: string;
  heading: string;
  scale: string;
  overview: string;
  population: string;
  households: string;
  purchasingPower: string;
  livelihood: string;
  marketAccess: string;
  supplyDistance: string;
  customers: string[];
  channels: string[];
  insight: string;
  opportunities: OpportunityItem[];
  recommendedOpportunity: OpportunityItem;
  strengths: string[];
  weaknesses: string[];
  swotOpportunities: string[];
  threats: string[];
  risks: RiskItem[];
  products: ProductPricingItem[];
  pricingStrategy: string;
  localNote: string;
  recommendation: string;
  financialInsights?: {
    leverageNote?: string;
    moratoriumNote?: string;
    dscrNote?: string;
    summaryAdvice?: string;
  };
  financialPlan?: FinancialSummaryData;
}

export interface CompetitorData {
  within5: number;
  within10: number;
  block: number;
  level: 'Low' | 'Medium' | 'High';
  types?: string[];
}

export interface CompetitorDensityChartProps {
  data?: CompetitorData;
  loading?: boolean;
}

export interface PriceItemData {
  name: string;
  start: number;
  rangeMin: number;
  rangeMax: number;
  demand: 'Low' | 'Medium' | 'High';
  unit?: string;
}

export interface PriceComparisonChartProps {
  products?: PriceItemData[];
  loading?: boolean;
  title?: string;
}

export interface DemographicDemandData {
  population: number;
  targetHouseholds: number;
  purchasingPower: string;
}

export interface DemographicDemandChartProps {
  data?: DemographicDemandData;
  loading?: boolean;
}

export interface FinancialSummaryData {
  marginCapital: number;
  theoreticalMaxLoan: number;
  theoreticalMaxProjectCost: number;
  recommendedProjectCost: number;
  recommendedLoanAmount: number;
  recommendedMarginAmount: number;
  interestRate: number;
  tenureYears: number;
  moratoriumMonths: number;
  estimatedQuarterlyEMI: number;
  quarterlyRevenue: number;
  quarterlyOpex: number;
}

export interface FinancialBreakdownChartProps {
  marginAmount: number;
  loanAmount: number;
  projectCost: number;
  loading?: boolean;
}

export interface RepaymentCashflowChartProps {
  quarterlyRevenue: number;
  quarterlyOpex: number;
  quarterlyEMI: number;
  loading?: boolean;
}
