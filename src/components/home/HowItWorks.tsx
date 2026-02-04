import { motion } from "framer-motion";
import { MapPin, Scan, Gift, Leaf } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Find a Bin",
    description: "Locate the nearest smart e-waste bin that accepts your item type",
  },
  {
    icon: Scan,
    title: "Drop & Scan",
    description: "Place your item in the bin. Our AI identifies it and estimates its value",
  },
  {
    icon: Gift,
    title: "Earn Rewards",
    description: "Get points for every item recycled. Redeem for discounts and eco-products",
  },
  {
    icon: Leaf,
    title: "Track Impact",
    description: "See your environmental contribution - CO₂ saved, resources conserved",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-medium mb-2 block"
          >
            Simple & Rewarding
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Recycling e-waste has never been easier. Our smart system guides you every step of the way.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-card rounded-2xl p-6 h-full border border-border hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-xl eco-gradient flex items-center justify-center mb-5 shadow-eco">
                  <step.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
