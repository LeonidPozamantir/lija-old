import Room from "@/entities/room";
import Link from "next/link";

export default function Chat({
  room
}: Readonly<{
  room?: Room
}>) {
    return <div className="lija_chat">
      <ol className="lija_messages">
        {room?.messages.map((m, i) => <li key={i}><em>{m[0]}</em><span>{m[1]}</span></li>)}
      </ol>
    </div>
}