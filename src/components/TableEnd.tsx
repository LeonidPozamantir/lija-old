
import api from "@/lib/api";
import { useOptions } from "@/state/options/useOptions";
import { usePlayer } from "@/state/usePlayer";
import { useRouter } from "next/navigation";
import { ChangeEvent } from "react";
import OpponentStatus from "./OpponentStatus";

export default function TableEnd({
  forceResignation
}: {
  forceResignation: () => void
}) {

  const router = useRouter();

  const { player } = usePlayer();
  const { showChat, setShowChat } = useOptions();

  const handleShowChat = (event: ChangeEvent<HTMLInputElement>) => {
    setShowChat(event.target.checked);
  };

  const handlePlayAgain = async () => {
    const data = (await api.post<{ game?: {hash: string}, player?: {hash: string, previousHash: string} }>(`/api/rematch/${player?.getFullHash()}`)).data;
    if (data.game) router.replace(`/game/${data.game.hash}`);
    else if (data.player) router.replace(`/rematch/${data.player.hash}/${data.player.previousHash}`);
  };

  const showEnableChat = player?.game.room?.messages && player?.game.room?.messages.length > 0;
  const hasNextGame = true; // TODO - temporary

  if (!player) return <></>;

  const game = player.game;
  const winner = game.getWinner();
  const opponent = player.getOpponent();

  const isOpponentConnected = true; // TODO

  return (
    <div className={`lija_table finished ${hasNextGame ? 'lija_table_next' : ''}`}>
      <div className="lija_opponent">
        {opponent?.isAi
          ? <span>Opponent is Crafty A.I. level ${opponent?.aiLevel}</span>
          : <div className="opponent_status">
            <OpponentStatus isOpponentConnected={isOpponentConnected} isGameFinished={player.game.isFinished} forceResignation={forceResignation} />
          </div>
        }
      </div>
      <div className="lija_separator" />
      <div className="lija_current_player">
        {winner ?
          <div className={`lija_player ${winner?.color}`}>
            <div className={`lija_piece king ${winner?.color}`} />
            <p>{game.getStatusMessage()}<br />{winner?.color} is victorious</p>
          </div>
          :
          <div className="lija_player">
            <p>Stalemate.</p>
          </div>
        }
      </div>
      <div className="lija_control clearfix">
        {showEnableChat && <label className="lija_enable_chat"><input type="checkbox" checked={showChat} onChange={handleShowChat} />Chat</label>}
        <a className="lija_new_game" title="Back to homepage" href="/white">New game</a>
        {!opponent?.isAi &&
          hasNextGame ?
          <>
            <div className="lija_separator"></div>
            <div className="lija_play_again_join">
              Your opponent wants to play a new game with you.{' '}
              <a className="lija_play_again" title="Play with the same opponent again" onClick={handlePlayAgain}>Join new game</a>
            </div>
          </>
          : <a className="lija_rematch" title="Play with the same opponent again" onClick={handlePlayAgain}>Rematch</a>
        }
      </div>
    </div>
  );
}

