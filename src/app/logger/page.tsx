// @ts-nocheck
'use client';

import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Logger() {
  const [game, setGame] = useState('');
  const [result, setResult] = useState('win');
  const [amount, setAmount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!game || !amount) {
      return;
    }

    await addDoc(collection(db, 'sessions'), {
      game,
      result,
      amount: Number(amount),
      timestamp: new Date(),
    });

    setGame('');
    setResult('win');
    setAmount('');
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Log a New Session</h1>
      <form onSubmit={handleSubmit} className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
        <div className="mb-4">
          <label htmlFor="game" className="block text-sm font-medium text-white">Game</label>
          <input
            type="text"
            id="game"
            value={game}
            onChange={(e) => setGame(e.target.value)}
            className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm text-white focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="result" className="block text-sm font-medium text-white">Result</label>
          <select
            id="result"
            value={result}
            onChange={(e) => setResult(e.target.value)}
            className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm text-white focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          >
            <option value="win">Win</option>
            <option value="loss">Loss</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="amount" className="block text-sm font-medium text-white">Amount</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm text-white focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg"
        >
          Log Session
        </button>
      </form>
    </div>
  );
}
