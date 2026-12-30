import api from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";
import { useSubscription } from "react-stomp-hooks";
import StaticBoard from "./StaticBoard";
import { useRouter } from "next/navigation";

export default function WaitAnybody() {

  const { player } = usePlayer();

  const router = useRouter();

  useSubscription('/user/queue/notifications', (message) => {

  });

  const handleInviteFriend = async () => {
    const data = (await api.post<{ hash?: string }>(`/api/friend/${player!.color}`)).data;
    if (data.hash) router.replace(`/friend/${data.hash}`);
  };

  const handleInviteAi = async () => {
    const data = (await api.post<{ hash?: string }>(`/api/ai/${player!.color}`)).data;
    if (data.hash) router.replace(`/player/${data.hash}`);
  };

  if (!player) return <></>;
  return (
    <div className={`lija_game lija_game_not_started clearfix lija_player_${player.color}`}>
      <div className="lija_board_wrap">
        <StaticBoard color={player.color} />
        <div className="lija_overboard wait_anybody">
          <img src="/images/hloader.gif" width={220} height={33} /><br />
          Searching for an opponent
        </div>
      </div>
      <div className="lija_ground">
        <div className="lija_table lija_table_not_started">
          <a onClick={handleInviteFriend} className="lija_button" title="Invite a friend to play with you">Play with a friend</a>
          <a onClick={handleInviteAi} className="lija_button" title="Challenge the artificial intelligence">Play with the machine</a>
          <span className="lija_button active">Play with anybody</span>
        </div>
      </div>
    </div>
  );
}
