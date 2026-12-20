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

  const [newMessage, setNewMessage] = useState('Talk in chat');
  const [isChatDisplayed, setIsChatDisplayed] = useState(true);
  const [hideChatLabel, setHideChatLabel] = useState('Hide chat');
  const [hasHint, setHasHint] = useState(true);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newMessage.length > 140) {
      alert(`Max length: 140 chars. ${newMessage.length} chars used.`);
      return;
    }
    const data = (await api.post(`/api/say/${player?.hash}`, { message: newMessage })).data;
    addMessage(data.events[0].message);
    setNewMessage('');
  };

  const handleHideChat = () => {
    setHideChatLabel(isChatDisplayed ? 'Show chat' : 'Hide chat');
    setIsChatDisplayed(isDisplayed => !isDisplayed);
  };

  const handleInputFocus = () => {
    setNewMessage('');
    setHasHint(false);
  };

  return <div className="lija_chat">
    {isChatDisplayed &&
      <>
        <ol className="lija_messages">
          {player?.game.room?.messages.map((m, i) => <li key={i}><em className={m[0]}></em><span>{m[1]}</span></li>)}
        </ol>
        <form onSubmit={handleSubmit}>
          <input className={`lija_say ${hasHint ? 'lija_hint' : ''}`}
            value={newMessage} onChange={(e) => setNewMessage(e.currentTarget.value)} onFocus={handleInputFocus} />
        </form>
      </>
    }
    <a className="lija_chat_hide" onClick={handleHideChat}>{hideChatLabel}</a>
  </div>
}