
import api from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";

export default function Table({
  resign
}: {
  resign: () => void
}) {

  const { player } = usePlayer();

  if (!player) return <></>;

  const turnPlayer = player.game.getTurnPlayer();
  return (
    <div className="lija_table">
      <div className="lija_opponent">
        {player.getOpponent()?.isAi ? 'Opponent is Crafty A.I.' : 'Human opponent'}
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

