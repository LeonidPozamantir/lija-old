'use client';
import { useEffect, useState } from "react";
import { useStompClient } from "react-stomp-hooks";
import Generator from "@/chess/generator";
import Player from "@/entities/player";
import { notFound } from "next/navigation";
import GameScreen from "@/components/GameScreen";
import { usePlayer } from "@/state/usePlayer";

export default function Home({
  color
}: {
  color: string
}) {
  
  const { player, actions: { setPlayer } } = usePlayer();
  
  useEffect(() => {
    const game = generator.createGame();
    setPlayer(game.getPlayer(color));
    game.creator = game.getPlayer(color);
  }, [color]);

  const stompClient = useStompClient();

   useEffect(() => {
  
      stompClient?.publish({
        destination: '/app',
        body: JSON.stringify({})
      });
      
    }, [stompClient]);


  if (color !== 'white' && color !== 'black') {
    notFound();
  }

  const generator = new Generator();
  if (!player) return null;

  return <GameScreen />;
}


