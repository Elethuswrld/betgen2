'use client';

import { useState } from 'react';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function RoundLogger() {
  const [emotion, setEmotion] = useState('');
  const [status, setStatus] = useState('');

  const emotions = ['Calm', 'Excited', 'Fearful', 'Tilted'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Saving...");

    const form = e.target as HTMLFormElement;
    const game = form.game.value;
    const bet = form.bet.value;
    const target = form.target.value;
    const cashout = form.cashout.value;
    const reason = form.reason.value;

    if (!game || !bet || !target || !cashout || !emotion) {
      setStatus("Fill everything.");
      return;
    }

    try {
      await addDoc(collection(db, "rounds"), {
        game,
        bet: Number(bet),
        target: Number(target),
        cashout: Number(cashout),
        emotion,
        reason,
        timestamp: Timestamp.now(),
      });

      form.reset();
      setEmotion('');
      setStatus("Round logged!");
    } catch (err) {
      console.error(err);
      setStatus("Error saving round.");
    }
  };

  return (
    <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
      <h2 className="text-2xl font-bold mb-4">Log a Round</h2>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <input name="game" className="input" placeholder="Game" />
        <input name="bet" type="number" className="input" placeholder="Bet Amount" />
        <input name="target" type="number" className="input" placeholder="Target Multiplier" />
        <input name="cashout" type="number" className="input" placeholder="Actual Cashout" />

        <select
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
          className="input"
        >
          <option value="">Select Emotion</option>
          {emotions.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>

        <textarea name="reason" className="input" placeholder="Reason"></textarea>

        <button className="w-full bg-cyan-500 text-black p-3 rounded-lg font-semibold">
          Save Round
        </button>

        {status && <p className="text-gray-400 text-sm">{status}</p>}
      </form>
    </div>
  );
}
