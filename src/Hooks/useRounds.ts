// src/hooks/useRounds.ts
'use client';

import { useEffect, useState } from "react";
import { roundsCollection } from "@/lib/firestore";
import { onSnapshot, query, orderBy } from "firebase/firestore";

export default function useRounds() {
  const [rounds, setRounds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(roundsCollection(), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
      setRounds(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return { rounds, loading };
}
