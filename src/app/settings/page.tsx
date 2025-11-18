// @ts-nocheck
'use client';

import { useState } from 'react';

export default function Settings() {
  const [games, setGames] = useState('Crash, Dice, Plinko');
  const [defaultStake, setDefaultStake] = useState(10);
  const [riskLevel, setRiskLevel] = useState('medium');

  const handleSave = () => {
    // In a real app, you would save these settings to user preferences or a database
    alert('Settings saved!');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="bg-[var(--card)] p-8 rounded-2xl border border-gray-700 space-y-6">
        <div>
          <label htmlFor="games" className="block text-sm font-medium text-white mb-2">Configured Games</label>
          <input
            type="text"
            id="games"
            value={games}
            onChange={(e) => setGames(e.target.value)}
            className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm text-white focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
            placeholder="e.g., Crash, Dice, Plinko"
          />
          <p className="text-xs text-gray-500 mt-1">Comma-separated list of games you play.</p>
        </div>

        <div>
          <label htmlFor="defaultStake" className="block text-sm font-medium text-white mb-2">Default Stake Unit</label>
          <input
            type="number"
            id="defaultStake"
            value={defaultStake}
            onChange={(e) => setDefaultStake(Number(e.target.value))}
            className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm text-white focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          />
           <p className="text-xs text-gray-500 mt-1">Your standard betting amount.</p>
        </div>

        <div>
          <label htmlFor="riskLevel" className="block text-sm font-medium text-white mb-2">Risk Level</label>
          <select
            id="riskLevel"
            value={riskLevel}
            onChange={(e) => setRiskLevel(e.target.value)}
            className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm text-white focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">This can be used to adjust AI recommendations in the future.</p>
        </div>

        <div className="pt-4">
            <button
            onClick={handleSave}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition-all"
            >
            Save Settings
            </button>
        </div>
      </div>
    </div>
  );
}
