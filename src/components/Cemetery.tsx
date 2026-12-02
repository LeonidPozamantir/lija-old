import Piece from "@/entities/piece";
import Player from "@/entities/player";
import Square from "@/entities/square";
import { useState } from "react";
import Promotion from "./Promotion";
import { MoveData } from "./GameScreen";

export default function Board({
  player,
}: Readonly<{
  player: Player,
}>) {

  const position = 'top'; // TODO!!!

  return <div className={`lija_cemetery lija_cemetery_${position}`}>
    <ul>
      {player.getDeadPieces().map(piece => 
        <li className={`lija_piece ${piece.getClass().toLowerCase()} ${piece.getColor()}`}></li>
      )}
    </ul>
  </div>
};

