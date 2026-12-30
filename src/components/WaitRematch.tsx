import Board from "./Board";
import { usePlayer } from "@/state/usePlayer";
import { useSubscription } from "react-stomp-hooks";
import StaticBoard from "./StaticBoard";

export default function WaitRematch() {

  const { player } = usePlayer();

  useSubscription('/user/queue/notifications', (message) => {
    
  });

  if (!player) return <></>;
  return (
    <div className={`lija_game lija_game_not_started clearfix lija_player_${player.color}`}>
      <div className="lija_board_wrap">
              <StaticBoard color={player.color} />
              <div className="lija_overboard wait_next">
                <img src="/images/hloader.gif" width={220} height={33} /><br />
                Waiting for your opponent
              </div>
            </div>
      <div className="lija_ground">
      </div>
    </div>
  );
}
