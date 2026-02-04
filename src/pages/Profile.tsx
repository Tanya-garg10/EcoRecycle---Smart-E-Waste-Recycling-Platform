import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { userStats, wasteTypes } from "@/lib/data";
import {
    User, Mail, Phone, MapPin, Bell, Shield,
    Trash2, Award, TrendingUp, Calendar,
    Edit3, Save, X
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfile {
    name: string;
    email: string;
    phone: string;
    address: string;
    notifications: {
        binFull: boolean;
        rewards: boolean;
        collections: boolean;
        marketing: boolean;
    };
    privacy: {
        shareStats: boolean;
        showOnLeaderboard: boolean;
    };
}

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState<UserProfile>({
        name: "Alex Johnson",
        email: "alex.johnson@email.com",
        phone: "+1 (555) 123-4567",
        address: "123 Green Street, Eco City, EC 12345",
        notifications: {
            binFull: true,
            rewards: true,
            collections: false,
            marketing: false,
        },
        privacy: {
            shareStats: true,
            showOnLeaderboard: true,
        },
    });

    const handleSave = () => {
        // In production, this would save to backend
        setIsEditing(false);
        // Show success toast
    };

    const handleCancel = () => {
        setIsEditing(false);
        // Reset form to original values
    };

    const updateNotification = (key: keyof UserProfile['notifications'], value: boolean) => {
        setProfile(prev => ({
            ...prev,
            notifications: { ...prev.notifications, [key]: value }
        }));
    };

    const updatePrivacy = (key: keyof UserProfile['privacy'], value: boolean) => {
        setProfile(prev => ({
            ...prev,
            privacy: { ...prev.privacy, [key]: value }
        }));
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container py-8 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-8"
                >
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">Profile Settings</h1>
                        <p className="text-muted-foreground text-lg">Manage your account and preferences</p>
                    </div>
                    <div className="flex gap-2">
                        {isEditing ? (
                            <>
                                <Button onClick={handleSave} size="sm">
                                    <Save className="h-4 w-4 mr-2" />
                                    Save
                                </Button>
                                <Button onClick={handleCancel} variant="outline" size="sm">
                                    <X className="h-4 w-4 mr-2" />
                                    Cancel
                                </Button>
                            </>
                        ) : (
                            <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                                <Edit3 className="h-4 w-4 mr-2" />
                                Edit Profile
                            </Button>
                        )}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Personal Information */}
                        <div className="bg-card rounded-2xl border border-border p-6">
                            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Personal Information
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        value={profile.name}
                                        onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                                        disabled={!isEditing}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                                        disabled={!isEditing}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input
                                        id="phone"
                                        value={profile.phone}
                                        onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                                        disabled={!isEditing}
                                        className="mt-1"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input
                                        id="address"
                                        value={profile.address}
                                        onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                                        disabled={!isEditing}
                                        className="mt-1"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Notification Preferences */}
                        <div className="bg-card rounded-2xl border border-border p-6">
                            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                <Bell className="h-5 w-5" />
                                Notification Preferences
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { key: 'binFull', label: 'Bin Full Alerts', description: 'Get notified when nearby bins are full' },
                                    { key: 'rewards', label: 'Reward Updates', description: 'Notifications about points and achievements' },
                                    { key: 'collections', label: 'Collection Reminders', description: 'Reminders about upcoming collections' },
                                    { key: 'marketing', label: 'Marketing Communications', description: 'Updates about new features and promotions' },
                                ].map((item) => (
                                    <div key={item.key} className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{item.label}</p>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                        </div>
                                        <Switch
                                            checked={profile.notifications[item.key as keyof UserProfile['notifications']]}
                                            onCheckedChange={(checked) => updateNotification(item.key as keyof UserProfile['notifications'], checked)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Privacy Settings */}
                        <div className="bg-card rounded-2xl border border-border p-6">
                            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Privacy Settings
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { key: 'shareStats', label: 'Share Statistics', description: 'Allow others to see your recycling stats' },
                                    { key: 'showOnLeaderboard', label: 'Show on Leaderboard', description: 'Display your name on public leaderboards' },
                                ].map((item) => (
                                    <div key={item.key} className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{item.label}</p>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                        </div>
                                        <Switch
                                            checked={profile.privacy[item.key as keyof UserProfile['privacy']]}
                                            onCheckedChange={(checked) => updatePrivacy(item.key as keyof UserProfile['privacy'], checked)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        {/* Quick Stats */}
                        <div className="bg-card rounded-2xl border border-border p-6">
                            <h3 className="text-lg font-semibold mb-4">Your Impact</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Award className="h-4 w-4 text-reward-gold" />
                                        <span className="text-sm">Points</span>
                                    </div>
                                    <span className="font-bold">{userStats.points.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Trash2 className="h-4 w-4 text-primary" />
                                        <span className="text-sm">Items</span>
                                    </div>
                                    <span className="font-bold">{userStats.totalItems}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <TrendingUp className="h-4 w-4 text-eco-water" />
                                        <span className="text-sm">Value</span>
                                    </div>
                                    <span className="font-bold">{userStats.totalValue}</span>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-card rounded-2xl border border-border p-6">
                            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                            <div className="space-y-3">
                                {[
                                    { action: "Recycled laptop", points: 45, time: "2 hours ago" },
                                    { action: "Earned badge", points: 100, time: "1 day ago" },
                                    { action: "Recycled phone", points: 15, time: "3 days ago" },
                                ].map((activity, index) => (
                                    <div key={index} className="flex items-center justify-between text-sm">
                                        <div>
                                            <p className="font-medium">{activity.action}</p>
                                            <p className="text-muted-foreground">{activity.time}</p>
                                        </div>
                                        <span className="text-reward-gold font-bold">+{activity.points}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Account Actions */}
                        <div className="bg-card rounded-2xl border border-border p-6">
                            <h3 className="text-lg font-semibold mb-4">Account</h3>
                            <div className="space-y-2">
                                <Button variant="outline" className="w-full justify-start">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    Export Data
                                </Button>
                                <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete Account
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}