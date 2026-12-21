
import { usePlayer } from "@/state/usePlayer";

export default function TableEnd() {

  const { player } = usePlayer();

  if (!player) return <></>;

  const winner = player.game.getWinner();
  return (
    <div className="lija_table finished">
      <div className="lija_opponent">
        {player.getOpponent()?.isAi ? `Opponent is Crafty A.I. level ${player.getOpponent()?.aiLevel}` : 'Human opponent'}
      </div>
      <div className="lija_separator" />
      <div className="lija_current_player">
        {winner ?
          <div className={`lija_player ${winner?.color}`}>
            <div className={`lija_piece king ${winner?.color}`} />
            <p>{player.game.getStatusMessage()}<br />{winner?.color} is victorious</p>
          </div>
          :
          <div className="lija_player">
            <p>Stalemate.</p>
          </div>
        }
      </div>
      <div className="lija_control clearfix">
        <a className="lija_new_game" href="/white">New game</a>
      </div>
    </div>
  );
}

