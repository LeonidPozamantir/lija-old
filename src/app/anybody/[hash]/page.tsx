'use client';
import WaitAnybody from "@/components/WaitAnybody";
import { findPlayer } from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";
import { use, useEffect } from "react";

export default function PageWaitAnybody({
  params
}: {
  params: Promise<{ hash: string }>
}) {
  const { hash } = use(params);
  if (!/^[\w]{10}$/.test(hash)) return null;

  const { player, actions: { setPlayer } } = usePlayer();

  useEffect(() => {
    const loadPlayer = async () => {
      setPlayer(await findPlayer(hash));
    }
    loadPlayer();
  }, [hash]);

  if (!player) return;
  return <WaitAnybody />
}


