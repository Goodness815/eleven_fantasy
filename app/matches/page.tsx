'use client';

import BottomNav from '@/components/bottom-nav';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { useState } from 'react';

export default function MatchesPage() {
  const [matchweek] = useState(9);

  const matchDays = [
    {
      date: 'Sat 18 Oct',
      matches: [
        {
          homeTeam: "Nott'm Forest",
          awayTeam: 'Chelsea',
          time: '12:30',
          homeIcon: '🔴',
          awayIcon: '🔵',
        },
        {
          homeTeam: 'Brighton',
          awayTeam: 'Newcastle',
          time: '12:30',
          homeIcon: '🔵',
          awayIcon: '⚫',
        },
        {
          homeTeam: 'Burnley',
          awayTeam: 'Leeds',
          time: '12:30',
          homeIcon: '🔴',
          awayIcon: '⚪',
        },
        {
          homeTeam: 'Crystal Palace',
          awayTeam: 'Bournemouth',
          time: '12:30',
          homeIcon: '🔵',
          awayIcon: '🔴',
        },
        {
          homeTeam: 'Man City',
          awayTeam: 'Everton',
          time: '12:30',
          homeIcon: '🔵',
          awayIcon: '🔵',
        },
        {
          homeTeam: 'Sunderland',
          awayTeam: 'Wolves',
          time: '12:30',
          homeIcon: '🔴',
          awayIcon: '🟠',
        },
        {
          homeTeam: 'Fulham',
          awayTeam: 'Arsenal',
          time: '12:30',
          homeIcon: '⚪',
          awayIcon: '🔴',
        },
      ],
    },
    {
      date: 'Sun 19 Oct',
      matches: [
        {
          homeTeam: 'Spurs',
          awayTeam: 'Aston Villa',
          time: '12:30',
          homeIcon: '⚪',
          awayIcon: '🔴',
        },
        {
          homeTeam: 'Liverpool',
          awayTeam: 'Man Utd',
          time: '12:30',
          homeIcon: '🔴',
          awayIcon: '🔴',
        },
      ],
    },
    {
      date: 'Mon 20 Oct',
      matches: [
        {
          homeTeam: 'Westham',
          awayTeam: 'Brentford',
          time: '12:30',
          homeIcon: '🔴',
          awayIcon: '🔴',
        },
      ],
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

      <div className="p-4">
        <div className="bg-white rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <button className="p-2">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h2 className="font-bold text-lg">Matchweek {matchweek}</h2>
              <p className="text-xs text-gray-500">Fri 8 Oct - Sun 5 Oct</p>
            </div>
            <button className="p-2">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-600">Sat 18 Oct</span>
          <span className="text-xs text-gray-500">Entry: 2.4USD</span>
        </div>

        <div className="space-y-6">
          {matchDays.map((day, dayIndex) => (
            <div key={dayIndex}>
              {dayIndex > 0 && (
                <div className="mb-4 mt-6">
                  <span className="text-sm text-gray-600">{day.date}</span>
                </div>
              )}

              <div className="bg-white rounded-2xl overflow-hidden">
                {day.matches.map((match, matchIndex) => (
                  <div
                    key={matchIndex}
                    className="flex items-center justify-between p-4 border-b last:border-b-0"
                  >
                    <div className="flex items-center space-x-3 flex-1">
                      <span className="text-2xl">{match.homeIcon}</span>
                      <span className="text-sm font-medium min-w-[100px]">
                        {match.homeTeam}
                      </span>
                    </div>
                    <span className="text-sm font-bold px-4">{match.time}</span>
                    <div className="flex items-center space-x-3 flex-1 justify-end">
                      <span className="text-sm font-medium min-w-[100px] text-right">
                        {match.awayTeam}
                      </span>
                      <span className="text-2xl">{match.awayIcon}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-[#B851D5] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#A040C0] transition-colors">
        <span className="text-2xl font-bold">4</span>
      </button>

      <BottomNav />
    </div>
  );
}
