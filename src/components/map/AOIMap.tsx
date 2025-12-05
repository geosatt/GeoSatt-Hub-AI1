import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ZoomIn, ZoomOut, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AOIMapProps {
  center?: [number, number];
  zoom?: number;
  polygon?: [number, number][];
  onMapClick?: (coords: [number, number]) => void;
  className?: string;
  showControls?: boolean;
  mapStyle?: 'satellite' | 'streets' | 'terrain';
}

export const AOIMap = ({
  center = [36.8, -1.3],
  zoom = 8,
  polygon,
  onMapClick,
  className,
  showControls = true,
  mapStyle = 'satellite',
}: AOIMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeLayer, setActiveLayer] = useState<string>('satellite');

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const layers = [
    { id: 'satellite', label: 'Satellite', color: 'bg-forest' },
    { id: 'ndvi', label: 'NDVI', color: 'bg-primary' },
    { id: 'rainfall', label: 'Rainfall', color: 'bg-sky' },
    { id: 'temperature', label: 'Temperature', color: 'bg-destructive' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn('relative rounded-xl overflow-hidden bg-muted', className)}
    >
      {/* Map Placeholder with styled background */}
      <div
        ref={mapContainer}
        className="w-full h-full min-h-[400px] relative"
        style={{
          background: `
            linear-gradient(135deg, hsl(var(--forest)) 0%, hsl(var(--primary)) 50%, hsl(var(--forest)) 100%)
          `,
        }}
      >
        {/* Grid overlay for map effect */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Polygon visualization */}
        {polygon && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-48 h-48 border-4 border-accent border-dashed rounded-lg bg-accent/20 flex items-center justify-center"
            >
              <span className="text-primary-foreground font-semibold text-sm bg-secondary/80 px-3 py-1 rounded-full">
                Selected AOI
              </span>
            </motion.div>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="absolute inset-0 bg-muted flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4 mx-auto" />
              <p className="text-muted-foreground">Loading map...</p>
            </div>
          </div>
        )}

        {/* Map info overlay */}
        {!isLoading && (
          <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 text-sm">
            <p className="text-foreground font-medium">Kenya</p>
            <p className="text-muted-foreground text-xs">
              {center[1].toFixed(4)}°S, {center[0].toFixed(4)}°E
            </p>
          </div>
        )}
      </div>

      {/* Map Controls */}
      {showControls && !isLoading && (
        <>
          {/* Zoom Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button variant="glass" size="icon" className="shadow-md">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="glass" size="icon" className="shadow-md">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="glass" size="icon" className="shadow-md">
              <Navigation className="w-4 h-4" />
            </Button>
          </div>

          {/* Layer Toggle */}
          <div className="absolute top-4 left-4">
            <div className="bg-card/90 backdrop-blur-sm rounded-xl p-2 shadow-md">
              <div className="flex items-center gap-2 mb-2 px-2">
                <Layers className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">Layers</span>
              </div>
              <div className="flex flex-col gap-1">
                {layers.map((layer) => (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayer(layer.id)}
                    className={cn(
                      'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                      activeLayer === layer.id
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted'
                    )}
                  >
                    <div className={cn('w-3 h-3 rounded-full', layer.color)} />
                    {layer.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};
