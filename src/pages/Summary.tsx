import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  MapPin, 
  Calendar, 
  CloudRain, 
  Thermometer,
  Droplets,
  Leaf,
  Shield,
  Sprout,
  Printer,
  Share2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { generateMockAnalysis, mockAOIs } from '@/lib/mockData';
import { AnalysisResult } from '@/types/climate';
import { cn } from '@/lib/utils';

const Summary = () => {
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  
  const storedAOI = localStorage.getItem('selectedAOI');
  const selectedAOI = storedAOI ? JSON.parse(storedAOI) : { county: 'Machakos', constituency: 'Yatta' };

  useEffect(() => {
    const data = generateMockAnalysis(mockAOIs[0]);
    setAnalysisData(data);
  }, []);

  if (!analysisData) return null;

  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const metrics = [
    { label: 'Rainfall', icon: CloudRain, data: analysisData.predicted.rainfall, color: 'text-sky' },
    { label: 'Temperature', icon: Thermometer, data: analysisData.predicted.temperature, color: 'text-destructive' },
    { label: 'Soil Moisture', icon: Droplets, data: analysisData.predicted.soilMoisture, color: 'text-earth' },
    { label: 'NDVI', icon: Leaf, data: analysisData.predicted.ndvi, color: 'text-primary' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Report Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl border border-border shadow-lg overflow-hidden mb-8"
          >
            {/* Header Banner */}
            <div className="gradient-hero p-8 text-primary-foreground">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold">Climate Analysis Report</h1>
                    <p className="opacity-80">GeoSatt Hub AI • {reportDate}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="glass" size="sm" className="bg-primary-foreground/10 border-primary-foreground/20 hover:bg-primary-foreground/20 text-primary-foreground">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="glass" size="sm" className="bg-primary-foreground/10 border-primary-foreground/20 hover:bg-primary-foreground/20 text-primary-foreground">
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                </div>
              </div>
            </div>

            {/* AOI Info */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-foreground">Area of Interest</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">County</p>
                  <p className="font-medium text-foreground">{selectedAOI.county}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Constituency</p>
                  <p className="font-medium text-foreground">{selectedAOI.constituency}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Area</p>
                  <p className="font-medium text-foreground">~245 km²</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Analysis Period</p>
                  <p className="font-medium text-foreground">Jan 2024 - Dec 2025</p>
                </div>
              </div>
            </div>

            {/* Climate Summary */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-foreground">Climate Projections Summary</h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Metric</th>
                      <th className="text-center py-3 px-4 font-medium text-muted-foreground">Baseline</th>
                      <th className="text-center py-3 px-4 font-medium text-muted-foreground">Latest</th>
                      <th className="text-center py-3 px-4 font-medium text-muted-foreground">Projected</th>
                      <th className="text-center py-3 px-4 font-medium text-muted-foreground">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metrics.map((metric) => (
                      <tr key={metric.label} className="border-b border-border/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <metric.icon className={cn('w-4 h-4', metric.color)} />
                            <span className="font-medium text-foreground">{metric.label}</span>
                          </div>
                        </td>
                        <td className="text-center py-3 px-4 text-foreground">
                          {metric.data.baseline.toFixed(2)} {metric.data.unit}
                        </td>
                        <td className="text-center py-3 px-4 text-foreground">
                          {metric.data.latest.toFixed(2)} {metric.data.unit}
                        </td>
                        <td className="text-center py-3 px-4 font-semibold text-primary">
                          {metric.data.predicted.toFixed(2)} {metric.data.unit}
                        </td>
                        <td className="text-center py-3 px-4">
                          <span className={cn(
                            'px-2 py-1 rounded-full text-xs font-medium',
                            metric.data.change > 0 
                              ? (metric.label === 'Temperature' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary')
                              : (metric.label === 'Temperature' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive')
                          )}>
                            {metric.data.change > 0 ? '+' : ''}{metric.data.change.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Insurance Payout */}
            <div className="p-6 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-foreground">Insurance Payout Breakdown</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className={cn('p-4 rounded-xl text-center', analysisData.triggers.drought ? 'bg-destructive/10' : 'bg-muted/50')}>
                  <p className="text-xs text-muted-foreground mb-1">Drought</p>
                  <p className={cn('font-bold', analysisData.triggers.drought ? 'text-destructive' : 'text-muted-foreground')}>
                    {analysisData.triggers.drought ? 'KES 3,000' : '-'}
                  </p>
                </div>
                <div className={cn('p-4 rounded-xl text-center', analysisData.triggers.heat ? 'bg-destructive/10' : 'bg-muted/50')}>
                  <p className="text-xs text-muted-foreground mb-1">Heat Stress</p>
                  <p className={cn('font-bold', analysisData.triggers.heat ? 'text-destructive' : 'text-muted-foreground')}>
                    {analysisData.triggers.heat ? 'KES 2,000' : '-'}
                  </p>
                </div>
                <div className={cn('p-4 rounded-xl text-center', analysisData.triggers.soil ? 'bg-destructive/10' : 'bg-muted/50')}>
                  <p className="text-xs text-muted-foreground mb-1">Low Soil Moisture</p>
                  <p className={cn('font-bold', analysisData.triggers.soil ? 'text-destructive' : 'text-muted-foreground')}>
                    {analysisData.triggers.soil ? 'KES 2,000' : '-'}
                  </p>
                </div>
                <div className={cn('p-4 rounded-xl text-center', analysisData.triggers.ndvi ? 'bg-destructive/10' : 'bg-muted/50')}>
                  <p className="text-xs text-muted-foreground mb-1">Crop Health Drop</p>
                  <p className={cn('font-bold', analysisData.triggers.ndvi ? 'text-destructive' : 'text-muted-foreground')}>
                    {analysisData.triggers.ndvi ? 'KES 3,000' : '-'}
                  </p>
                </div>
              </div>

              <div className="bg-card rounded-xl p-6 text-center border border-border">
                <p className="text-sm text-muted-foreground mb-2">Total Estimated Payout (per hectare)</p>
                <p className="text-4xl font-bold text-primary">
                  KES {analysisData.payoutKESPerHa.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Crop Recommendations */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Sprout className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-foreground">Crop Recommendations</h2>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">Risk Level</p>
                <span className={cn(
                  'px-4 py-2 rounded-full font-semibold text-sm',
                  analysisData.recommendations.riskLevel === 'High' && 'bg-destructive text-destructive-foreground',
                  analysisData.recommendations.riskLevel === 'Moderate' && 'bg-accent text-accent-foreground',
                  analysisData.recommendations.riskLevel === 'Low' && 'bg-primary text-primary-foreground'
                )}>
                  {analysisData.recommendations.riskLevel} Risk
                </span>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-3">Recommended Crops</p>
                <div className="flex flex-wrap gap-2">
                  {analysisData.recommendations.cropSuggestions.map((crop) => (
                    <div
                      key={crop.crop}
                      className={cn(
                        'px-4 py-2 rounded-lg border',
                        crop.confidence === 'High' && 'bg-primary/10 border-primary/30 text-primary',
                        crop.confidence === 'Medium' && 'bg-accent/10 border-accent/30 text-accent',
                        crop.confidence === 'Low' && 'bg-muted border-border text-muted-foreground'
                      )}
                    >
                      <span className="font-medium">{crop.crop}</span>
                      <span className="text-xs ml-2 opacity-70">({crop.confidence})</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-3">Optimal Planting Window</p>
                <div className="flex items-center gap-4 bg-muted/50 rounded-xl p-4">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">
                    {new Date(analysisData.recommendations.plantingWindow.start).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    {' '}-{' '}
                    {new Date(analysisData.recommendations.plantingWindow.end).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Management Advice</p>
                <ul className="space-y-2">
                  {analysisData.recommendations.managementAdvice.map((advice, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs text-primary font-medium">
                        {index + 1}
                      </span>
                      {advice}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Download Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="hero" size="lg">
              <Download className="w-5 h-5 mr-2" />
              Download PDF Report
            </Button>
            <Button variant="outline" size="lg">
              <Download className="w-5 h-5 mr-2" />
              Export as CSV
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Summary;
