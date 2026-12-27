'use client'
import "./reset.css"
import "./lija.css"
import Link from "next/link";
import { StompSessionProvider } from "react-stomp-hooks";
import { ReactNode } from "react";
import Room from "@/components/Room";
import { PlayerProvider } from "@/state/PlayerProvider";
import { usePlayerReducer } from "@/state/usePlayerReducer";
import { OptionsProvider } from "@/state/options/OptionsProvider";
import { useOptionsState } from "@/state/options/useOptionsState";

export default function ClientLayout({ elapsedMs, children }: { elapsedMs: number, children: ReactNode }) {

  const playerReducer = usePlayerReducer();
  const { player, actions: { addMessage } } = playerReducer;

  const options = useOptionsState();

  return (
    <PlayerProvider value={playerReducer}>
      <StompSessionProvider url={process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:8080/ws'}>
        <OptionsProvider value={options}>
          <div className="content">
            <div className="header">
              <h1>
                <Link className="site_title" href="/">Lija</Link><span className="lija_version">1.2</span>
              </h1>
              <div className="lija_social">
                <a href="http://twitter.com/" className="lija_tweet" target="blank">Tweet</a>
                <iframe className="lija_facebook" src="http://www.facebook.com"></iframe>
              </div>
              <div className="lija_chat_wrap">
                <Room player={player} addMessage={addMessage} version={4 /*TODO*/} />
              </div>
            </div>
            <div id="lija">
              {children}
            </div>
          </div>
          <div className="footer_wrap">
            <div className="footer">
              <div className="right">
                Brought to you by <a title="Just a developer :)" href="https://leopoza.com" target="_blank">Leonid Pozamantir</a><br />
                Contact: <span className="js_email"></span><br />
                <Link href="/about" target="_blank">Learn more about Lija</Link>
              </div>
              <a className="lija_uservoice" title="Having a suggestion, feature request or bug report? Let me know">Feedback</a> / 
              <a target="_blank" title="Lija is free, support it!">Donate</a> /
              <a href="https://github.com/LeonidPozamantir/lija-old" target="_blank" title="See what's inside, fork and contribute">Source code</a><br />
              Open source software built with Next.js
            </div>
          </div>
          <div className="lija_server">
            Server load: <span className="value">146</span>%
        </div>
        </OptionsProvider>
      </StompSessionProvider>
    </PlayerProvider>
  );
}
