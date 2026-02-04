import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Trophy, Medal, Award, Crown, TrendingUp,
    Users, Calendar, Zap, Target, Star
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LeaderboardUser {
    id: string;
    name: string;
    avatar: string;
    points: number;
    itemsRecycled: number;
    co2Saved: number;
    level: number;
    badges: string[];
    streak: number;
    rank: number;
    change: number; // Position change from last week
}

const mockUsers: LeaderboardUser[] = [
    {
        id: "1",
        name: "EcoWarrior Sarah",
        avatar: "👩‍💼",
        points: 15420,
        itemsRecycled: 342,
        co2Saved: 89.5,
        level: 12,
        badges: ["Early Adopter", "Green Champion", "Consistency King"],
        streak: 45,
        rank: 1,
        change: 0
    },
    {
        id: "2",
        name: "GreenTech Mike",
        avatar: "👨‍💻",
        points: 14890,
        itemsRecycled: 298,
        co2Saved: 76.2,
        level: 11,
        badges: ["Tech Recycler", "Community Helper"],
        streak: 23,
        rank: 2,
        change: 1
    },
    {
        id: "3",
        name: "RecycleQueen Lisa",
        avatar: "👸",
        points: 13750,
        itemsRecycled: 287,
        co2Saved: 71.8,
        level: 10,
        badges: ["Streak Master", "Value Hunter"],
        streak: 67,
        rank: 3,
        change: -1
    },
    {
        id: "4",
        name: "CleanEarth Tom",
        avatar: "🧑‍🔬",
        points: 12340,
        itemsRecycled: 234,
        co2Saved: 62.1,
        level: 9,
        badges: ["Innovator"],
        streak: 12,
        rank: 4,
        change: 2
    },
    {
        id: "5",
        name: "Alex Johnson",
        avatar: "👤",
        points: 11890,
        itemsRecycled: 198,
        co2Saved: 54.3,
        level: 8,
        badges: ["Rising Star"],
        streak: 8,
        rank: 5,
        change: -1
    }
];

const timeframes = [
    { id: "week", label: "This Week", icon: Calendar },
    { id: "month", label: "This Month", icon: TrendingUp },
    { id: "all", label: "All Time", icon: Trophy },
];

const categories = [
    { id: "points", label: "Points", icon: Star },
    { id: "items", label: "Items Recycled", icon: Target },
    { id: "co2", label: "CO₂ Saved", icon: Zap },
];

export default function Leaderboard() {
    const [selectedTimeframe, setSelectedTimeframe] = useState("week");
    const [selectedCategory, setSelectedCategory] = useState("points");

    const getRankIcon = (rank: number) => {
        switch (rank) {
            case 1:
                return <Crown className="h-6 w-6 text-yellow-500" />;
            case 2:
                return <Medal className="h-6 w-6 text-gray-400" />;
            case 3:
                return <Award className="h-6 w-6 text-amber-600" />;
            default:
                return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
        }
    };

    const getChangeIndicator = (change: number) => {
        if (change > 0) {
            return <span className="text-green-500 text-xs">↑{change}</span>;
        } else if (change < 0) {
            return <span className="text-red-500 text-xs">↓{Math.abs(change)}</span>;
        }
        return <span className="text-muted-foreground text-xs">-</span>;
    };

    const getValue = (user: LeaderboardUser, category: string) => {
        switch (category) {
            case "points":
                return user.points.toLocaleString();
            case "items":
                return user.itemsRecycled.toString();
            case "co2":
                return `${user.co2Saved}kg`;
            default:
                return user.points.toLocaleString();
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
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Leaderboard</h1>
                    <p className="text-muted-foreground text-lg">See how you stack up against other eco-warriors</p>
                </motion.div>

                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <Tabs value={selectedTimeframe} onValueChange={setSelectedTimeframe} className="mb-4">
                        <TabsList className="grid w-full grid-cols-3 max-w-md">
                            {timeframes.map((timeframe) => (
                                <TabsTrigger key={timeframe.id} value={timeframe.id} className="flex items-center gap-2">
                                    <timeframe.icon className="h-4 w-4" />
                                    {timeframe.label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>

                    <div className="flex gap-2 flex-wrap">
                        {categories.map((category) => (
                            <Button
                                key={category.id}
                                variant={selectedCategory === category.id ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedCategory(category.id)}
                                className="flex items-center gap-2"
                            >
                                <category.icon className="h-4 w-4" />
                                {category.label}
                            </Button>
                        ))}
                    </div>
                </motion.div>

                {/* Top 3 Podium */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                        {/* 2nd Place */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="order-2 md:order-1"
                        >
                            <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 text-center border-2 border-gray-300 dark:border-gray-700">
                                <div className="text-4xl mb-2">{mockUsers[1].avatar}</div>
                                <Medal className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                <h3 className="font-bold text-lg mb-1">{mockUsers[1].name}</h3>
                                <p className="text-2xl font-bold text-gray-600 dark:text-gray-300">
                                    {getValue(mockUsers[1], selectedCategory)}
                                </p>
                                <div className="flex justify-center gap-1 mt-2">
                                    {mockUsers[1].badges.slice(0, 2).map((badge, i) => (
                                        <Badge key={i} variant="secondary" className="text-xs">{badge}</Badge>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* 1st Place */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.25 }}
                            className="order-1 md:order-2"
                        >
                            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 rounded-2xl p-6 text-center border-2 border-yellow-400 transform scale-105">
                                <div className="text-5xl mb-2">{mockUsers[0].avatar}</div>
                                <Crown className="h-10 w-10 text-yellow-500 mx-auto mb-2" />
                                <h3 className="font-bold text-xl mb-1">{mockUsers[0].name}</h3>
                                <p className="text-3xl font-bold text-yellow-700 dark:text-yellow-300">
                                    {getValue(mockUsers[0], selectedCategory)}
                                </p>
                                <div className="flex justify-center gap-1 mt-2 flex-wrap">
                                    {mockUsers[0].badges.slice(0, 3).map((badge, i) => (
                                        <Badge key={i} variant="secondary" className="text-xs">{badge}</Badge>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* 3rd Place */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.35 }}
                            className="order-3"
                        >
                            <div className="bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900 dark:to-amber-800 rounded-2xl p-6 text-center border-2 border-amber-400">
                                <div className="text-4xl mb-2">{mockUsers[2].avatar}</div>
                                <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                                <h3 className="font-bold text-lg mb-1">{mockUsers[2].name}</h3>
                                <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
                                    {getValue(mockUsers[2], selectedCategory)}
                                </p>
                                <div className="flex justify-center gap-1 mt-2">
                                    {mockUsers[2].badges.slice(0, 2).map((badge, i) => (
                                        <Badge key={i} variant="secondary" className="text-xs">{badge}</Badge>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Full Leaderboard */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-card rounded-2xl border border-border overflow-hidden"
                >
                    <div className="p-6 border-b border-border">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Full Rankings
                        </h2>
                    </div>
                    <div className="divide-y divide-border">
                        {mockUsers.map((user, index) => (
                            <motion.div
                                key={user.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.05 }}
                                className={cn(
                                    "p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors",
                                    user.name === "Alex Johnson" && "bg-primary/5 border-l-4 border-l-primary"
                                )}
                            >
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                    <div className="flex items-center gap-2 min-w-[60px]">
                                        {getRankIcon(user.rank)}
                                        {getChangeIndicator(user.change)}
                                    </div>
                                    <div className="text-2xl">{user.avatar}</div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold truncate">{user.name}</h3>
                                            {user.name === "Alex Johnson" && (
                                                <Badge variant="secondary" className="text-xs">You</Badge>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                            <span>Level {user.level}</span>
                                            <span>{user.streak} day streak</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold">{getValue(user, selectedCategory)}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {user.itemsRecycled} items • {user.co2Saved}kg CO₂
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Your Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 bg-primary/5 rounded-2xl border border-primary/20 p-6"
                >
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Your Performance
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-primary">5th</p>
                            <p className="text-sm text-muted-foreground">Current Rank</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-green-500">↑2</p>
                            <p className="text-sm text-muted-foreground">This Week</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-eco-water">3,530</p>
                            <p className="text-sm text-muted-foreground">Points Behind #1</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-reward-gold">8</p>
                            <p className="text-sm text-muted-foreground">Day Streak</p>
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}