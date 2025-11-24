// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "sessions"), orderBy("timestamp", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setSessions(data);
    });

    return () => unsubscribe();
  }, []);

  // Handle Firebase Timestamp or JS Date
  const normalizeDate = (timestamp) => {
    if (!timestamp) return "";
    if (timestamp.seconds) return new Date(timestamp.seconds * 1000);
    return new Date(timestamp);
  };

  const labels = sessions.map((s) => normalizeDate(s.timestamp).toLocaleDateString()).reverse();

  const chartData = {
    labels,
    datasets: [
      {
        label: "Profit / Loss",
        data: sessions
          .map((s) => (s.result === "win" ? s.amount : -s.amount))
          .reverse(),
        backgroundColor: sessions.map((s) =>
          s.result === "win"
            ? "rgba(0, 0, 0, 0.7)" // BLACK for win
            : "rgba(255, 255, 255, 0.7)" // WHITE for loss
        ),
        borderColor: "rgba(0,0,0,0.9)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* ----- Performance Chart ----- */}
      <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-neutral-300 dark:border-neutral-800 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Performance Chart</h2>
        <Bar data={chartData} />
      </div>

      {/* ----- Table ----- */}
      <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-neutral-300 dark:border-neutral-800">
        <h2 className="text-2xl font-semibold mb-4">Session History</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-black dark:text-white">
            <thead>
              <tr className="border-b border-neutral-300 dark:border-neutral-700">
                <th className="py-3 px-4 text-left">Game</th>
                <th className="py-3 px-4 text-left">Result</th>
                <th className="py-3 px-4 text-left">Amount</th>
                <th className="py-3 px-4 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {sessions.map((session) => {
                const dateObj = normalizeDate(session.timestamp);

                return (
                  <tr
                    key={session.id}
                    className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition"
                  >
                    <td className="py-3 px-4">{session.game}</td>

                    <td
                      className={`py-3 px-4 font-semibold ${
                        session.result === "win"
                          ? "text-black dark:text-white"
                          : "text-neutral-500 dark:text-neutral-400"
                      }`}
                    >
                      {session.result}
                    </td>

                    <td className="py-3 px-4">${session.amount.toFixed(2)}</td>

                    <td className="py-3 px-4">
                      {dateObj.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
