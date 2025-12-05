import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  CloudRain, 
  Thermometer, 
  Droplets, 
  Leaf, 
  Calendar,
  Play,
  MapPin,
  FileText,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MetricCard } from '@/components/climate/MetricCard';
import { ClimateChart } from '@/components/climate/ClimateChart';
import { InsuranceCard } from '@/components/climate/InsuranceCard';
import { RecommendationCard } from '@/components/climate/RecommendationCard';
import { AOIMap } from '@/components/map/AOIMap';
import { AnalysisLoadingState } from '@/components/common/LoadingSpinner';
import { generateMockAnalysis, mockAOIs } from '@/lib/mockData';
import { AnalysisResult } from '@/types/climate';

const Analysis = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-12-31');

  // Get selected AOI from localStorage
  const storedAOI = localStorage.getItem('selectedAOI');
  const selectedAOI = storedAOI ? JSON.parse(storedAOI) : { county: 'Machakos', constituency: 'Yatta' };

  const handleRunAnalysis = async () => {
    setIsLoading(true);
    setAnalysisComplete(false);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    const data = generateMockAnalysis(mockAOIs[0]);
    setAnalysisData(data);
    setIsLoading(false);
    setAnalysisComplete(true);
  };

  const getRiskLevel = (change: number, metric: string): 'low' | 'moderate' | 'high' => {
    if (metric === 'temperature') {
      if (change > 10) return 'high';
      if (change > 5) return 'moderate';
      return 'low';
    }
    const absChange = Math.abs(change);
    if (absChange > 25) return 'high';
    if (absChange > 15) return 'moderate';
    return 'low';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-primary text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedAOI.constituency}, {selectedAOI.county}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  Climate Analysis
                </h1>
                <p className="text-muted-foreground mt-2">
                  Comprehensive climate projections and crop recommendations
                </p>
              </div>
              
              {analysisComplete && (
                <Button
                  onClick={() => navigate('/summary')}
                  variant="hero"
                  size="lg"
                >
                  View Full Report
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              )}
            </div>
          </motion.div>

          {/* Analysis Controls */}
          {!analysisComplete && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-xl border border-border p-6 shadow-md mb-8"
            >
              <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Analysis Parameters
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full h-11 px-4 rounded-lg border border-input bg-background text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full h-11 px-4 rounded-lg border border-input bg-background text-foreground"
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={handleRunAnalysis}
                    variant="hero"
                    size="lg"
                    className="w-full"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Run Climate Analysis
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Loading State */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-card rounded-xl border border-border shadow-md"
              >
                <AnalysisLoadingState />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Analysis Results */}
          <AnimatePresence>
            {analysisComplete && analysisData && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                {/* Metric Cards */}
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-primary" />
                    Climate Metrics
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MetricCard
                      title="Rainfall"
                      icon={CloudRain}
                      baseline={analysisData.predicted.rainfall.baseline}
                      latest={analysisData.predicted.rainfall.latest}
                      predicted={analysisData.predicted.rainfall.predicted}
                      unit={analysisData.predicted.rainfall.unit}
                      change={analysisData.predicted.rainfall.change}
                      trend={analysisData.predicted.rainfall.trend}
                      riskLevel={getRiskLevel(analysisData.predicted.rainfall.change, 'rainfall')}
                      delay={0}
                    />
                    <MetricCard
                      title="Temperature"
                      icon={Thermometer}
                      baseline={analysisData.predicted.temperature.baseline}
                      latest={analysisData.predicted.temperature.latest}
                      predicted={analysisData.predicted.temperature.predicted}
                      unit={analysisData.predicted.temperature.unit}
                      change={analysisData.predicted.temperature.change}
                      trend={analysisData.predicted.temperature.trend}
                      riskLevel={getRiskLevel(analysisData.predicted.temperature.change, 'temperature')}
                      delay={0.1}
                    />
                    <MetricCard
                      title="Soil Moisture"
                      icon={Droplets}
                      baseline={analysisData.predicted.soilMoisture.baseline}
                      latest={analysisData.predicted.soilMoisture.latest}
                      predicted={analysisData.predicted.soilMoisture.predicted}
                      unit={analysisData.predicted.soilMoisture.unit}
                      change={analysisData.predicted.soilMoisture.change}
                      trend={analysisData.predicted.soilMoisture.trend}
                      riskLevel={getRiskLevel(analysisData.predicted.soilMoisture.change, 'soil')}
                      delay={0.2}
                    />
                    <MetricCard
                      title="NDVI"
                      icon={Leaf}
                      baseline={analysisData.predicted.ndvi.baseline}
                      latest={analysisData.predicted.ndvi.latest}
                      predicted={analysisData.predicted.ndvi.predicted}
                      unit="index"
                      change={analysisData.predicted.ndvi.change}
                      trend={analysisData.predicted.ndvi.trend}
                      riskLevel={getRiskLevel(analysisData.predicted.ndvi.change, 'ndvi')}
                      delay={0.3}
                    />
                  </div>
                </section>

                {/* Charts */}
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-6">
                    Climate Trends & Projections
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ClimateChart
                      title="Rainfall Trend"
                      data={analysisData.charts.rainfall}
                      color="hsl(200, 80%, 55%)"
                      unit="mm"
                    />
                    <ClimateChart
                      title="Temperature Trend"
                      data={analysisData.charts.temperature}
                      color="hsl(0, 84%, 60%)"
                      unit="°C"
                    />
                    <ClimateChart
                      title="Soil Moisture"
                      data={analysisData.charts.soilMoisture}
                      color="hsl(30, 30%, 45%)"
                      unit="m³/m³"
                    />
                    <ClimateChart
                      title="NDVI (Vegetation Health)"
                      data={analysisData.charts.ndvi}
                      color="hsl(149, 78%, 42%)"
                      unit=""
                    />
                  </div>
                </section>

                {/* Map */}
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-6">
                    Satellite Imagery
                  </h2>
                  <AOIMap
                    className="h-[400px]"
                    polygon={[[36.8, -1.3]]}
                    showControls={true}
                  />
                </section>

                {/* Insurance & Recommendations */}
                <section>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <InsuranceCard
                      triggers={analysisData.triggers}
                      totalPayout={analysisData.payoutKESPerHa}
                    />
                    <RecommendationCard
                      recommendations={analysisData.recommendations}
                    />
                  </div>
                </section>

                {/* View Report CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 text-center"
                >
                  <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Ready to Download Your Report?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Get a comprehensive PDF report with all analysis details, 
                    recommendations, and insurance breakdown.
                  </p>
                  <Button
                    onClick={() => navigate('/summary')}
                    variant="hero"
                    size="lg"
                  >
                    View Full Report
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Analysis;
