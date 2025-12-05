import { motion } from 'framer-motion';
import { Sprout, Calendar, Lightbulb, CheckCircle2, Wheat } from 'lucide-react';
import { Recommendations, CropRecommendation } from '@/types/climate';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  recommendations: Recommendations;
}

const CropBadge = ({ crop, index }: { crop: CropRecommendation; index: number }) => {
  const confidenceColors = {
    High: 'bg-primary/10 border-primary/30 text-primary',
    Medium: 'bg-accent/10 border-accent/30 text-accent',
    Low: 'bg-muted border-border text-muted-foreground',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.1 * index }}
      className={cn(
        'p-4 rounded-xl border-2',
        confidenceColors[crop.confidence]
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-current/10 flex items-center justify-center flex-shrink-0">
          <Wheat className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold">{crop.crop}</h4>
          <p className="text-xs opacity-80">{crop.why}</p>
          <span className={cn(
            'inline-block mt-2 text-xs px-2 py-0.5 rounded-full',
            crop.confidence === 'High' && 'bg-primary/20',
            crop.confidence === 'Medium' && 'bg-accent/20',
            crop.confidence === 'Low' && 'bg-muted'
          )}>
            {crop.confidence} Confidence
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const RecommendationCard = ({ recommendations }: RecommendationCardProps) => {
  const riskColors = {
    Low: 'bg-primary text-primary-foreground',
    Moderate: 'bg-accent text-accent-foreground',
    High: 'bg-destructive text-destructive-foreground',
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-lg"
    >
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Sprout className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-xl text-foreground">Crop Recommendations</h3>
              <p className="text-sm text-muted-foreground">AI-powered suggestions based on climate projections</p>
            </div>
          </div>
          <span className={cn('px-4 py-2 rounded-full font-semibold', riskColors[recommendations.riskLevel])}>
            {recommendations.riskLevel} Risk
          </span>
        </div>
      </div>

      {/* Suggested Crops */}
      <div className="p-6 border-b border-border">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Wheat className="w-4 h-4 text-primary" />
          Suggested Crops
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recommendations.cropSuggestions.map((crop, index) => (
            <CropBadge key={crop.crop} crop={crop} index={index} />
          ))}
        </div>
      </div>

      {/* Planting Window */}
      <div className="p-6 border-b border-border bg-muted/30">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          Optimal Planting Window
        </h4>
        <div className="flex items-center gap-4">
          <div className="flex-1 p-4 bg-card rounded-xl border border-border text-center">
            <p className="text-xs text-muted-foreground mb-1">Start</p>
            <p className="font-bold text-primary">{formatDate(recommendations.plantingWindow.start)}</p>
          </div>
          <div className="w-8 h-0.5 bg-border rounded" />
          <div className="flex-1 p-4 bg-card rounded-xl border border-border text-center">
            <p className="text-xs text-muted-foreground mb-1">End</p>
            <p className="font-bold text-primary">{formatDate(recommendations.plantingWindow.end)}</p>
          </div>
        </div>
      </div>

      {/* Management Advice */}
      <div className="p-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-accent" />
          Management Advice
        </h4>
        <ul className="space-y-3">
          {recommendations.managementAdvice.map((advice, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              className="flex items-start gap-3 text-foreground"
            >
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>{advice}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};
