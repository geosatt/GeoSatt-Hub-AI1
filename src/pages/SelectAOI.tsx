import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, ChevronRight, Check, Info, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AOIMap } from '@/components/map/AOIMap';
import { kenyaCounties } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const SelectAOI = () => {
  const navigate = useNavigate();
  const [selectedCounty, setSelectedCounty] = useState<string>('');
  const [selectedConstituency, setSelectedConstituency] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCounties = kenyaCounties.filter(county =>
    county.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentCounty = kenyaCounties.find(c => c.name === selectedCounty);

  const handleProceed = () => {
    if (selectedCounty && selectedConstituency) {
      // Store selection and navigate
      localStorage.setItem('selectedAOI', JSON.stringify({
        county: selectedCounty,
        constituency: selectedConstituency,
      }));
      navigate('/analysis');
    }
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
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-primary text-sm mb-4">
              <MapPin className="w-4 h-4" />
              <span>Step 1 of 3</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Select Your Area of Interest
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Choose your county and constituency to define the region for climate analysis.
              Our AI will analyze satellite data specific to your selected area.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Selection Panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search county..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-base"
                />
              </div>

              {/* County Selection */}
              <div className="bg-card rounded-xl border border-border p-6 shadow-md">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center">1</span>
                  Select County
                </h3>
                <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-2">
                  {filteredCounties.map((county) => (
                    <button
                      key={county.name}
                      onClick={() => {
                        setSelectedCounty(county.name);
                        setSelectedConstituency('');
                      }}
                      className={cn(
                        'flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 text-sm',
                        selectedCounty === county.name
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted/50 hover:bg-muted text-foreground'
                      )}
                    >
                      <span>{county.name}</span>
                      {selectedCounty === county.name && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Constituency Selection */}
              <motion.div
                initial={false}
                animate={{ opacity: selectedCounty ? 1 : 0.5 }}
                className={cn(
                  'bg-card rounded-xl border border-border p-6 shadow-md transition-all',
                  !selectedCounty && 'pointer-events-none'
                )}
              >
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center">2</span>
                  Select Constituency
                </h3>
                {currentCounty ? (
                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-2">
                    {currentCounty.constituencies.map((constituency) => (
                      <button
                        key={constituency}
                        onClick={() => setSelectedConstituency(constituency)}
                        className={cn(
                          'flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 text-sm',
                          selectedConstituency === constituency
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted/50 hover:bg-muted text-foreground'
                        )}
                      >
                        <span>{constituency}</span>
                        {selectedConstituency === constituency && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">Select a county first</p>
                )}
              </motion.div>

              {/* Selected AOI Summary */}
              {selectedCounty && selectedConstituency && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-primary/5 border-2 border-primary/20 rounded-xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Selected Area</h4>
                      <p className="text-lg text-primary font-bold">
                        {selectedConstituency}, {selectedCounty}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Estimated area: ~245 km²
                      </p>
                    </div>
                  </div>
                  
                  <Button
                    onClick={handleProceed}
                    variant="hero"
                    size="lg"
                    className="w-full mt-4"
                  >
                    Proceed to Analysis
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              )}

              {/* Info Card */}
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl text-sm">
                <Info className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">
                  Your selected area will be analyzed using CHIRPS rainfall data, 
                  ERA5 temperature records, SMAP soil moisture, and Sentinel-2 vegetation indices.
                </p>
              </div>
            </motion.div>

            {/* Map Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AOIMap
                className="h-[600px] sticky top-24"
                polygon={selectedConstituency ? [[36.8, -1.3]] : undefined}
                showControls={true}
              />
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SelectAOI;
