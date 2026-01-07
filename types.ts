
export enum FreshnessCategory {
  FRESH = 'Fresh',
  SEMI_SPOILED = 'Semi-Spoiled',
  SPOILED = 'Spoiled',
  INVALID = 'Invalid Image'
}

export enum HealthCategory {
  HEALTHY = 'Healthy',
  MODERATE = 'Moderate',
  UNHEALTHY = 'Unhealthy'
}

export interface PredictionResult {
  category: FreshnessCategory;
  confidence: number;
  item: string;
  safetyTip: string;
  analysisDetails: string;
  // New health fields
  healthScore: number;
  healthCategory: HealthCategory;
  healthDetails: string;
  alternatives: string[];
}

export interface AppState {
  image: string | null;
  prediction: PredictionResult | null;
  isLoading: boolean;
  error: string | null;
}
