'use client';

import { useState, useEffect } from 'react';

export default function MindsetZone() {
  const [breathingState, setBreathingState] = useState('idle');
  const [breaths, setBreaths] = useState(0);

  useEffect(() => {
    if (breathingState === 'breathing') {
      const interval = setInterval(() => {
        setBreaths(prev => prev + 1);
      }, 4000); // 4 seconds per breath
      return () => clearInterval(interval);
    }
  }, [breathingState]);

  const startBreathing = () => {
    setBreathingState('breathing');
    setBreaths(0);
  };

  const stopBreathing = () => {
    setBreathingState('idle');
  };

  return (
    <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700 max-w-lg mx-auto text-center">
      <h2 className="text-2xl font-bold text-white mb-4">Mindset Zone</h2>
      <p className="text-gray-400 mb-6">Prepare your mind for optimal performance.</p>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Box Breathing Exercise</h3>
        <p className="text-gray-400 mb-4">Inhale for 4s, hold for 4s, exhale for 4s, hold for 4s. Repeat.</p>
        {breathingState === 'idle' ? (
          <button onClick={startBreathing} className="bg-cyan-500 text-black font-semibold rounded-lg p-3 hover:bg-cyan-400 transition">Start Breathing</button>
        ) : (
          <div>
            <p className="text-cyan-400 text-4xl font-bold mb-4">{breaths}</p>
            <button onClick={stopBreathing} className="bg-red-500 text-white font-semibold rounded-lg p-3 hover:bg-red-400 transition">Stop</button>
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white mb-2">Pre-Session Mantras</h3>
        <ul className="text-gray-400 space-y-2">
          <li>I am a disciplined trader, not a gambler.</li>
          <li>I will stick to my strategy.</li>
          <li>I will not let emotions dictate my decisions.</li>
        </ul>
      </div>
    </div>
  );
}
