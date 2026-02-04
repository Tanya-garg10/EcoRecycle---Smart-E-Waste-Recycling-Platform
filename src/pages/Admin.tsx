import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { bins, adminStats, wasteTypes, Bin } from "@/lib/data";
import { BinMap } from "@/components/bins/BinMap";
import {
  Activity, AlertTriangle, TrendingUp, Users,
  Recycle, DollarSign, Truck, Settings, Bell,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";
import { toast } from "@/hooks/use-toast";

export default function Admin() {
  const [selectedBin, setSelectedBin] = useState<Bin | null>(null);
  const [binData, setBinData] = useState(bins);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const alertBins = binData.filter(b => b.status !== 'operational' || b.fillLevel >= 80);

  const handleScheduleCollection = (binId: string) => {
    setBinData(prev => prev.map(bin =>
      bin.id === binId
        ? { ...bin, status: 'operational' as const, fillLevel: 15, lastCollection: new Date().toISOString().split('T')[0] }
        : bin
    ));

    toast({
      title: "Collection Scheduled! 🚛",
      description: "Collection team has been notified and will arrive within 2 hours.",
      duration: 4000,
    });
  };

  const handleRefreshData = () => {
    setIsRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setBinData(prev => prev.map(bin => ({
        ...bin,
        fillLevel: Math.max(0, bin.fillLevel + Math.floor(Math.random() * 10) - 5)
      })));
      setIsRefreshing(false);
      toast({
        title: "Data Refreshed",
        description: "All bin statuses have been updated.",
      });
    }, 1500);
  };

  const handleBinStatusChange = (binId: string, newStatus: Bin['status']) => {
    setBinData(prev => prev.map(bin =>
      bin.id === binId ? { ...bin, status: newStatus } : bin
    ));

    toast({
      title: "Status Updated",
      description: `Bin status changed to ${newStatus}.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-lg">Monitor and manage your e-waste bin network</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: Recycle, label: "Total Collected", value: adminStats.totalCollected.toLocaleString(), subtext: "items", color: "text-primary" },
            { icon: DollarSign, label: "Total Value", value: `$${(adminStats.totalValue / 1000).toFixed(1)}k`, subtext: "recovered", color: "text-eco-water" },
            { icon: Users, label: "Active Users", value: adminStats.activeUsers.toLocaleString(), subtext: `+${adminStats.weeklyGrowth}% this week`, color: "text-accent" },
            { icon: Activity, label: "Operational Bins", value: `${adminStats.operationalBins}/${adminStats.totalBins}`, subtext: "bins active", color: "text-eco-leaf" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={cn("h-6 w-6", stat.color)} />
                <TrendingUp className="h-4 w-4 text-eco-leaf" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.subtext}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map View */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Bin Network</h2>
              <Button variant="outline" size="sm" onClick={handleRefreshData} disabled={isRefreshing}>
                <RefreshCw className={cn("h-4 w-4 mr-2", isRefreshing && "animate-spin")} />
                {isRefreshing ? "Refreshing..." : "Refresh"}
              </Button>
            </div>
            <BinMap
              bins={binData}
              selectedBin={selectedBin}
              onSelectBin={setSelectedBin}
            />
          </motion.div>

          {/* Alerts & Quick Actions */}
          <div className="space-y-6">
            {/* Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-status-warning" />
                Alerts ({alertBins.length})
              </h2>
              <div className="space-y-3">
                {alertBins.map((bin, index) => (
                  <motion.div
                    key={bin.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className={cn(
                      "bg-card rounded-xl border p-4",
                      bin.status === 'full' && "border-status-warning/50 bg-status-warning/5",
                      bin.status === 'maintenance' && "border-status-error/50 bg-status-error/5",
                      bin.status === 'operational' && bin.fillLevel >= 80 && "border-status-warning/50 bg-status-warning/5"
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{bin.name}</h4>
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-xs font-medium",
                        bin.status === 'full' && "bg-status-warning text-primary-foreground",
                        bin.status === 'maintenance' && "bg-status-error text-primary-foreground",
                        bin.status === 'operational' && "bg-status-warning text-primary-foreground"
                      )}>
                        {bin.status === 'full' ? 'Full' :
                          bin.status === 'maintenance' ? 'Maintenance' :
                            `${bin.fillLevel}% Full`}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{bin.address}</p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-xs"
                        onClick={() => handleScheduleCollection(bin.id)}
                      >
                        <Truck className="h-3 w-3 mr-1" />
                        Schedule Collection
                      </Button>
                    </div>
                  </motion.div>
                ))}
                {alertBins.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No alerts at the moment 🎉
                  </p>
                )}
              </div>
            </motion.div>

            {/* Quick Stats by Type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-xl font-semibold mb-4">Collection by Type</h2>
              <div className="bg-card rounded-2xl border border-border p-4">
                {wasteTypes.slice(0, 5).map((type, index) => {
                  // Use consistent percentages based on type id
                  const percentages: Record<string, number> = {
                    'phone': 28, 'laptop': 18, 'battery': 22, 'charger': 15, 'cable': 12,
                    'tablet': 8, 'headphones': 10, 'smartwatch': 5
                  };
                  const percentage = percentages[type.id] || 10;
                  return (
                    <div key={type.id} className={cn(
                      "flex items-center gap-3 py-3",
                      index !== 4 && "border-b border-border"
                    )}>
                      <span className="text-2xl">{type.icon}</span>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{type.name}</span>
                          <span className="text-muted-foreground">{percentage}%</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                            className="h-full eco-gradient"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bin Status Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <h2 className="text-xl font-semibold mb-4">All Bins</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Name</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Location</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Fill Level</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Total Collected</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Last Collection</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {binData.map((bin, index) => (
                    <tr key={bin.id} className={cn(
                      "border-t border-border hover:bg-muted/30 transition-colors",
                    )}>
                      <td className="p-4 font-medium">{bin.name}</td>
                      <td className="p-4 text-muted-foreground text-sm">{bin.address}</td>
                      <td className="p-4">
                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-xs font-medium",
                          bin.status === 'operational' && "bg-status-success/20 text-status-success",
                          bin.status === 'full' && "bg-status-warning/20 text-status-warning",
                          bin.status === 'maintenance' && "bg-status-error/20 text-status-error"
                        )}>
                          {bin.status === 'operational' ? 'Operational' :
                            bin.status === 'full' ? 'Full' : 'Maintenance'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full",
                                bin.fillLevel >= 90 ? "bg-status-error" :
                                  bin.fillLevel >= 70 ? "bg-status-warning" : "eco-gradient"
                              )}
                              style={{ width: `${bin.fillLevel}%` }}
                            />
                          </div>
                          <span className="text-sm">{bin.fillLevel}%</span>
                        </div>
                      </td>
                      <td className="p-4">{bin.totalCollected.toLocaleString()}</td>
                      <td className="p-4 text-muted-foreground text-sm">{bin.lastCollection}</td>
                      <td className="p-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedBin(bin)}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
