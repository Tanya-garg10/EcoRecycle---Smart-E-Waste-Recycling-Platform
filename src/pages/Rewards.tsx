import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { userStats, rewards, wasteTypes } from "@/lib/data";
import {
  Gift, Leaf, Coins, TrendingUp, Award,
  Recycle, Clock, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function Rewards() {
  const [currentPoints, setCurrentPoints] = useState(userStats.points);
  const [redeemedRewards, setRedeemedRewards] = useState<string[]>([]);

  const pointsToNextLevel = 3000 - currentPoints;
  const levelProgress = ((currentPoints % 1000) / 1000) * 100;

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (currentPoints >= reward.pointsCost && !redeemedRewards.includes(reward.id)) {
      setCurrentPoints(prev => prev - reward.pointsCost);
      setRedeemedRewards(prev => [...prev, reward.id]);

      toast({
        title: "Reward Redeemed! 🎉",
        description: `You've successfully redeemed ${reward.name}. Check your email for details.`,
        duration: 5000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Rewards</h1>
          <p className="text-muted-foreground text-lg">Track your impact and redeem exciting rewards</p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: Coins, label: "Total Points", value: currentPoints.toLocaleString(), color: "text-reward-gold" },
            { icon: Recycle, label: "Items Recycled", value: userStats.totalItems, color: "text-primary" },
            { icon: TrendingUp, label: "Value Recovered", value: `$${userStats.totalValue}`, color: "text-eco-water" },
            { icon: Leaf, label: "CO₂ Saved", value: `${userStats.co2Saved}kg`, color: "text-eco-leaf" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <stat.icon className={cn("h-8 w-8 mb-3", stat.color)} />
              <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Level & Points */}
          <div className="lg:col-span-2 space-y-8">
            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl eco-gradient flex items-center justify-center shadow-eco">
                    <span className="text-2xl font-bold text-primary-foreground">{userStats.level}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Eco Warrior</h3>
                    <p className="text-sm text-muted-foreground">Level {userStats.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Next level in</p>
                  <p className="font-semibold text-primary">{pointsToNextLevel} points</p>
                </div>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${levelProgress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full eco-gradient"
                />
              </div>
            </motion.div>

            {/* Available Rewards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Available Rewards</h2>
                <Button variant="ghost" size="sm">
                  View All <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {rewards.map((reward, index) => {
                  const canAfford = currentPoints >= reward.pointsCost;
                  const isRedeemed = redeemedRewards.includes(reward.id);
                  return (
                    <motion.div
                      key={reward.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className={cn(
                        "bg-card rounded-2xl border p-5 transition-all",
                        canAfford && !isRedeemed
                          ? "border-border hover:border-primary/30 hover:shadow-md"
                          : "border-border opacity-60"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-4xl">{reward.image}</span>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{reward.name}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{reward.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-reward-gold flex items-center gap-1">
                              <Coins className="h-4 w-4" />
                              {reward.pointsCost}
                            </span>
                            <Button
                              variant={canAfford && !isRedeemed ? "eco" : "outline"}
                              size="sm"
                              disabled={!canAfford || isRedeemed}
                              onClick={() => handleRedeem(reward)}
                            >
                              {isRedeemed ? "Redeemed ✓" : canAfford ? "Redeem" : "Locked"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                {userStats.recentActivity.map((activity, index) => {
                  const type = wasteTypes.find(t => t.id === activity.type);
                  return (
                    <div
                      key={activity.id}
                      className={cn(
                        "flex items-center gap-4 p-4",
                        index !== userStats.recentActivity.length - 1 && "border-b border-border"
                      )}
                    >
                      <span className="text-3xl">{type?.icon}</span>
                      <div className="flex-1">
                        <p className="font-medium">{activity.item}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {activity.date} • {activity.binName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">+{activity.points} pts</p>
                        <p className="text-sm text-muted-foreground">${activity.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-semibold mb-4">Achievements</h2>
            <div className="space-y-3">
              {userStats.badges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className={cn(
                    "bg-card rounded-xl border p-4 flex items-center gap-4",
                    badge.earned
                      ? "border-border"
                      : "border-dashed border-muted opacity-50"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center text-2xl",
                    badge.earned ? "eco-gradient shadow-eco" : "bg-muted"
                  )}>
                    {badge.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{badge.name}</h4>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    {badge.earned && badge.earnedDate && (
                      <p className="text-xs text-primary mt-1">Earned {badge.earnedDate}</p>
                    )}
                  </div>
                  {badge.earned && (
                    <Award className="h-5 w-5 text-reward-gold" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
