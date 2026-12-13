import Player from "@/entities/player";
import api from "@/lib/api";
import { SubmitEvent, useState } from "react";

export default function Room({
  player,
  addMessage
}: Readonly<{
  player?: Player
  addMessage: (message: string[]) => void
}>) {

  const [newMessage, setNewMessage] = useState('');

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = (await api.post(`/api/say/${player?.hash}`)).data;
    addMessage(data.events[0].message);
  };

  return <div className="lija_chat">
    <ol className="lija_messages">
      {player?.game.room?.messages.map((m, i) => <li key={i}><em>{m[0]}</em><span>{m[1]}</span></li>)}
    </ol>
    <form onSubmit={handleSubmit}>
      <input className="lija_say" value={newMessage} onChange={(e) => setNewMessage(e.currentTarget.value)}/>
    </form>
    </div>
}