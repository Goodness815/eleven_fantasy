'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/home');
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#B851D5] via-[#A855F7] to-[#9333EA]">
      <div className="flex flex-col items-center space-y-8">
        <svg
          width="120"
          height="160"
          viewBox="0 0 120 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-pulse"
        >
          <path
            d="M0 40L50 0L100 40L70 60L120 100L100 120L50 80L0 120V40Z"
            fill="white"
          />
        </svg>

        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-2">Eleven</h1>
          <h2 className="text-5xl font-bold text-white">Fantasy</h2>
        </div>
      </div>
    </div>
  );
}
