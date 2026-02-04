import { motion } from "framer-motion";
import { Bin, wasteTypes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface BinCardProps {
  bin: Bin;
  onNavigate: (bin: Bin) => void;
  isSelected?: boolean;
}

export function BinCard({ bin, onNavigate, isSelected }: BinCardProps) {
  const getStatusColor = (status: Bin['status']) => {
    switch (status) {
      case 'operational': return 'bg-status-success';
      case 'full': return 'bg-status-warning';
      case 'maintenance': return 'bg-status-error';
    }
  };

  const getStatusLabel = (status: Bin['status']) => {
    switch (status) {
      case 'operational': return 'Available';
      case 'full': return 'Full';
      case 'maintenance': return 'Maintenance';
    }
  };

  const acceptedWasteTypes = wasteTypes.filter(t => bin.acceptedTypes.includes(t.id));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-card rounded-2xl border-2 p-5 transition-all duration-300",
        isSelected 
          ? "border-primary shadow-eco" 
          : "border-border hover:border-primary/30 hover:shadow-md"
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground mb-1">{bin.name}</h3>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <MapPin className="h-3.5 w-3.5" />
            <span>{bin.address}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={cn(
            "px-2.5 py-1 rounded-full text-xs font-medium text-primary-foreground",
            getStatusColor(bin.status)
          )}>
            {getStatusLabel(bin.status)}
          </span>
          <span className="text-sm font-semibold text-primary">{bin.distance} km</span>
        </div>
      </div>

      {/* Fill Level */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1.5">
          <span className="text-muted-foreground">Fill Level</span>
          <span className={cn(
            "font-medium",
            bin.fillLevel >= 90 ? "text-status-error" : 
            bin.fillLevel >= 70 ? "text-status-warning" : "text-status-success"
          )}>
            {bin.fillLevel}%
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${bin.fillLevel}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
              "h-full rounded-full",
              bin.fillLevel >= 90 ? "bg-status-error" : 
              bin.fillLevel >= 70 ? "bg-status-warning" : "eco-gradient"
            )}
          />
        </div>
      </div>

      {/* Accepted Types */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">Accepts:</p>
        <div className="flex flex-wrap gap-1.5">
          {acceptedWasteTypes.slice(0, 5).map(type => (
            <span key={type.id} className="text-lg" title={type.name}>
              {type.icon}
            </span>
          ))}
          {acceptedWasteTypes.length > 5 && (
            <span className="text-sm text-muted-foreground">+{acceptedWasteTypes.length - 5} more</span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button 
          variant={bin.status === 'operational' ? 'eco' : 'outline'}
          className="flex-1"
          onClick={() => onNavigate(bin)}
          disabled={bin.status !== 'operational'}
        >
          <Navigation className="h-4 w-4" />
          {bin.status === 'operational' ? 'Navigate' : 'Unavailable'}
        </Button>
      </div>

      {bin.status !== 'operational' && (
        <div className="mt-3 flex items-center gap-2 text-sm text-status-warning">
          <AlertTriangle className="h-4 w-4" />
          <span>
            {bin.status === 'full' 
              ? 'Bin is full. Collection scheduled soon.' 
              : 'Under maintenance. Try another bin.'}
          </span>
        </div>
      )}
    </motion.div>
  );
}
