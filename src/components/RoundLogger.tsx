'use client';

import { useState } from 'react';

export default function RoundLogger() {
  const [emotion, setEmotion] = useState('');

  const emotions = ['Calm', 'Excited', 'Fearful', 'Tilted'];

  return (
    <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
      <h2 className="text-2xl font-bold text-white mb-4">Log a Round</h2>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Game Name (e.g., Aviator)"
          className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <input
          type="number"
          placeholder="Bet Amount"
          className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <input
          type="number"
          placeholder="Target Multiplier"
          className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <input
          type="number"
          placeholder="Actual Cashout"
          className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <div className="relative">
          <select
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            className="appearance-none w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="" disabled>Select Emotion</option>
            {emotions.map((em) => (
              <option key={em} value={em}>{em}</option>
            ))}
          </select>
        </div>
        <textarea
          placeholder="Reason for Entry"
          className="md:col-span-2 bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <div className="md:col-span-2 flex justify-between gap-4">
            <button type="submit" className="w-full bg-cyan-500 text-black font-semibold rounded-lg p-3 hover:bg-cyan-400 transition">Log Round</button>
            <button type="button" className="w-full bg-red-500 text-white font-semibold rounded-lg p-3 hover:bg-red-400 transition">Flew Away</button>
        </div>
      </form>
    </div>
  );
}
