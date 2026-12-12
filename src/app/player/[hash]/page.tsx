'use client'
import GameScreen from "@/components/GameScreen";
import { findPlayer } from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";
import { use, useEffect } from "react"
import { useStompClient } from "react-stomp-hooks";

export default function PlayerPage({
  params
}: {
  params: Promise<{ hash: string }>
}) {
  const { hash } = use(params);
  if (!/^[\w]{10}$/.test(hash)) return null;

  const { player, actions: { setPlayer } } = usePlayer();
  const stompClient = useStompClient();

  useEffect(() => {
    const loadPlayer = async () => {
      setPlayer(await findPlayer(hash));
    }
    loadPlayer();
  }, [hash]);

  useEffect(() => {
    stompClient?.publish({
      destination: '/app', 
      body: JSON.stringify({})
    });
  }, [stompClient])

  if (!player) return;
  return <GameScreen playerPageFlag={true} />;

}
