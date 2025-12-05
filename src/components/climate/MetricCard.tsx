import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, Minus, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  icon: LucideIcon;
  baseline: number;
  latest: number;
  predicted: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  riskLevel?: 'low' | 'moderate' | 'high';
  delay?: number;
}

export const MetricCard = ({
  title,
  icon: Icon,
  baseline,
  latest,
  predicted,
  unit,
  change,
  trend,
  riskLevel = 'moderate',
  delay = 0,
}: MetricCardProps) => {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  
  const riskColors = {
    low: 'border-primary/30 bg-primary/5',
    moderate: 'border-accent/30 bg-accent/5',
    high: 'border-destructive/30 bg-destructive/5',
  };

  const trendColors = {
    up: title === 'Temperature' ? 'text-destructive' : 'text-primary',
    down: title === 'Temperature' ? 'text-primary' : 'text-destructive',
    stable: 'text-muted-foreground',
  };

  const formatValue = (value: number) => {
    if (unit === '°C' || unit === 'mm') {
      return value.toFixed(1);
    }
    if (unit === 'm³/m³' || unit === '') {
      return value.toFixed(2);
    }
    return value.toFixed(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'metric-card card-hover border-2',
        riskColors[riskLevel]
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{unit || 'Index'}</p>
          </div>
        </div>
        <div className={cn('flex items-center gap-1 text-sm font-medium', trendColors[trend])}>
          <TrendIcon className="w-4 h-4" />
          <span>{Math.abs(change).toFixed(1)}%</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground mb-1">Baseline</p>
          <p className="font-bold text-foreground">{formatValue(baseline)}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground mb-1">Latest</p>
          <p className="font-bold text-foreground">{formatValue(latest)}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-xs text-primary mb-1">Predicted</p>
          <p className="font-bold text-primary">{formatValue(predicted)}</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Risk Level</span>
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium capitalize',
            riskLevel === 'low' && 'bg-primary/20 text-primary',
            riskLevel === 'moderate' && 'bg-accent/20 text-accent',
            riskLevel === 'high' && 'bg-destructive/20 text-destructive'
          )}>
            {riskLevel}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
