'use client'
import WaitFriend from "@/components/WaitFriend";
import WaitRematch from "@/components/WaitRematch";
import { findPlayer } from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";
import { use, useEffect } from "react"

export default function FriendPage({
  params
}: {
  params: Promise<{ hash: string, previousHash: string }>
}) {
  const { hash, previousHash } = use(params);
  if (!/^[\w]{10}$/.test(hash)) return null;
  if (!/^[\w]{10}$/.test(previousHash)) return null;

  const { player, actions: { setPlayer } } = usePlayer();

  useEffect(() => {
    const loadPlayer = async () => {
      setPlayer(await findPlayer(hash));
    }
    loadPlayer();
  }, [hash]);

  // here we should load the previous player and set it for the Room component

  if (!player) return;
  return <WaitRematch />;

}
