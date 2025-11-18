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
      let currentState = 0;
      setBreathStatus(sequence[currentState]);

      breathInterval = setInterval(() => {
        currentState = (currentState + 1) % sequence.length;
        setBreathStatus(sequence[currentState]);
      }, 4000); // 4 seconds for each state
    }

    return () => clearInterval(breathInterval);
  }, [breathing]);

  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-4xl font-extrabold mb-8">Mindset Zone</h1>
      
      {/* AI Mantra Section */}
      <div className="bg-[var(--card)] p-8 rounded-2xl border border-gray-700 mb-12 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Your Daily Mantra</h2>
        <p className="text-xl text-cyan-400 italic">"{randomMantra}"</p>
      </div>

      {/* Breathing Exercise Section */}
      <div className="bg-[var(--card)] p-8 rounded-2xl border border-gray-700 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Guided Breathing</h2>
        <p className="text-gray-400 mb-6">Center yourself before a session with this 4-4-4-4 breathing technique.</p>
        
        <div className="flex items-center justify-center mb-6">
          {breathing && (
            <div className="relative w-40 h-40">
              <div className={`absolute inset-0 bg-cyan-500 rounded-full animate-pulse-${breathStatus.toLowerCase()}`}></div>
              <div className="relative z-10 flex items-center justify-center w-full h-full text-2xl font-bold text-white">{breathStatus}</div>
            </div>
          )}
        </div>

        <button
          onClick={() => setBreathing(!breathing)}
          className={`w-full font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 ${breathing ? 'bg-red-600 hover:bg-red-700' : 'bg-cyan-600 hover:bg-cyan-700'}`}
        >
          {breathing ? 'Stop Exercise' : 'Start Breathing Exercise'}
        </button>
      </div>

       {/* Key Principles Section */}
      <div className="mt-12 text-left">
          <h2 className="text-3xl font-bold mb-6">Core Principles</h2>
          <ul className="space-y-4">
              <li className="bg-gray-800 p-4 rounded-lg"><strong>Bankroll Management:</strong> Never risk more than a small percentage of your total bankroll on a single bet.</li>
              <li className="bg-gray-800 p-4 rounded-lg"><strong>Emotional Discipline:</strong> Avoid chasing losses or getting greedy after wins. Stick to your pre-defined strategy.</li>
              <li className="bg-gray-800 p-4 rounded-lg"><strong>Know When to Stop:</strong> Set clear stop-loss and take-profit limits before you start a session.</li>
              <li className="bg-gray-800 p-4 rounded-lg"><strong>Analyze, Don't Agonize:</strong> Use your data to find patterns and improve, not to regret past decisions.</li>
          </ul>
      </div>
    </div>
  );
}
