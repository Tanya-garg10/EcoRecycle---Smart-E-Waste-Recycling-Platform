// Mock data for the Smart E-Waste Bin System

export interface WasteType {
  id: string;
  name: string;
  icon: string;
  description: string;
  avgValue: number;
  color: string;
}

export const wasteTypes: WasteType[] = [
  { id: 'phone', name: 'Mobile Phone', icon: '📱', description: 'Smartphones & feature phones', avgValue: 15, color: 'eco-leaf' },
  { id: 'laptop', name: 'Laptop', icon: '💻', description: 'Notebooks & laptops', avgValue: 45, color: 'eco-water' },
  { id: 'battery', name: 'Battery', icon: '🔋', description: 'All types of batteries', avgValue: 2, color: 'eco-energy' },
  { id: 'charger', name: 'Charger', icon: '🔌', description: 'Phone & laptop chargers', avgValue: 3, color: 'secondary' },
  { id: 'cable', name: 'Cable', icon: '🔗', description: 'USB, HDMI, power cables', avgValue: 1, color: 'muted' },
  { id: 'tablet', name: 'Tablet', icon: '📲', description: 'iPads & Android tablets', avgValue: 25, color: 'eco-water' },
  { id: 'headphones', name: 'Headphones', icon: '🎧', description: 'Wired & wireless audio', avgValue: 5, color: 'primary' },
  { id: 'smartwatch', name: 'Smartwatch', icon: '⌚', description: 'Wearable devices', avgValue: 12, color: 'accent' },
];

export interface Bin {
  id: string;
  name: string;
  address: string;
  distance: number;
  fillLevel: number;
  acceptedTypes: string[];
  status: 'operational' | 'full' | 'maintenance';
  coordinates: { lat: number; lng: number };
  lastCollection: string;
  totalCollected: number;
}

export const bins: Bin[] = [
  {
    id: 'bin-001',
    name: 'Central Mall E-Waste Point',
    address: '123 Main Street, Downtown',
    distance: 0.3,
    fillLevel: 45,
    acceptedTypes: ['phone', 'battery', 'charger', 'cable', 'headphones'],
    status: 'operational',
    coordinates: { lat: 40.7128, lng: -74.006 },
    lastCollection: '2024-01-15',
    totalCollected: 1250,
  },
  {
    id: 'bin-002',
    name: 'Tech Hub Recycling Station',
    address: '456 Innovation Ave, Tech District',
    distance: 0.8,
    fillLevel: 72,
    acceptedTypes: ['laptop', 'tablet', 'phone', 'charger', 'smartwatch'],
    status: 'operational',
    coordinates: { lat: 40.7148, lng: -74.013 },
    lastCollection: '2024-01-14',
    totalCollected: 3420,
  },
  {
    id: 'bin-003',
    name: 'Green Park Collection Point',
    address: '789 Park Lane, Greenville',
    distance: 1.2,
    fillLevel: 95,
    acceptedTypes: ['battery', 'cable', 'charger'],
    status: 'full',
    coordinates: { lat: 40.7108, lng: -74.001 },
    lastCollection: '2024-01-13',
    totalCollected: 890,
  },
  {
    id: 'bin-004',
    name: 'University Campus Bin',
    address: '321 College Road, University District',
    distance: 1.5,
    fillLevel: 28,
    acceptedTypes: ['phone', 'laptop', 'tablet', 'battery', 'charger', 'cable', 'headphones', 'smartwatch'],
    status: 'operational',
    coordinates: { lat: 40.7168, lng: -74.009 },
    lastCollection: '2024-01-15',
    totalCollected: 5670,
  },
  {
    id: 'bin-005',
    name: 'Metro Station E-Point',
    address: '555 Transit Way, Central',
    distance: 2.1,
    fillLevel: 60,
    acceptedTypes: ['phone', 'battery', 'charger', 'cable'],
    status: 'operational',
    coordinates: { lat: 40.7088, lng: -74.015 },
    lastCollection: '2024-01-14',
    totalCollected: 2100,
  },
  {
    id: 'bin-006',
    name: 'Shopping Center Hub',
    address: '999 Retail Blvd, Commerce Zone',
    distance: 2.8,
    fillLevel: 15,
    acceptedTypes: ['laptop', 'tablet', 'phone', 'smartwatch'],
    status: 'maintenance',
    coordinates: { lat: 40.7200, lng: -74.020 },
    lastCollection: '2024-01-12',
    totalCollected: 1890,
  },
];

export interface UserStats {
  totalItems: number;
  totalValue: number;
  co2Saved: number;
  points: number;
  level: number;
  badges: Badge[];
  recentActivity: Activity[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Activity {
  id: string;
  type: string;
  item: string;
  value: number;
  points: number;
  date: string;
  binName: string;
}

export const userStats: UserStats = {
  totalItems: 47,
  totalValue: 342,
  co2Saved: 156,
  points: 2450,
  level: 5,
  badges: [
    { id: 'first', name: 'First Recycler', icon: '🌱', description: 'Recycled your first item', earned: true, earnedDate: '2023-06-15' },
    { id: 'ten', name: '10 Items Club', icon: '🎯', description: 'Recycled 10 items', earned: true, earnedDate: '2023-08-20' },
    { id: 'fifty', name: 'Eco Warrior', icon: '🏆', description: 'Recycled 50 items', earned: false },
    { id: 'phone', name: 'Phone Collector', icon: '📱', description: 'Recycled 5 phones', earned: true, earnedDate: '2023-10-05' },
    { id: 'streak', name: 'Weekly Streak', icon: '🔥', description: 'Recycled every week for a month', earned: true, earnedDate: '2023-11-01' },
    { id: 'co2', name: 'Carbon Hero', icon: '🌍', description: 'Saved 100kg of CO2', earned: true, earnedDate: '2024-01-10' },
  ],
  recentActivity: [
    { id: 'a1', type: 'phone', item: 'iPhone 11', value: 18, points: 180, date: '2024-01-15', binName: 'Central Mall E-Waste Point' },
    { id: 'a2', type: 'charger', item: 'USB-C Charger', value: 2, points: 20, date: '2024-01-14', binName: 'Tech Hub Recycling Station' },
    { id: 'a3', type: 'battery', item: 'AA Batteries (4)', value: 1, points: 10, date: '2024-01-12', binName: 'Green Park Collection Point' },
    { id: 'a4', type: 'headphones', item: 'Wireless Earbuds', value: 8, points: 80, date: '2024-01-10', binName: 'University Campus Bin' },
  ],
};

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  image: string;
  category: string;
}

export const rewards: Reward[] = [
  { id: 'r1', name: '10% Off Electronics', description: 'Discount at partner electronics stores', pointsCost: 500, image: '🏷️', category: 'discount' },
  { id: 'r2', name: 'Eco Tote Bag', description: 'Reusable bag made from recycled materials', pointsCost: 800, image: '👜', category: 'product' },
  { id: 'r3', name: 'Plant a Tree', description: 'We plant a tree in your name', pointsCost: 1000, image: '🌳', category: 'impact' },
  { id: 'r4', name: 'Coffee Voucher', description: '$5 at partner cafes', pointsCost: 300, image: '☕', category: 'voucher' },
  { id: 'r5', name: 'Solar Charger', description: 'Portable solar phone charger', pointsCost: 2500, image: '🔆', category: 'product' },
  { id: 'r6', name: '$20 Store Credit', description: 'Use at any partner store', pointsCost: 1500, image: '💳', category: 'voucher' },
];

export interface AdminStats {
  totalBins: number;
  operationalBins: number;
  totalCollected: number;
  totalValue: number;
  activeUsers: number;
  weeklyGrowth: number;
}

export const adminStats: AdminStats = {
  totalBins: 6,
  operationalBins: 4,
  totalCollected: 15220,
  totalValue: 85400,
  activeUsers: 3240,
  weeklyGrowth: 12.5,
};
