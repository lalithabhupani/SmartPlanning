
export interface ProjectInputs {
  area: number;
  floors: number;
  timeline: number;
}

export interface RiskMetric {
  label: string;
  value: number; // 0 to 100
  color: string;
}

export interface ProjectResults {
  estimatedCost: number;
  estimatedWorkers: number;
  currency: string;
  riskProfile: RiskMetric[];
}

export interface AIAdvice {
  costSavingTips: string[];
  warnings: string[];
  planningSuggestion: string;
}

export enum AppStep {
  LANDING = 'LANDING',
  FORM = 'FORM',
  RESULTS = 'RESULTS'
}
