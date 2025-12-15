"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/home");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#B851D5] via-[#A855F7] to-[#9333EA]">
      <div className="flex flex-col items-center space-y-8">
        <Image
          src="/assets/logo_sm.png"
          alt="Eleven Fantasy Logo"
          className="brightness-0 invert"
          width={120}
          height={120}
        />

        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Eleven</h1>
          <h2 className="text-4xl font-bold text-white">Fantasy</h2>
        </div>
      </div>
    </div>
  );
}
