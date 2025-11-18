'use client';

import { useState, useEffect } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Settings() {
  const [bankroll, setBankroll] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      const docRef = doc(db, "settings", "user");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setBankroll(docSnap.data().bankroll);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Saving...');
    try {
      const settingsRef = doc(db, "settings", "user");
      await setDoc(settingsRef, { bankroll: Number(bankroll) }, { merge: true });
      setStatus('Settings saved!');
    } catch (error) {
      console.error("Error saving settings: ", error);
      setStatus('Error saving settings.');
    }
  };

  return (
    <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-white mb-4">Settings</h2>
      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 gap-4">
          <label htmlFor="bankroll" className="text-white">Starting Bankroll</label>
          <input
            type="number"
            id="bankroll"
            value={bankroll}
            onChange={(e) => setBankroll(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Enter your starting bankroll"
          />
        </div>
        <div className="flex justify-end items-center mt-6">
          {status && <p className="text-sm text-gray-400 mr-4">{status}</p>}
          <button type="submit" className="bg-cyan-500 text-black font-semibold rounded-lg p-3 hover:bg-cyan-400 transition">Save Settings</button>
        </div>
      </form>
    </div>
  );
}
