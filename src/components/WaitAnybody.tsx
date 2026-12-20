import Board from "./Board";
import { usePlayer } from "@/state/usePlayer";
import { useSubscription } from "react-stomp-hooks";

export default function WaitAnybody() {

  const { player } = usePlayer();

  useSubscription('/user/queue/notifications', (message) => {
    
  });

  if (!player) return <></>;
  return (
    <div className={`lija_game lija_game_not_started clearfix lija_player_${player.color}`}>
      <div className="lija_board_wrap">
        <Board player={player} />
      </div>
      <div className="lija_table_wrap">
        <div className="lija_table_wait_anybody">
          Waiting for a random opponent...
        </div>
      </div>
    </div>
  );
}
