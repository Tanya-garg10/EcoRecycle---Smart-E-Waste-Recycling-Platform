import { motion } from "framer-motion";
import { wasteTypes } from "@/lib/data";
import { cn } from "@/lib/utils";

interface WasteTypeSelectorProps {
  selectedType: string | null;
  onSelect: (typeId: string) => void;
  className?: string;
}

export function WasteTypeSelector({ selectedType, onSelect, className }: WasteTypeSelectorProps) {
  return (
    <section className={cn("py-16", className)}>
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What would you like to recycle?</h2>
          <p className="text-muted-foreground text-lg">Select your e-waste type to find the nearest compatible bin</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {wasteTypes.map((type, index) => (
            <motion.button
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(type.id)}
              className={cn(
                "relative p-6 rounded-2xl border-2 transition-all duration-300 text-left group",
                selectedType === type.id
                  ? "border-primary bg-primary/5 shadow-eco"
                  : "border-border bg-card hover:border-primary/50 hover:shadow-md"
              )}
            >
              <span className="text-4xl mb-3 block">{type.icon}</span>
              <h3 className="font-semibold text-foreground mb-1">{type.name}</h3>
              <p className="text-sm text-muted-foreground">{type.description}</p>
              <div className="mt-3 flex items-center gap-1">
                <span className="text-xs text-muted-foreground">Avg. value:</span>
                <span className="text-sm font-semibold text-primary">${type.avgValue}</span>
              </div>
              
              {selectedType === type.id && (
                <motion.div
                  layoutId="selected-indicator"
                  className="absolute top-3 right-3 w-6 h-6 rounded-full eco-gradient flex items-center justify-center"
                  initial={false}
                >
                  <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
