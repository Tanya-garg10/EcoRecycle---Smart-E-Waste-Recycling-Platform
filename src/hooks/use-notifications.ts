import { useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';

export interface Notification {
    id: string;
    type: 'bin_full' | 'reward' | 'collection' | 'achievement' | 'system';
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    actionUrl?: string;
    priority: 'low' | 'medium' | 'high';
}

// Mock notification data
const mockNotifications: Notification[] = [
    {
        id: '1',
        type: 'bin_full',
        title: 'Bin Full Alert',
        message: 'Central Mall E-Waste Point is 95% full',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        read: false,
        actionUrl: '/find-bin',
        priority: 'high'
    },
    {
        id: '2',
        type: 'reward',
        title: 'Points Earned!',
        message: 'You earned 45 points for recycling a laptop',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        read: false,
        priority: 'medium'
    },
    {
        id: '3',
        type: 'achievement',
        title: 'New Badge Unlocked!',
        message: 'Congratulations! You earned the "Green Champion" badge',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        read: true,
        actionUrl: '/rewards',
        priority: 'medium'
    }
];

export function useNotifications() {
    const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
    const [isConnected, setIsConnected] = useState(false);

    // Simulate real-time connection
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsConnected(true);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    // Simulate receiving new notifications
    useEffect(() => {
        if (!isConnected) return;

        const interval = setInterval(() => {
            // Randomly generate new notifications (10% chance every 30 seconds)
            if (Math.random() < 0.1) {
                const newNotification = generateRandomNotification();
                setNotifications(prev => [newNotification, ...prev]);

                // Show toast for high priority notifications
                if (newNotification.priority === 'high') {
                    toast({
                        title: newNotification.title,
                        description: newNotification.message,
                        duration: 5000,
                    });
                }
            }
        }, 30000); // Check every 30 seconds

        return () => clearInterval(interval);
    }, [isConnected]);

    const markAsRead = useCallback((id: string) => {
        setNotifications(prev =>
            prev.map(notification =>
                notification.id === id
                    ? { ...notification, read: true }
                    : notification
            )
        );
    }, []);

    const markAllAsRead = useCallback(() => {
        setNotifications(prev =>
            prev.map(notification => ({ ...notification, read: true }))
        );
    }, []);

    const deleteNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(notification => notification.id !== id));
    }, []);

    const clearAll = useCallback(() => {
        setNotifications([]);
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;
    const hasUnread = unreadCount > 0;

    return {
        notifications,
        unreadCount,
        hasUnread,
        isConnected,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAll,
    };
}

function generateRandomNotification(): Notification {
    const types: Notification['type'][] = ['bin_full', 'reward', 'collection', 'achievement'];
    const type = types[Math.floor(Math.random() * types.length)];

    const templates = {
        bin_full: {
            titles: ['Bin Full Alert', 'Collection Needed', 'Bin Capacity Warning'],
            messages: [
                'Tech Hub Recycling Station is 90% full',
                'Green Park Collection Point needs attention',
                'University Campus Bin is reaching capacity'
            ],
            priority: 'high' as const
        },
        reward: {
            titles: ['Points Earned!', 'Reward Update', 'Great Job!'],
            messages: [
                'You earned 25 points for recycling a tablet',
                'Bonus points awarded for your streak!',
                'You earned 15 points for recycling a phone'
            ],
            priority: 'medium' as const
        },
        collection: {
            titles: ['Collection Reminder', 'Pickup Scheduled', 'Collection Update'],
            messages: [
                'Collection scheduled for your area tomorrow',
                'New collection point added near you',
                'Collection completed at Central Mall'
            ],
            priority: 'low' as const
        },
        achievement: {
            titles: ['Achievement Unlocked!', 'New Badge!', 'Milestone Reached!'],
            messages: [
                'You unlocked the "Consistency King" badge',
                'Congratulations on reaching Level 9!',
                'You earned the "Eco Warrior" achievement'
            ],
            priority: 'medium' as const
        }
    };

    const template = templates[type];
    const title = template.titles[Math.floor(Math.random() * template.titles.length)];
    const message = template.messages[Math.floor(Math.random() * template.messages.length)];

    return {
        id: Date.now().toString(),
        type,
        title,
        message,
        timestamp: new Date(),
        read: false,
        priority: template.priority,
        actionUrl: type === 'bin_full' ? '/find-bin' : type === 'reward' || type === 'achievement' ? '/rewards' : undefined
    };
}