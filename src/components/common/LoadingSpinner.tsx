import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

export const LoadingSpinner = ({ size = 'md', text, className }: LoadingSpinnerProps) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-4', className)}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className={cn(
          'rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center',
          sizes[size]
        )}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Leaf className={cn('text-primary', iconSizes[size])} />
        </motion.div>
      </motion.div>
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-muted-foreground text-sm"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

export const AnalysisLoadingState = () => {
  const steps = [
    { label: 'Connecting to Earth Engine', delay: 0 },
    { label: 'Fetching satellite imagery', delay: 1 },
    { label: 'Computing climate metrics', delay: 2 },
    { label: 'Generating projections', delay: 3 },
    { label: 'Analyzing crop suitability', delay: 4 },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <LoadingSpinner size="lg" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 text-center"
      >
        <h3 className="text-xl font-semibold text-foreground mb-2">Running Climate Analysis</h3>
        <p className="text-muted-foreground mb-8">This may take a moment...</p>
        
        <div className="space-y-3 max-w-sm mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.delay * 0.5 }}
              className="flex items-center gap-3"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: step.delay * 0.5 + 0.2 }}
                className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: step.delay * 0.2 }}
                  className="w-2 h-2 rounded-full bg-primary"
                />
              </motion.div>
              <span className="text-sm text-muted-foreground">{step.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
