// @ts-nocheck
"use client";

import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function Logger() {
  const [game, setGame] = useState("");
  const [result, setResult] = useState("win");
  const [amount, setAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!game || !amount) return;

    await addDoc(collection(db, "sessions"), {
      game,
      result,
      amount: Number(amount),
      timestamp: new Date(),
    });

    setGame("");
    setResult("win");
    setAmount("");
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">Log Session</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-neutral-300 dark:border-neutral-700"
      >
        {/* ----- Game ----- */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Game</label>
          <input
            type="text"
            value={game}
            onChange={(e) => setGame(e.target.value)}
            className="w-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-md px-3 py-2 focus:ring-0 focus:outline-none"
          />
        </div>

        {/* ----- Result ----- */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Result</label>
          <select
            value={result}
            onChange={(e) => setResult(e.target.value)}
            className="w-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-md px-3 py-2 focus:ring-0"
          >
            <option value="win">Win</option>
            <option value="loss">Loss</option>
          </select>
        </div>

        {/* ----- Amount ----- */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-md px-3 py-2 focus:ring-0"
          />
        </div>

        {/* ----- Submit ----- */}
        <button
          type="submit"
          className="w-full mt-2 bg-black text-white dark:bg-white dark:text-black font-semibold py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:opacity-80 transition"
        >
          Save Session
        </button>
      </form>
    </div>
  );
}
