
import { useOptions } from "@/state/options/useOptions";
import { usePlayer } from "@/state/usePlayer";
import { ChangeEvent, useEffect, useState } from "react";
import OpponentStatus from "./OpponentStatus";

export default function Table({
  resign,
  changeAiLevel,
  forceResignation
}: {
  resign: () => void,
  changeAiLevel: (level: number) => void
  forceResignation: () => void
}) {

  const { player } = usePlayer();

  const turnPlayer = player?.game.getTurnPlayer();
  const opponent = player?.getOpponent();

  const [selectedLevel, setSelectedLevel] = useState(opponent?.aiLevel);
  const { showChat, setShowChat, showAnimation, setShowAnimation } = useOptions();

  useEffect(() => setSelectedLevel(opponent?.aiLevel),
    [opponent?.aiLevel]
  );

  const handleSelectLevel = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedLevel(Number(event.target.value));
    changeAiLevel(Number(event.target.value));
  };

  const handleShowChat = (event: ChangeEvent<HTMLInputElement>) => {
    setShowChat(event.target.checked);
  };

  const handleShowAnimation = (event: ChangeEvent<HTMLInputElement>) => {
    setShowAnimation(event.target.checked);
  };

  const showEnableChat = player?.game.room?.messages && player?.game.room?.messages.length > 0;

  const isOpponentConnected = false; // TODO

  if (!player) return <></>;

  return (
    <div className="lija_table">
      <div className="lija_opponent">
        {opponent?.isAi
          ? <>
            <span>Opponent is Crafty A.I.</span>
            <select className="lija_ai_level" defaultValue={selectedLevel} onChange={handleSelectLevel}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(level => <option key={level} value={level}>Level {level}</option>)}
            </select>
          </>
          : <div className="opponent_status">
            <OpponentStatus isOpponentConnected={isOpponentConnected} isGameFinished={player.game.isFinished} forceResignation={forceResignation} />
          </div>
        }
      </div>
      <div className="lija_separator" />
      <div className="lija_current_player">
        <div className="lija_player white">
          <div className={`lija_piece king white ${turnPlayer?.isBlack() ? 'none' : ''}`} />
          <p>{player.isWhite() ? 'Your turn' : 'Waiting'}</p>
        </div>
        <div className="lija_player black">
          <div className={`lija_piece king black ${turnPlayer?.isWhite() ? 'none' : ''}`} />
          <p>{player.isBlack() ? 'Your turn' : 'Waiting'}</p>
        </div>
      </div>
      <div className="lija_control clearfix">
        {showEnableChat && <label className="lija_enable_chat"><input type="checkbox" checked={showChat} onChange={handleShowChat} />Chat</label>}
        <label className="lija_enable_animation"><input type="checkbox" checked={showAnimation} onChange={handleShowAnimation} />Animation</label>
        <a className="lija_resign" title="Give up" onClick={resign}>Resign</a>
      </div>
    </div>
  );
}

