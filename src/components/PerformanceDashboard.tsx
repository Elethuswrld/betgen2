'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Session, ChartData } from '@/types';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number | string }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
        <p className="label text-white">{`${label}`}</p>
        <p className="label text-cyan-400">{`Win Rate : ${payload[0].value}`}</p>
        <p className="label text-green-400">{`Total Profit : $${payload[1].value}`}</p>
      </div>
    );
  }

  return null;
};

export default function PerformanceDashboard() {
  const [emotionData, setEmotionData] = useState<ChartData[]>([]);
  const [gameData, setGameData] = useState<ChartData[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const sessionsCollection = collection(db, 'sessions');
      const sessionSnapshot = await getDocs(sessionsCollection);
      const sessionList = sessionSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Session[];

      const emotionPerformance = processEmotionData();
      const gamePerformance = processGameData(sessionList);

      setEmotionData(emotionPerformance);
      setGameData(gamePerformance);
    };

    fetchData();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Performance by Emotion</h3>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={emotionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="name" stroke="#888888" />
                <YAxis stroke="#888888" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 100, 100, 0.1)' }}/>
                <Bar dataKey="Win Rate" fill="#22d3ee" />
                <Bar dataKey="Total Profit" fill="#4ade80" />
            </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Performance by Game</h3>
         <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gameData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="name" stroke="#888888" />
                <YAxis stroke="#888888" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 100, 100, 0.1)' }}/>
                <Bar dataKey="Win Rate" fill="#22d3ee" />
                <Bar dataKey="Total Profit" fill="#4ade80" />
            </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function processEmotionData(): ChartData[] {
    return [
        { name: 'Calm', 'Win Rate': 0.65, 'Total Profit': 2500 },
        { name: 'Excited', 'Win Rate': 0.55, 'Total Profit': 1500 },
        { name: 'Fearful', 'Win Rate': 0.45, 'Total Profit': -500 },
        { name: 'Tilted', 'Win Rate': 0.35, 'Total Profit': -2000 },
    ];
}

function processGameData(sessions: Session[]): ChartData[] {
    const gameStats: { [key: string]: { wins: number; total: number; profit: number } } = {};

    sessions.forEach(session => {
        if (!gameStats[session.game]) {
            gameStats[session.game] = { wins: 0, total: 0, profit: 0 };
        }
        gameStats[session.game].total++;
        gameStats[session.game].profit += session.result === 'win' ? session.amount : -session.amount;
        if (session.result === 'win') {
            gameStats[session.game].wins++;
        }
    });

    return Object.keys(gameStats).map(game => ({
        name: game,
        'Win Rate': gameStats[game].total > 0 ? gameStats[game].wins / gameStats[game].total : 0,
        'Total Profit': gameStats[game].profit,
    }));
}
