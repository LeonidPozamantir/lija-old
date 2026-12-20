'use client'
import "./reset.css"
import "./lija.css"
import "./layout.css";
import Link from "next/link";
import { StompSessionProvider } from "react-stomp-hooks";
import { ReactNode } from "react";
import Room from "@/components/Room";
import { PlayerProvider } from "@/state/PlayerProvider";
import { usePlayerReducer } from "@/state/usePlayerReducer";

export default function ClientLayout({ elapsedMs, children }: { elapsedMs: number, children: ReactNode }) {
  
  const playerReducer = usePlayerReducer();
  const { player, actions: { addMessage } } = playerReducer;

  return (
    <PlayerProvider value={playerReducer}>
      <StompSessionProvider url={process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:8080/ws'}>
        <div className="content">
          <header className="header">
            <h1>
              <Link className="site_title" href="/">Lija</Link>
            </h1>
            <div className="lija_social">
              <a href="http://twitter.com/" className="lija_tweet" target="blank">Tweet</a>
              <iframe className="lija_facebook" src="http://www.facebook.com" scrolling="no" frameBorder="0" allowTransparency={true}></iframe>
            </div>
            <div className="lija_chat_wrap">
              <Room player={player} addMessage={addMessage} />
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
    </PlayerProvider>
  );
}
