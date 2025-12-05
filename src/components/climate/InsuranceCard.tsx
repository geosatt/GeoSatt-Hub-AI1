import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Droplets, Thermometer, Leaf, CloudRain } from 'lucide-react';
import { InsuranceTriggers } from '@/types/climate';
import { cn } from '@/lib/utils';

interface InsuranceCardProps {
  triggers: InsuranceTriggers;
  totalPayout: number;
}

const triggerDetails = [
  { key: 'drought', label: 'Drought', icon: CloudRain, payout: 3000, description: 'Rainfall drop >25%' },
  { key: 'heat', label: 'Heat Stress', icon: Thermometer, payout: 2000, description: 'Temperature increase >3°C' },
  { key: 'soil', label: 'Low Soil Moisture', icon: Droplets, payout: 2000, description: 'Soil moisture <0.18' },
  { key: 'ndvi', label: 'Crop Health Drop', icon: Leaf, payout: 3000, description: 'NDVI drop >30%' },
];

export const InsuranceCard = ({ triggers, totalPayout }: InsuranceCardProps) => {
  const activeTriggers = triggerDetails.filter(t => triggers[t.key as keyof InsuranceTriggers]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-lg"
    >
      {/* Header */}
      <div className="gradient-hero p-6 text-primary-foreground">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-xl">Insurance Payout</h3>
            <p className="text-sm opacity-80">Based on triggered conditions</p>
          </div>
        </div>
        
        <div className="text-center py-4">
          <p className="text-sm opacity-80 mb-1">Estimated Payout (per hectare)</p>
          <motion.p
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl font-bold"
          >
            KES {totalPayout.toLocaleString()}
          </motion.p>
        </div>
      </div>

      {/* Triggers */}
      <div className="p-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-accent" />
          Triggered Conditions
        </h4>
        
        <div className="space-y-3">
          {triggerDetails.map((trigger, index) => {
            const Icon = trigger.icon;
            const isActive = triggers[trigger.key as keyof InsuranceTriggers];
            
            return (
              <motion.div
                key={trigger.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className={cn(
                  'flex items-center justify-between p-3 rounded-lg border transition-all duration-200',
                  isActive 
                    ? 'bg-destructive/5 border-destructive/30' 
                    : 'bg-muted/50 border-transparent opacity-50'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    isActive ? 'bg-destructive/10' : 'bg-muted'
                  )}>
                    <Icon className={cn('w-5 h-5', isActive ? 'text-destructive' : 'text-muted-foreground')} />
                  </div>
                  <div>
                    <p className={cn('font-medium', isActive ? 'text-foreground' : 'text-muted-foreground')}>
                      {trigger.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{trigger.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  {isActive ? (
                    <span className="font-bold text-destructive">
                      +KES {trigger.payout.toLocaleString()}
                    </span>
                  ) : (
                    <span className="text-muted-foreground text-sm">Not triggered</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {activeTriggers.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No insurance triggers activated</p>
            <p className="text-sm">Your crops are within safe parameters</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
