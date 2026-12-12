import Player from "@/entities/player";

export default function Cemetery({
  player,
  position
}: Readonly<{
  player: Player,
  position: string
}>) {

  return <div className={`lija_cemetery lija_cemetery_${position} ${player.color}`}>
    {player.getDeadPieces().map((piece, i) => 
      <div key={i} className="lija_tomb"><div className={`lija_piece ${piece.getClass().toLowerCase()} ${piece.getColor()}`}></div></div>
    )}
  </div>
};

