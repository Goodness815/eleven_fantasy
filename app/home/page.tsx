'use client';

import BottomNav from '@/components/bottom-nav';
import { Trophy, Flame } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  const upcomingMatches = [
    {
      homeTeam: 'Burnley',
      awayTeam: 'Chelsea',
      time: '18:30',
      homeIcon: '🔴',
      awayIcon: '🔵',
    },
    {
      homeTeam: 'Liverpool',
      awayTeam: "Nott'm Forest",
      time: '16:00',
      homeIcon: '🔴',
      awayIcon: '🔴',
    },
    {
      homeTeam: 'Newcastle',
      awayTeam: 'Man City',
      time: '18:30',
      homeIcon: '⚫',
      awayIcon: '🔵',
    },
    {
      homeTeam: 'Man Utd',
      awayTeam: 'Everton',
      time: '21:00',
      homeIcon: '🔴',
      awayIcon: '🔵',
    },
    {
      homeTeam: 'Arsenal',
      awayTeam: 'Spurs',
      time: '17:30',
      homeIcon: '🔴',
      awayIcon: '⚪',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b">
        <div className="flex items-center space-x-2">
          <svg
            width="28"
            height="35"
            viewBox="0 0 28 35"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 9L12 0L24 9L17 14L28 24L24 28L12 19L0 28V9Z" fill="black" />
          </svg>
          <span className="font-bold text-lg">eleven</span>
        </div>
        <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1.5 rounded-full">
          <Trophy className="w-4 h-4 text-yellow-600" fill="currentColor" />
          <span className="font-bold text-sm">567,846 pts</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="fantasy-gradient rounded-2xl p-6 text-white text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <svg
              width="24"
              height="30"
              viewBox="0 0 24 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 8L10 0L20 8L14 12L24 20L20 24L10 16L0 24V8Z" fill="white" />
            </svg>
            <span className="font-semibold text-lg">eleven</span>
          </div>
          <h2 className="text-4xl font-bold mb-2">Fantasy</h2>
          <p className="text-sm opacity-90 mb-4">
            Welcome to the eleven fantasy football game, play, compete,
            <br />
            and earn real rewards. Instantly. Start with football.
          </p>
          <button className="bg-white text-[#B851D5] px-8 py-3 rounded-full font-semibold text-sm hover:bg-opacity-90 transition-all">
            Get Started
          </button>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Upcoming Matches</h3>

          <div className="bg-white rounded-2xl p-4 space-y-3">
            <div className="flex items-center space-x-2 mb-2">
              <Flame className="w-5 h-5 text-orange-500" fill="currentColor" />
              <span className="text-sm font-semibold">Hot</span>
            </div>

            {upcomingMatches.map((match, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b last:border-b-0"
              >
                <div className="flex items-center space-x-3 flex-1">
                  <span className="text-2xl">{match.homeIcon}</span>
                  <span className="text-sm font-medium">{match.homeTeam}</span>
                </div>
                <span className="text-sm font-bold px-3">{match.time}</span>
                <div className="flex items-center space-x-3 flex-1 justify-end">
                  <span className="text-sm font-medium">{match.awayTeam}</span>
                  <span className="text-2xl">{match.awayIcon}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900" />
          <div className="relative p-6">
            <h3 className="text-2xl font-bold text-white mb-4">
              Vote your
              <br />
              Player of the
              <br />
              Matchweek
            </h3>
            <div className="flex space-x-2 mt-6">
              <div className="w-24 h-32 bg-gray-700 rounded-lg opacity-50" />
              <div className="w-24 h-32 bg-gray-700 rounded-lg opacity-50" />
              <div className="w-24 h-32 bg-gray-700 rounded-lg opacity-50" />
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
