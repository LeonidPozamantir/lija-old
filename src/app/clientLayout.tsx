'use client'
import "./reset.css"
import "./lija.css"
import "./layout.css";
import Link from "next/link";
import { StompSessionProvider } from "react-stomp-hooks";
import { createContext, ReactNode, useContext, useState } from "react";
import Chat from "@/components/Chat";
import Room from "@/entities/room";

export const RoomContext = createContext<{ room: Room | undefined, setRoom: React.Dispatch<React.SetStateAction<Room | undefined>> } | null>(null);

export function useRoom() {
  const context = useContext(RoomContext);
  if (!context) throw new Error("useRoom must be used within a RoomProvider");
  return context;
}

export default function ClientLayout({ elapsedMs, children }: { elapsedMs: number, children: ReactNode }) {

  const [room, setRoom] = useState<Room>();

  return (
    <RoomContext.Provider value={{ room, setRoom }}>
      <StompSessionProvider url={process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:8080/ws'}>
        <div className="content">
          <header className="header">
            <h1>
              <Link className="site_title" href="/">Lija</Link>
            </h1>
            <div className="lija_chat_wrap">
              <Chat room={room} />
            </div>
          </header>
          <div id="lija">
            {children}
          </div>
        </div>
        <footer className="footer_wrap">
          <div className="footer">
            <div className="right">
              Brought to you by <a title="Just a developer :)" href="https://leopoza.com">Leonid Pozamantir</a><br />
              Contact: <span className="js_email"></span><br />
              <Link href="/about">Learn more about Lija</Link>
            </div>
            <a href="https://github.com/LeonidPozamantir/lija-old">Lija source code on Github</a><br />
            Open source software built with Next.js
          </div>
        </footer>
      </StompSessionProvider>
    </RoomContext.Provider>
  );
}
