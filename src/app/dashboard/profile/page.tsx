// src/app/dashboard/profile/page.tsx
'use client';

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function DashboardProfile() {
  const [bankroll, setBankroll] = useState<number | "">("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    (async () => {
      const ref = doc(db, "settings", "user");
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setBankroll(snap.data().bankroll ?? "");
      }
    })();
  }, []);

  const save = async () => {
    setStatus("Saving...");
    try {
      await setDoc(doc(db, "settings", "user"), { bankroll: Number(bankroll) }, { merge: true });
      setStatus("Saved");
      setTimeout(()=>setStatus(""), 2000);
    } catch (err) {
      console.error(err);
      setStatus("Error");
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>

      <div className="bg-[var(--card)] p-6 rounded-xl border border-neutral-300 dark:border-neutral-800">
        <label className="block text-sm mb-2">Starting Bankroll</label>
        <input value={bankroll as any} onChange={e => setBankroll(e.target.value ? Number(e.target.value) : "")} className="input mb-4" type="number" />
        <div className="flex justify-between items-center">
          <button onClick={save} className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded">Save</button>
          <span className="text-sm text-neutral-400">{status}</span>
        </div>
      </div>
    </div>
  );
}
