'use client'
import AlreadyStarted from "@/components/AlreadyStarted";
import GameScreen from "@/components/GameScreen";
import Game from "@/entities/game";
import { fetchGame } from "@/lib/api";
import { PlayerProvider } from "@/state/PlayerProvider";
import { usePlayerReducer } from "@/state/usePlayerReducer";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

export default function GamePage({
  params
}: {
  params: Promise<{ hash: string }>
}) {

  const router = useRouter();
  const { hash } = use(params);
  const [game, setGame] = useState(undefined as Game | undefined);
  const playerReducer = usePlayerReducer();

  useEffect(() => {
    fetchGame(hash).then(gameData => setGame(gameData));
  }, [hash]);

  useEffect(() => {
    if (!game || game.isStarted) return;

    const playerInvited = game.getInvited();
    if (!playerInvited) return;

    router.replace(`/player/${playerInvited.getFullHash()}`);

  }, [router, game]);

  if (!game) return null;

  if (game.isStarted) {
    return <AlreadyStarted />;
  }

}