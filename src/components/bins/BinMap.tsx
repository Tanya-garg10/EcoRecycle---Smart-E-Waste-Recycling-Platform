import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Bin } from "@/lib/data";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface BinMapProps {
  bins: Bin[];
  selectedBin: Bin | null;
  onSelectBin: (bin: Bin) => void;
}

export const BinMap = forwardRef<HTMLDivElement, BinMapProps>(function BinMap(
  { bins, selectedBin, onSelectBin },
  ref
) {
  // Simulated map - in production would use Mapbox/Google Maps
  return (
    <div ref={ref} className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-muted/50 border border-border">
      {/* Simulated map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        {/* Grid lines to simulate map */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(10)].map((_, i) => (
            <div key={`h-${i}`} className="absolute left-0 right-0 border-t border-border" style={{ top: `${i * 10}%` }} />
          ))}
          {[...Array(10)].map((_, i) => (
            <div key={`v-${i}`} className="absolute top-0 bottom-0 border-l border-border" style={{ left: `${i * 10}%` }} />
          ))}
        </div>
        
        {/* Simulated streets */}
        <div className="absolute top-1/4 left-0 right-0 h-2 bg-muted" />
        <div className="absolute top-3/4 left-0 right-0 h-3 bg-muted" />
        <div className="absolute left-1/4 top-0 bottom-0 w-2 bg-muted" />
        <div className="absolute left-2/3 top-0 bottom-0 w-3 bg-muted" />
      </div>

      {/* User location */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
      >
        <div className="relative">
          <div className="w-6 h-6 rounded-full bg-eco-water border-4 border-card shadow-lg" />
          <div className="absolute inset-0 rounded-full bg-eco-water/30 animate-ping" />
        </div>
        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-foreground whitespace-nowrap">
          You
        </span>
      </motion.div>

      {/* Bin markers */}
      {bins.map((bin, index) => {
        // Position bins around the user location
        const positions = [
          { top: '30%', left: '35%' },
          { top: '25%', left: '60%' },
          { top: '65%', left: '25%' },
          { top: '40%', left: '75%' },
          { top: '70%', left: '55%' },
          { top: '55%', left: '85%' },
        ];
        const pos = positions[index % positions.length];
        const isSelected = selectedBin?.id === bin.id;

        return (
          <motion.button
            key={bin.id}
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => onSelectBin(bin)}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-full cursor-pointer z-20",
              isSelected ? "z-30" : ""
            )}
            style={{ top: pos.top, left: pos.left }}
          >
            <div className="relative">
              <div className={cn(
                "p-2 rounded-xl shadow-lg transition-all",
                isSelected ? "eco-gradient scale-110" : "bg-card border border-border",
                bin.status === 'full' && !isSelected && "bg-status-warning",
                bin.status === 'maintenance' && !isSelected && "bg-status-error"
              )}>
                <MapPin className={cn(
                  "h-5 w-5",
                  isSelected ? "text-primary-foreground" : "text-primary",
                  (bin.status === 'full' || bin.status === 'maintenance') && !isSelected && "text-primary-foreground"
                )} />
              </div>
              {isSelected && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-card rounded-lg shadow-lg border border-border whitespace-nowrap z-40"
                >
                  <p className="font-medium text-sm text-foreground">{bin.name}</p>
                  <p className="text-xs text-muted-foreground">{bin.distance} km away</p>
                </motion.div>
              )}
            </div>
          </motion.button>
        );
      })}

      {/* Map controls placeholder */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-card rounded-lg border border-border shadow-md flex items-center justify-center text-lg font-bold text-foreground hover:bg-muted transition-colors">
          +
        </button>
        <button className="w-10 h-10 bg-card rounded-lg border border-border shadow-md flex items-center justify-center text-lg font-bold text-foreground hover:bg-muted transition-colors">
          −
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur rounded-lg border border-border p-3 shadow-lg">
        <p className="text-xs font-medium text-foreground mb-2">Legend</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full eco-gradient" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-status-warning" />
            <span>Full</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-status-error" />
            <span>Maintenance</span>
          </div>
        </div>
      </div>
    </div>
  );
});
