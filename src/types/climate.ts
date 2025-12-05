export interface ClimateMetric {
  baseline: number;
  latest: number;
  predicted: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ClimateData {
  rainfall: ClimateMetric;
  temperature: ClimateMetric;
  soilMoisture: ClimateMetric;
  ndvi: ClimateMetric;
}

export interface InsuranceTriggers {
  drought: boolean;
  heat: boolean;
  soil: boolean;
  ndvi: boolean;
}

export interface CropRecommendation {
  crop: string;
  confidence: 'High' | 'Medium' | 'Low';
  why: string;
  icon?: string;
}

export interface PlantingWindow {
  start: string;
  end: string;
}

export interface Recommendations {
  riskLevel: 'Low' | 'Moderate' | 'High';
  cropSuggestions: CropRecommendation[];
  plantingWindow: PlantingWindow;
  managementAdvice: string[];
}

export interface AnalysisResult {
  baseline: ClimateData;
  latest: ClimateData;
  predicted: ClimateData;
  annualChanges: Record<string, number>;
  payoutKESPerHa: number;
  triggers: InsuranceTriggers;
  recommendations: Recommendations;
  charts: ChartData;
  mapTiles: MapTiles;
}

export interface ChartData {
  rainfall: TimeSeriesPoint[];
  temperature: TimeSeriesPoint[];
  soilMoisture: TimeSeriesPoint[];
  ndvi: TimeSeriesPoint[];
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
  predicted?: boolean;
}

export interface MapTiles {
  ndvi: string;
  rainfall: string;
  temperature: string;
  trueColor: string;
}

export interface AOI {
  id: string;
  county: string;
  constituency: string;
  coordinates: [number, number][];
  area: number;
}
