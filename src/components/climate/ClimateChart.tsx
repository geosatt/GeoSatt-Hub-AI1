import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from 'recharts';
import { TimeSeriesPoint } from '@/types/climate';

interface ClimateChartProps {
  title: string;
  data: TimeSeriesPoint[];
  color?: string;
  unit?: string;
  showArea?: boolean;
}

const CustomTooltip = ({ active, payload, label, unit }: any) => {
  if (active && payload && payload.length) {
    const isPredicted = payload[0]?.payload?.predicted;
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-sm text-primary font-bold">
          {payload[0].value?.toFixed(2)} {unit}
        </p>
        {isPredicted && (
          <p className="text-xs text-accent mt-1">Projected</p>
        )}
      </div>
    );
  }
  return null;
};

export const ClimateChart = ({
  title,
  data,
  color = 'hsl(149, 78%, 42%)',
  unit = '',
  showArea = true,
}: ClimateChartProps) => {
  // Find the index where predictions start
  const predictionStartIndex = data.findIndex(d => d.predicted);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-xl p-6 shadow-md"
    >
      <h3 className="font-semibold text-foreground mb-4">{title}</h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {showArea ? (
            <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickLine={false}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                interval="preserveStartEnd"
              />
              <YAxis 
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickLine={false}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                width={40}
              />
              <Tooltip content={<CustomTooltip unit={unit} />} />
              {predictionStartIndex > 0 && (
                <ReferenceLine 
                  x={data[predictionStartIndex]?.date} 
                  stroke="hsl(var(--accent))" 
                  strokeDasharray="5 5"
                  label={{ 
                    value: 'Projected', 
                    position: 'top',
                    fill: 'hsl(var(--accent))',
                    fontSize: 10
                  }}
                />
              )}
              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                fill={`url(#gradient-${title})`}
                dot={false}
                activeDot={{ r: 4, fill: color }}
              />
            </AreaChart>
          ) : (
            <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickLine={false}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis 
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickLine={false}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <Tooltip content={<CustomTooltip unit={unit} />} />
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 rounded" style={{ backgroundColor: color }} />
          <span>Historical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 rounded border border-dashed" style={{ borderColor: 'hsl(var(--accent))' }} />
          <span>Projected</span>
        </div>
      </div>
    </motion.div>
  );
};
