"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-5xl font-extrabold mb-6">Welcome to BetGen</h1>
      <p className="text-lg text-gray-400 mb-10">
        Your tactical betting companion. Track sessions, analyze performance, stay emotionally disciplined,
        and build real consistency.
      </p>

      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Start Your Journey</h2>
        <p className="text-gray-400">Use the dashboard to begin tracking your bets.</p>
      </div>
    </div>
  );
}

