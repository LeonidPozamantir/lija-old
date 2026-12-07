
import { usePlayer } from "@/state/usePlayer";
import { ChangeEvent, useEffect, useState } from "react";

export default function Table({
  resign,
  changeAiLevel
}: {
  resign: () => void,
  changeAiLevel: (level: number) => void
}) {

  const { player } = usePlayer();

  const turnPlayer = player?.game.getTurnPlayer();
  const opponent = player?.getOpponent();

  const [selectedLevel, setSelectedLevel] = useState(opponent?.aiLevel);

  useEffect(() => setSelectedLevel(opponent?.aiLevel),
    [opponent?.aiLevel]
  );

  const handleSelectLevel = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedLevel(Number(event.target.value));
    changeAiLevel(Number(event.target.value));
  };

  if (!player) return <></>;

  return (
    <div className="lija_table">
      <div className="lija_opponent">
        {opponent?.isAi
          ? <>Opponent is Crafty A.I.
            <select className="lija_ai_level" defaultValue={selectedLevel} onChange={handleSelectLevel}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(level => <option key={level} value={level}>Level {level}</option>)}
            </select>
          </>
          : 'Human opponent'}
      </div>
      <div className="lija_separator" />
      <div className="lija_current_player">
        <div className="lija_player white">
          <div className={`lija_piece king white ${turnPlayer?.isBlack() ? 'none' : ''}`} />
          <p>{player.isWhite() ? 'Your turn' : 'Waiting for opponent'}</p>
        </div>
        <div className="lija_player black">
          <div className={`lija_piece king black ${turnPlayer?.isWhite() ? 'none' : ''}`} />
          <p>{player.isBlack() ? 'Your turn' : 'Waiting for opponent'}</p>
        </div>
      </div>
      <div className="lija_control clearfix">
        <a className="lija_permalink_toggle">Save</a>
        <a className="lija_resign" title="Give up" onClick={resign}>Resign</a>
      </div>
      <div className="lija_permalink">
        To continue later, keep this url:
        <span>{`/player/${player.getFullHash()}`}</span>
      </div>
    </div>
  );
}

