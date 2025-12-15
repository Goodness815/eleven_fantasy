'use client';

import BottomNav from '@/components/bottom-nav';
import { Trophy, User, Settings, Bell, HelpCircle, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const userStats = {
    username: '0x6y..896',
    points: 567846,
    rank: 18,
    matchesPlayed: 42,
    winRate: '68%',
  };

  const menuItems = [
    { icon: User, label: 'Edit Profile', href: '#' },
    { icon: Bell, label: 'Notifications', href: '#' },
    { icon: Settings, label: 'Settings', href: '#' },
    { icon: HelpCircle, label: 'Help & Support', href: '#' },
    { icon: LogOut, label: 'Logout', href: '#', danger: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-[#B851D5] via-[#A855F7] to-[#9333EA] px-4 py-8">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <User className="w-12 h-12 text-[#B851D5]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">{userStats.username}</h2>
          <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full mb-6">
            <Trophy className="w-4 h-4 text-yellow-300" fill="currentColor" />
            <span className="text-white font-semibold">
              {userStats.points.toLocaleString()} pts
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 -mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-bold mb-4">Statistics</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-[#B851D5]">#{userStats.rank}</p>
              <p className="text-xs text-gray-500 mt-1">Global Rank</p>
            </div>
            <div className="text-center border-x border-gray-200">
              <p className="text-3xl font-bold text-[#B851D5]">{userStats.matchesPlayed}</p>
              <p className="text-xs text-gray-500 mt-1">Matches</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-[#B851D5]">{userStats.winRate}</p>
              <p className="text-xs text-gray-500 mt-1">Win Rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                href={item.href}
                className={`flex items-center justify-between p-4 border-b last:border-b-0 hover:bg-gray-50 transition-colors ${
                  item.danger ? 'text-red-500' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="text-gray-400">›</span>
              </a>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">Version 1.0.0</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
