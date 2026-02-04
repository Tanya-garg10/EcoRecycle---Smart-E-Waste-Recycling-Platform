import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { BinCard } from "@/components/bins/BinCard";
import { BinMap } from "@/components/bins/BinMap";
import { WasteTypeSelector } from "@/components/home/WasteTypeSelector";
import { bins, wasteTypes, Bin } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Map, List, Filter, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FindBin() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedBin, setSelectedBin] = useState<Bin | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  const filteredBins = selectedType
    ? bins.filter(bin => bin.acceptedTypes.includes(selectedType))
    : bins;

  const sortedBins = [...filteredBins].sort((a, b) => a.distance - b.distance);

  const handleNavigate = (bin: Bin) => {
    // Try to open in native maps app first, fallback to web
    const address = encodeURIComponent(bin.address);
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${address}`;

    // For mobile devices, try to open native app
    if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      const nativeUrl = `geo:0,0?q=${address}`;
      window.location.href = nativeUrl;

      // Fallback to web maps after a short delay
      setTimeout(() => {
        window.open(mapsUrl, '_blank');
      }, 1000);
    } else {
      // Desktop - open in new tab
      window.open(mapsUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        {/* Step 1: Select waste type */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Find a Bin</h1>
          <p className="text-muted-foreground text-lg">Select your e-waste type to find compatible bins near you</p>
        </motion.div>

        {/* Waste Type Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium">Filter by type:</span>
            {selectedType && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedType(null)}>
                Clear filter
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {wasteTypes.map(type => (
              <Button
                key={type.id}
                variant={selectedType === type.id ? "eco" : "outline"}
                size="sm"
                onClick={() => setSelectedType(selectedType === type.id ? null : type.id)}
                className="gap-2"
              >
                <span>{type.icon}</span>
                {type.name}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mb-6"
        >
          <p className="text-muted-foreground">
            Found <span className="font-semibold text-foreground">{sortedBins.length}</span> bins
            {selectedType && ` for ${wasteTypes.find(t => t.id === selectedType)?.name}`}
          </p>
          <div className="flex rounded-lg border border-border p-1 bg-muted/50">
            <Button
              variant={viewMode === 'map' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('map')}
              className={viewMode === 'map' ? 'eco-gradient' : ''}
            >
              <Map className="h-4 w-4" />
              Map
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? 'eco-gradient' : ''}
            >
              <List className="h-4 w-4" />
              List
            </Button>
          </div>
        </motion.div>

        {/* Map or List View */}
        <AnimatePresence mode="wait">
          {viewMode === 'map' ? (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2">
                <BinMap
                  bins={sortedBins}
                  selectedBin={selectedBin}
                  onSelectBin={setSelectedBin}
                />
              </div>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {sortedBins.map(bin => (
                  <BinCard
                    key={bin.id}
                    bin={bin}
                    isSelected={selectedBin?.id === bin.id}
                    onNavigate={handleNavigate}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {sortedBins.map(bin => (
                <BinCard
                  key={bin.id}
                  bin={bin}
                  onNavigate={handleNavigate}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {sortedBins.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Map className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No bins found</h3>
            <p className="text-muted-foreground mb-4">
              No bins accept {wasteTypes.find(t => t.id === selectedType)?.name} in your area.
            </p>
            <Button variant="outline" onClick={() => setSelectedType(null)}>
              Clear filter
            </Button>
          </motion.div>
        )}
      </main>
    </div>
  );
}
