"use client";

import BottomNav from "@/components/bottom-nav";
import { Trophy, Flame } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  const upcomingMatches = [
    {
      homeTeam: "Burnley",
      awayTeam: "Chelsea",
      time: "18:30",
      homeIcon: "🔴",
      awayIcon: "🔵",
    },
    {
      homeTeam: "Liverpool",
      awayTeam: "Nott'm Forest",
      time: "16:00",
      homeIcon: "🔴",
      awayIcon: "🔴",
    },
    {
      homeTeam: "Newcastle",
      awayTeam: "Man City",
      time: "18:30",
      homeIcon: "⚫",
      awayIcon: "🔵",
    },
    {
      homeTeam: "Man Utd",
      awayTeam: "Everton",
      time: "21:00",
      homeIcon: "🔴",
      awayIcon: "🔵",
    },
    {
      homeTeam: "Arsenal",
      awayTeam: "Spurs",
      time: "17:30",
      homeIcon: "🔴",
      awayIcon: "⚪",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b">
        <div className="flex items-center space-x-1">
          <Image
            src="/assets/logo_sm.png"
            alt="Eleven Logo"
            width={20}
            height={25}
          />
          <span className="font-bold text-lg">eleven</span>
        </div>
        <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1.5 rounded-full">
          <Trophy className="w-4 h-4 text-yellow-600" fill="currentColor" />
          <span className="font-bold text-sm">567,846 pts</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="fantasy-gradient rounded-2xl px-6 py-4 text-white text-center">
          <div className="flex items-center justify-center space-x-1 mb-2">
            <Image
              src="/assets/logo_sm.png"
              alt="Eleven Fantasy Logo"
              className="brightness-0 invert"
              width={40}
              height={50}
            />

            <div className="flex gap-0 flex-col items-start justify-end">
              <span className="font-semibold text-lg">eleven</span>
              <span className="font-semibold text-lg">Fantasy</span>
              {/* <h2 className="text-4xl font-bold mb-2">Fantasy</h2> */}
            </div>
          </div>
          <p className="text-[10px] text-[#E0E0E0] mb-4">
            Welcome to the eleven fantasy football game, play, compete,
            <br />
            and earn real rewards. Instantly. Start with football.
          </p>
          <button className="bg-black bg-opacity-25 text-white px-10 py-1 rounded-full font-semibold text-xs hover:bg-opacity-90 transition-all">
            Get Started
          </button>
        </div>

        <div>
          <h3 className="text-sm font-bold mb-4">Upcoming Matches</h3>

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
                <div className="flex justify-between items-center pr-5 space-x-2 flex-1">
                  <span className="text-sm font-medium">{match.homeTeam}</span>
                  <span className="text-xl">{match.homeIcon}</span>
                </div>
                <span className="text-sm font-bold px-4">{match.time}</span>
                <div className="flex items-center justify-between pl-5 space-x-2 flex-1 ">
                  <span className="text-xl">{match.awayIcon}</span>
                  <span className="text-sm font-medium">{match.awayTeam}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden h-36">
          <Image
            src="/assets/player_of_the_week.png"
            alt="Player of the Week"
            fill
            className="object-cover rounded-2xl"
          />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
