import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useNotifications, Notification } from '@/hooks/use-notifications';
import {
    Bell, BellRing, X, Check, CheckCheck, Trash2,
    AlertTriangle, Gift, Truck, Award, Settings,
    ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface NotificationCenterProps {
    isOpen: boolean;
    onClose: () => void;
}

export function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
    const {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAll,
        isConnected
    } = useNotifications();

    const getNotificationIcon = (type: Notification['type']) => {
        switch (type) {
            case 'bin_full':
                return <AlertTriangle className="h-4 w-4 text-orange-500" />;
            case 'reward':
                return <Gift className="h-4 w-4 text-green-500" />;
            case 'collection':
                return <Truck className="h-4 w-4 text-blue-500" />;
            case 'achievement':
                return <Award className="h-4 w-4 text-purple-500" />;
            case 'system':
                return <Settings className="h-4 w-4 text-gray-500" />;
            default:
                return <Bell className="h-4 w-4" />;
        }
    };

    const getPriorityColor = (priority: Notification['priority']) => {
        switch (priority) {
            case 'high':
                return 'border-l-red-500';
            case 'medium':
                return 'border-l-yellow-500';
            case 'low':
                return 'border-l-blue-500';
            default:
                return 'border-l-gray-300';
        }
    };

    const formatTimestamp = (timestamp: Date) => {
        const now = new Date();
        const diff = now.getTime() - timestamp.getTime();
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                        onClick={onClose}
                    />

                    {/* Notification Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: 300 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 300 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <div className="flex items-center gap-2">
                                <BellRing className="h-5 w-5" />
                                <h2 className="text-lg font-semibold">Notifications</h2>
                                {unreadCount > 0 && (
                                    <Badge variant="destructive" className="text-xs">
                                        {unreadCount}
                                    </Badge>
                                )}
                            </div>
                            <div className="flex items-center gap-1">
                                <div className={cn(
                                    "w-2 h-2 rounded-full",
                                    isConnected ? "bg-green-500" : "bg-red-500"
                                )} />
                                <Button variant="ghost" size="icon" onClick={onClose}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Actions */}
                        {notifications.length > 0 && (
                            <div className="flex items-center gap-2 p-4 border-b border-border">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={markAllAsRead}
                                    disabled={unreadCount === 0}
                                    className="flex items-center gap-2"
                                >
                                    <CheckCheck className="h-3 w-3" />
                                    Mark All Read
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={clearAll}
                                    className="flex items-center gap-2 text-destructive hover:text-destructive"
                                >
                                    <Trash2 className="h-3 w-3" />
                                    Clear All
                                </Button>
                            </div>
                        )}

                        {/* Notifications List */}
                        <ScrollArea className="flex-1">
                            {notifications.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                                    <Bell className="h-12 w-12 text-muted-foreground mb-4" />
                                    <h3 className="text-lg font-medium mb-2">No notifications</h3>
                                    <p className="text-muted-foreground text-sm">
                                        You're all caught up! New notifications will appear here.
                                    </p>
                                </div>
                            ) : (
                                <div className="divide-y divide-border">
                                    {notifications.map((notification, index) => (
                                        <motion.div
                                            key={notification.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={cn(
                                                "p-4 hover:bg-muted/50 transition-colors border-l-4",
                                                getPriorityColor(notification.priority),
                                                !notification.read && "bg-primary/5"
                                            )}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="flex-shrink-0 mt-0.5">
                                                    {getNotificationIcon(notification.type)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="flex-1">
                                                            <h4 className={cn(
                                                                "text-sm font-medium",
                                                                !notification.read && "font-semibold"
                                                            )}>
                                                                {notification.title}
                                                            </h4>
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                {notification.message}
                                                            </p>
                                                            <div className="flex items-center gap-2 mt-2">
                                                                <span className="text-xs text-muted-foreground">
                                                                    {formatTimestamp(notification.timestamp)}
                                                                </span>
                                                                {notification.actionUrl && (
                                                                    <Link
                                                                        to={notification.actionUrl}
                                                                        onClick={onClose}
                                                                        className="text-xs text-primary hover:underline flex items-center gap-1"
                                                                    >
                                                                        View
                                                                        <ExternalLink className="h-3 w-3" />
                                                                    </Link>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            {!notification.read && (
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="h-6 w-6"
                                                                    onClick={() => markAsRead(notification.id)}
                                                                >
                                                                    <Check className="h-3 w-3" />
                                                                </Button>
                                                            )}
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-6 w-6 text-muted-foreground hover:text-destructive"
                                                                onClick={() => deleteNotification(notification.id)}
                                                            >
                                                                <X className="h-3 w-3" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </ScrollArea>

                        {/* Footer */}
                        <div className="p-4 border-t border-border">
                            <p className="text-xs text-muted-foreground text-center">
                                {isConnected ? (
                                    <span className="flex items-center justify-center gap-1">
                                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                        Connected - Real-time updates enabled
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-1">
                                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                        Connecting...
                                    </span>
                                )}
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}