import Player from "@/entities/player";
import api from "@/lib/api";
import { useOptions } from "@/state/options/useOptions";
import { SubmitEvent, useState } from "react";

export default function Room({
  player,
  addMessage,
  version
}: Readonly<{
  player?: Player
  addMessage: (message: string[]) => void
  version: number;
}>) {

  const [newMessage, setNewMessage] = useState('Talk in chat');
  const { showChat } = useOptions();
  const [hasHint, setHasHint] = useState(true);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newMessage.length > 140) {
      alert(`Max length: 140 chars. ${newMessage.length} chars used.`);
      return;
    }
    const data = (await api.post(`/api/say/${player?.hash}/${version}`, { message: newMessage })).data; // TODO: should be done through syncUrl in GameScreen
    addMessage(data.events[0].message);
    setNewMessage('');
  };

  const handleInputFocus = () => {
    setNewMessage('');
    setHasHint(false);
  };

  return <div className="lija_chat">
    {showChat &&
      <>
        <ol className="lija_messages">
          {player?.game.room?.messages.map((m, i) => <li key={i} className={m[0]}>{m[1]}</li>)}
        </ol>
        <form onSubmit={handleSubmit}>
          <input className={`lija_say ${hasHint ? 'lija_hint' : ''}`}
            value={newMessage} onChange={(e) => setNewMessage(e.currentTarget.value)} onFocus={handleInputFocus} />
        </form>
      </>
    }
  </div>
}