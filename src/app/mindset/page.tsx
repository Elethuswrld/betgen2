// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';

const mantras = [
  "I am a disciplined trader, not a gambler.",
  "I will stick to my strategy, regardless of emotions.",
  "I am patient and wait for the right opportunities.",
  "I accept losses as a part of the game.",
  "My decisions are based on logic, not on fear or greed.",
];

export default function Mindset() {
  const [breathing, setBreathing] = useState(false);
  const [breathStatus, setBreathStatus] = useState('Inhale');
  const [randomMantra, setRandomMantra] = useState('');

  useEffect(() => {
    setRandomMantra(mantras[Math.floor(Math.random() * mantras.length)]);

    let breathInterval;
    if (breathing) {
      const sequence = ['Inhale', 'Hold', 'Exhale', 'Hold'];
      let index = 0;

      setBreathStatus(sequence[index]);

      breathInterval = setInterval(() => {
        index = (index + 1) % sequence.length;
        setBreathStatus(sequence[index]);
      }, 4000);
    }

    return () => clearInterval(breathInterval);
  }, [breathing]);

  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-4xl font-extrabold mb-8">Mindset Zone</h1>

      {/* Daily Mantra */}
      <div className="bg-[var(--card)] p-8 rounded-xl border border-gray-700 mb-12">
        <h2 className="text-2xl font-bold mb-4">Your Daily Mantra</h2>
        <p className="text-xl text-gray-300 italic">"{randomMantra}"</p>
      </div>

      {/* Breathing Exercise */}
      <div className="bg-[var(--card)] p-8 rounded-xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Guided Breathing</h2>
        <p className="text-gray-400 mb-6">Use the 4-4-4-4 technique to calm your mind before trading.</p>

        {/* Minimal breathing circle */}
        <div className="flex items-center justify-center mb-6">
          {breathing && (
            <div className="relative w-32 h-32 border-4 border-gray-600 rounded-full flex items-center justify-center">
              <span className="text-xl font-bold">{breathStatus}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => setBreathing(!breathing)}
          className={`w-full font-bold py-3 px-6 rounded-lg text-lg transition-all ${
            breathing ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          {breathing ? "Stop Exercise" : "Start Breathing Exercise"}
        </button>
      </div>

      {/* Core Principles */}
      <div className="mt-12 text-left">
        <h2 className="text-3xl font-bold mb-6">Core Principles</h2>

        <ul className="space-y-4">
          <li className="bg-gray-800 p-4 rounded-xl">
            <strong>Bankroll Management:</strong> Risk a small percentage per bet.
          </li>
          <li className="bg-gray-800 p-4 rounded-xl">
            <strong>Emotional Discipline:</strong> Avoid chasing losses or getting greedy.
          </li>
          <li className="bg-gray-800 p-4 rounded-xl">
            <strong>Know When to Stop:</strong> Set stop-loss / take-profit rules.
          </li>
          <li className="bg-gray-800 p-4 rounded-xl">
            <strong>Analyze, Don’t Agonize:</strong> Use data to improve — not to regret.
          </li>
        </ul>
      </div>
    </div>
  );
}
