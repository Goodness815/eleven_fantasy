"use client";

import BottomNav from "@/components/bottom-nav";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LeaderboardPage() {
  const router = useRouter();

  const leaderboardData = [
    { rank: 1, username: "0x6y..896", points: "67,000P", highlight: "gold" },
    { rank: 2, username: "0x6y..896", points: "67,000P", highlight: "silver" },
    { rank: 3, username: "0x6y..896", points: "67,000P", highlight: "bronze" },
    { rank: 4, username: "0x6y..896", points: "67,000P", highlight: null },
    { rank: 5, username: "0x6y..896", points: "67,000P", highlight: null },
    { rank: 6, username: "0x6y..896", points: "67,000P", highlight: null },
  ];

  const userPosition = {
    rank: 18,
    username: "0x6y..896",
    points: "67,000P",
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-4 ">
        <div className="flex items-center space-x-3">
          <button onClick={() => router.back()} className="p-1">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[19px] font-bold">Leaderboard</h1>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-1 w-[90%] ml-5">
        Compare your points with others and see where you stand.
      </p>

      <div className="p-4 space-y-6">
        <div className="flex flex-col items-center py-8">
          <div className="w-24 h-24 mb-4">
            <Image
              src="/assets/trophy.png"
              alt="Player of the Week"
              width={96}
              height={96}
            />
          </div>
          <h2 className="text-2xl font-bold">67,000P</h2>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">Your Position</h3>
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-4 border-2 border-[#B851D5]">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">👤</span>
                </div>
                <div>
                  <p className="font-bold text-sm">{userPosition.username}</p>
                  <p className="text-xs text-gray-600">{userPosition.points}</p>
                </div>
              </div>
              <div className="text-2xl font-bold">#{userPosition.rank}</div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">Community Leaderboard</h3>
          <div className="space-y-3">
            {leaderboardData.map((player) => (
              <div
                key={player.rank}
                className={`rounded-2xl p-4 ${
                  player.highlight === "gold"
                    ? "bg-gradient-to-r from-yellow-100 to-yellow-200 border-2 border-yellow-400"
                    : player.highlight === "silver"
                    ? "bg-gradient-to-r from-gray-100 to-gray-200 border-2 border-gray-300"
                    : player.highlight === "bronze"
                    ? "bg-gradient-to-r from-orange-100 to-orange-200 border-2 border-orange-300"
                    : "bg-white border border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        player.highlight === "gold"
                          ? "bg-yellow-400"
                          : player.highlight === "silver"
                          ? "bg-gray-300"
                          : player.highlight === "bronze"
                          ? "bg-orange-400"
                          : "bg-gradient-to-br from-pink-400 to-purple-500"
                      }`}
                    >
                      <span className="text-white text-sm font-bold">👤</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm">{player.username}</p>
                      <p className="text-xs text-gray-600">{player.points}</p>
                    </div>
                  </div>
                  <div className="text-2xl font-bold">#{player.rank}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
