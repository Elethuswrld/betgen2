'use client';

import { useState } from 'react';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function SessionLogger() {
  const [game, setGame] = useState('');
  const [result, setResult] = useState('win');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Logging...');

    if (!game || !amount) {
        setStatus('Please fill out all fields.');
        return;
    }

    try {
      await addDoc(collection(db, "sessions"), {
        game,
        result,
        amount: Number(amount),
        timestamp: Timestamp.now(),
      });
      setGame('');
      setResult('win');
      setAmount('');
      setStatus('Session logged!');
    } catch (error) {
      console.error("Error logging session: ", error);
      setStatus('Error logging session.');
    }
  };

  return (
    <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
      <h2 className="text-2xl font-bold text-white mb-4">Log a Session</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={game}
            onChange={(e) => setGame(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Game (e.g., Aviator, Crash)"
          />
          <select
            value={result}
            onChange={(e) => setResult(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="win">Win</option>
            <option value="loss">Loss</option>
          </select>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Profit/Loss Amount"
          />
        </div>
        <div className="flex justify-end items-center mt-6">
          {status && <p className="text-sm text-gray-400 mr-4">{status}</p>}
          <button type="submit" className="bg-cyan-500 text-black font-semibold rounded-lg p-3 hover:bg-cyan-400 transition">Log Session</button>
        </div>
      </form>
    </div>
  );
}
