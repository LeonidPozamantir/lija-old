'use client';
import api from "@/lib/api";
import StaticBoard from "./StaticBoard";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePlayer } from "@/state/usePlayer";
import { useEffect, useRef } from "react";

export default function WaitFriend() {

  const router = useRouter();

  const { player } = usePlayer();

  const inputRef = useRef<HTMLInputElement>(null);

  const baseUrl = 'http://localhost:3000'; // TODO

  useEffect(() => {
    inputRef.current?.select();
  }, []);

  const handleInviteAi = async () => {
    const data = (await api.post<{ hash?: string }>(`/api/ai/${player!.color}`)).data;
    if (data.hash) router.replace(`/player/${data.hash}`);
  };

  const handleInviteAnybody = async () => {
    const data = (await api.post<{ game?: { hash: string }, player?: { hash: string } }>(`/api/anybody/${player!.color}`)).data;
    if (data.game) router.replace(`/game/${data.game.hash}`);
    else if (data.player) router.replace(`/anybody/${data.player.hash}`);
  };

  if (!player) return <></>;
  return (
    <div className={`lija_game lija_game_not_started clearfix lichess_player_${player.color}`}>
      <div className="lija_board_wrap">
        <StaticBoard color={player.color} />
        <div className="lija_overboard">
          To invite someone to play, give this url:
          <input ref={inputRef} className="lija_hash_input" readOnly={true} value={`${baseUrl}/${player.game.hash}`} />
        </div>
      </div>
      <div className="lija_ground">
        <div className="lija_table lija_table_not_started">
          <span className="lija_button active">Play with a friend</span>
          <a onClick={handleInviteAi} className="lija_button" title="Challenge the artificial intelligence">Play with the machine</a>
          <a onClick={handleInviteAnybody} className="lija_button" title="Pick a random human opponent">Play with anybody</a>
        </div>
      </div>
    </div>
  );
}


