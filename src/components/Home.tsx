'use client';
import api from "@/lib/api";
import StaticBoard from "./StaticBoard";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home({
  color
}: {
  color: string
}) {

  const router = useRouter();

  const handleInviteFriend = async () => {
    const data = (await api.post<{ hash?: string }>(`/api/friend/${color}`)).data;
    if (data.hash) router.replace(`/friend/${data.hash}`);
  };

  const handleInviteAi = async () => {
    const data = (await api.post<{ hash?: string }>(`/api/ai/${color}`)).data;
    if (data.hash) router.replace(`/player/${data.hash}`);
  };

  const handleInviteAnybody = async () => {
    const data = (await api.post<{ game?: {hash: string}, player?: {hash: string} }>(`/api/anybody/${color}`)).data;
    if (data.game) router.replace(`/game/${data.game.hash}`);
    else if (data.player) router.replace(`/anybody/${data.player.hash}`);
  };
  
  return (
    <div className={`lija_game lija_game_not_started clearfix lichess_player_${color}`}>
      <div className="lija_board_wrap">
        <StaticBoard color={color} />
        <Link href={`/${color === 'white' ? 'black' : 'white'}`} className="lija_exchange" title="Change position"></Link>
      </div>
      <div className="lija_ground">
        <div className="lija_table lija_table_not_started">
          <a onClick={handleInviteFriend} className="lija_button" title="Invite a friend to play with you">Play with a friend</a>
          <a onClick={handleInviteAi} className="lija_button" title="Challenge the artificial intelligence">Play with the machine</a>
          <a onClick={handleInviteAnybody} className="lija_button" title="Pick a random human opponent">Play with anybody</a>
        </div>
      </div>
    </div>
  );
}


