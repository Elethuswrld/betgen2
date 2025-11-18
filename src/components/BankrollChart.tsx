"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", bankroll: 4000 },
  { name: "Feb", bankroll: 3000 },
  { name: "Mar", bankroll: 5000 },
  { name: "Apr", bankroll: 4500 },
  { name: "May", bankroll: 6000 },
  { name: "Jun", bankroll: 5500 },
  { name: "Jul", bankroll: 7000 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
        <p className="label text-white">{`${label} : $${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};

export default function BankrollChart() {
  return (
    <div className="w-full h-80 bg-[var(--card)] p-4 rounded-xl border border-gray-700 flex flex-col">
       <h3 className="text-lg font-semibold text-white mb-4">Bankroll History</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="name" stroke="#888888" />
          <YAxis stroke="#888888" />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 100, 100, 0.1)' }}/>
          <Line
            type="monotone"
            dataKey="bankroll"
            stroke="#06b6d4" // cyan-500
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
