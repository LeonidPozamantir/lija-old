import Game from "@/entities/game";
import api from "@/lib/api";
import { SubmitEvent, useState } from "react";

export default function Chat({
  game,
  setMessages
}: Readonly<{
  game?: Game
  setMessages: (messages: string[][]) => void
}>) {

  const [newMessage, setNewMessage] = useState('');

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = (await api.post(`/api/say/${game?.hash}`)).data;
    setMessages(data);
  };

  return <div className="lija_chat">
    <ol className="lija_messages">
      {game?.room?.messages.map((m, i) => <li key={i}><em>{m[0]}</em><span>{m[1]}</span></li>)}
    </ol>
    <form onSubmit={handleSubmit}>
      <input className="lija_say" value={newMessage} onChange={(e) => setNewMessage(e.currentTarget.value)}/>
    </form>
    </div>
}