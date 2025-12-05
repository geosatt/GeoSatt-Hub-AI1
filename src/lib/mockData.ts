import { AnalysisResult, AOI, ChartData, TimeSeriesPoint } from '@/types/climate';

export const kenyaCounties = [
  { name: 'Nairobi', constituencies: ['Westlands', 'Dagoretti', 'Langata', 'Kibra', 'Roysambu', 'Kasarani', 'Ruaraka', 'Embakasi'] },
  { name: 'Kiambu', constituencies: ['Gatundu', 'Juja', 'Thika', 'Ruiru', 'Githunguri', 'Kikuyu', 'Limuru', 'Lari'] },
  { name: 'Nakuru', constituencies: ['Nakuru Town', 'Naivasha', 'Gilgil', 'Subukia', 'Rongai', 'Njoro', 'Molo', 'Kuresoi'] },
  { name: 'Machakos', constituencies: ['Machakos Town', 'Mavoko', 'Masinga', 'Yatta', 'Kangundo', 'Matungulu', 'Kathiani', 'Mwala'] },
  { name: 'Kajiado', constituencies: ['Kajiado North', 'Kajiado Central', 'Kajiado East', 'Kajiado West', 'Kajiado South', 'Loitokitok'] },
  { name: 'Meru', constituencies: ['Imenti North', 'Imenti Central', 'Imenti South', 'Tigania West', 'Tigania East', 'Igembe North', 'Igembe Central', 'Igembe South'] },
  { name: 'Kisumu', constituencies: ['Kisumu East', 'Kisumu West', 'Kisumu Central', 'Seme', 'Nyando', 'Muhoroni', 'Nyakach'] },
  { name: 'Uasin Gishu', constituencies: ['Ainabkoi', 'Kapseret', 'Kesses', 'Moiben', 'Soy', 'Turbo'] },
];

export const generateMockChartData = (): ChartData => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentYear = 2024;
  
  const generateTimeSeries = (baseValue: number, variance: number, trend: number = 0): TimeSeriesPoint[] => {
    const data: TimeSeriesPoint[] = [];
    
    // Historical data (past 12 months)
    for (let i = 0; i < 12; i++) {
      data.push({
        date: `${months[i]} ${currentYear}`,
        value: baseValue + (Math.random() - 0.5) * variance + (trend * i / 12),
        predicted: false,
      });
    }
    
    // Predicted data (next 12 months)
    for (let i = 0; i < 12; i++) {
      data.push({
        date: `${months[i]} ${currentYear + 1}`,
        value: baseValue + (Math.random() - 0.5) * variance + trend + (trend * i / 12),
        predicted: true,
      });
    }
    
    return data;
  };

  return {
    rainfall: generateTimeSeries(85, 40, -15),
    temperature: generateTimeSeries(24, 4, 1.5),
    soilMoisture: generateTimeSeries(0.28, 0.1, -0.03),
    ndvi: generateTimeSeries(0.65, 0.15, -0.08),
  };
};

export const generateMockAnalysis = (aoi: AOI): AnalysisResult => {
  const charts = generateMockChartData();
  
  return {
    baseline: {
      rainfall: { baseline: 950, latest: 820, predicted: 780, unit: 'mm', change: -13.7, trend: 'down' },
      temperature: { baseline: 23.5, latest: 25.2, predicted: 26.1, unit: '°C', change: 7.2, trend: 'up' },
      soilMoisture: { baseline: 0.32, latest: 0.24, predicted: 0.19, unit: 'm³/m³', change: -25, trend: 'down' },
      ndvi: { baseline: 0.72, latest: 0.58, predicted: 0.48, unit: '', change: -19.4, trend: 'down' },
    },
    latest: {
      rainfall: { baseline: 950, latest: 820, predicted: 780, unit: 'mm', change: -13.7, trend: 'down' },
      temperature: { baseline: 23.5, latest: 25.2, predicted: 26.1, unit: '°C', change: 7.2, trend: 'up' },
      soilMoisture: { baseline: 0.32, latest: 0.24, predicted: 0.19, unit: 'm³/m³', change: -25, trend: 'down' },
      ndvi: { baseline: 0.72, latest: 0.58, predicted: 0.48, unit: '', change: -19.4, trend: 'down' },
    },
    predicted: {
      rainfall: { baseline: 950, latest: 820, predicted: 780, unit: 'mm', change: -17.9, trend: 'down' },
      temperature: { baseline: 23.5, latest: 25.2, predicted: 26.1, unit: '°C', change: 11.1, trend: 'up' },
      soilMoisture: { baseline: 0.32, latest: 0.24, predicted: 0.19, unit: 'm³/m³', change: -40.6, trend: 'down' },
      ndvi: { baseline: 0.72, latest: 0.58, predicted: 0.48, unit: '', change: -33.3, trend: 'down' },
    },
    annualChanges: {
      rainfall: -17.9,
      temperature: 11.1,
      soilMoisture: -40.6,
      ndvi: -33.3,
    },
    payoutKESPerHa: 8000,
    triggers: {
      drought: true,
      heat: false,
      soil: true,
      ndvi: true,
    },
    recommendations: {
      riskLevel: 'High',
      cropSuggestions: [
        { crop: 'Sorghum', confidence: 'High', why: 'Excellent drought tolerance, deep root system' },
        { crop: 'Cowpea', confidence: 'High', why: 'Nitrogen-fixing, drought resistant' },
        { crop: 'Pigeon Pea', confidence: 'Medium', why: 'Long taproot accesses deep moisture' },
        { crop: 'Millet', confidence: 'Medium', why: 'Short maturity, low water requirement' },
      ],
      plantingWindow: {
        start: '2025-10-15',
        end: '2025-11-30',
      },
      managementAdvice: [
        'Apply mulch to conserve soil moisture',
        'Practice early planting at onset of short rains',
        'Use certified drought-tolerant seed varieties',
        'Implement water harvesting structures',
        'Consider intercropping for risk diversification',
      ],
    },
    charts,
    mapTiles: {
      ndvi: 'https://example.com/ndvi-tile',
      rainfall: 'https://example.com/rainfall-tile',
      temperature: 'https://example.com/temperature-tile',
      trueColor: 'https://example.com/truecolor-tile',
    },
  };
};

export const mockAOIs: AOI[] = [
  {
    id: '1',
    county: 'Machakos',
    constituency: 'Yatta',
    coordinates: [[37.2, -1.2], [37.4, -1.2], [37.4, -1.0], [37.2, -1.0], [37.2, -1.2]],
    area: 245.5,
  },
  {
    id: '2',
    county: 'Kajiado',
    constituency: 'Kajiado East',
    coordinates: [[36.8, -1.5], [37.0, -1.5], [37.0, -1.3], [36.8, -1.3], [36.8, -1.5]],
    area: 312.8,
  },
];
