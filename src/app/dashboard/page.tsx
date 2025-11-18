// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'sessions'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const sessionsData = [];
      querySnapshot.forEach((doc) => {
        sessionsData.push({ ...doc.data(), id: doc.id });
      });
      setSessions(sessionsData);
    });
    return () => unsubscribe();
  }, []);

  const chartData = {
    labels: sessions.map(s => new Date(s.timestamp.seconds * 1000).toLocaleDateString()).reverse(),
    datasets: [
      {
        label: 'Profit/Loss',
        data: sessions.map(s => s.result === 'win' ? s.amount : -s.amount).reverse(),
        backgroundColor: sessions.map(s => s.result === 'win' ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)'),
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700 mb-8">
        <h2 className="text-2xl font-bold mb-4">Performance Chart</h2>
        <Bar data={chartData} />
      </div>

      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Session History</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-white">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-3 px-4 text-left">Game</th>
                <th className="py-3 px-4 text-left">Result</th>
                <th className="py-3 px-4 text-left">Amount</th>
                <th className="py-3 px-4 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr key={session.id} className="border-b border-gray-800 hover:bg-gray-800">
                  <td className="py-3 px-4">{session.game}</td>
                  <td className={`py-3 px-4 ${session.result === 'win' ? 'text-green-400' : 'text-red-400'}`}>
                    {session.result}
                  </td>
                  <td className="py-3 px-4">${session.amount.toFixed(2)}</td>
                  <td className="py-3 px-4">{new Date(session.timestamp.seconds * 1000).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
