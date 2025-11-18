'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative text-center py-20 px-4 bg-cover bg-center" style={{ backgroundImage: "url('/hero-bg.png')" }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <Image src="/BetGen_Logo.png" alt="BetGen Logo" width={120} height={120} className="mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4">
            Master Your Game with <span className="text-cyan-400">BetGen</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            The ultimate AI-powered journal for crash game enthusiasts. Elevate your strategy, analyze your performance, and cultivate a winning mindset.
          </p>
          <Link href="/logger">
            <div className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-lg text-lg inline-block transition-all duration-300 transform hover:scale-105">
              Get Started
            </div>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why BetGen?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="bg-[var(--card)] p-8 rounded-2xl border border-gray-700 text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-cyan-500/50">
              <Image src="/analytics.svg" alt="Analytics Icon" width={60} height={60} className="mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-3">In-depth Analytics</h3>
              <p className="text-gray-400">Visualize your performance with interactive charts and gain insights into your betting patterns.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[var(--card)] p-8 rounded-2xl border border-gray-700 text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-cyan-500/50">
                <Image src="/mind.svg" alt="Mind Icon" width={60} height={60} className="mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-3">Mindset Coaching</h3>
                <p className="text-gray-400">Leverage AI-driven advice to stay calm, focused, and disciplined during your sessions.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[var(--card)] p-8 rounded-2xl border border-gray-700 text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-cyan-500/50">
                <Image src="/journal.svg" alt="Journal Icon" width={60} height={60} className="mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-3">Effortless Journaling</h3>
                <p className="text-gray-400">Quickly log your sessions and let our AI handle the rest. No more manual data entry.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
        <div className="text-center py-20 px-4 bg-gray-800">
            <h2 className="text-4xl font-bold mb-4">Ready to Level Up?</h2>
            <p className="text-xl text-gray-400 mb-8">Start your journey towards professional gambling today.</p>
            <Link href="/logger">
                <div className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg inline-block transition-all duration-300 transform hover:scale-105">
                    Start Tracking for Free
                </div>
            </Link>
        </div>
    </div>
  );
}
