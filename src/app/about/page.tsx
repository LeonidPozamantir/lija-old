'use client'
import AlreadyStarted from "@/components/AlreadyStarted";
import Game from "@/entities/game";
import { fetchGame } from "@/lib/api";
import { usePlayerReducer } from "@/state/usePlayerReducer";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

export default function AboutPage() {

  return <div className="lija_box">
    <h1 className="lija_title">About Lija</h1>
    <div className="lija_text">
      <ul>
        <li>It will <em>always</em> be free</li>
        <li>It will <em>never</em> contain advertisement</li>
        <li>It will <em>always</em> be open-source</li>
      </ul>
      <p>
        The purpose of Lija is to provide a minimalistic Chess game.<br />
        It requires no registration. You don't need to create an account.<br />
        It requires no Flash and can be run from any modern web browser.<br />
      </p>
      <p>
        Althought it's minimalistic, Lija provides following features:
      </p>
      <ul>
        <li>Multiplayer</li>
        <li>Single player with Artificial Intelligence</li>
        <li><a href="http://en.wikipedia.org/wiki/Castling">Castling</a></li>
        <li><a href="http://en.wikipedia.org/wiki/En_passant">En passant</a></li>
        <li><a href="http://en.wikipedia.org/wiki/Promotion_%28chess%29">Promotion</a></li>
        <li><a href="http://en.wikipedia.org/wiki/Check_%28chess%29">Check</a>, <a href="http://en.wikipedia.org/wiki/Checkmate">Chekmate</a> &amp; <a href="http://en.wikipedia.org/wiki/Stale_mate">Stalemate</a> detection</li>
        <li>Move hints and validation</li>
      </ul>
      <p>
        This program is <a href="http://www.opensource.org/">Open Source</a>, and distributed under <a href="http://en.wikipedia.org/wiki/MIT_License">MIT License</a>.<br />
        It means you can read the code, modify, use and distribute it.<br />
        Get source code on <a href="https://github.com/LeonidPozamantir/lija-old">Lija repository</a>.<br />
        Lija is built using only Open Source software, including:
      </p>
      <ul>
        <li><a href="https://www.java.com/">Java</a> with <a href="https://spring.io/projects/spring-boot">Spring boot</a></li>
        <li><a href="https://react.dev/">React</a> with <a href="https://nextjs.org/">Next.js</a></li>
      </ul>
      <p>
        Lija works better with a modern browser like <a href="http://www.mozilla.com/firefox/">Firefox</a>, Chrome, Safari or Opera.<br />
        To report a bug or request a new feature, please email me at <span className="js_email"></span>.<br />
        Thanks for reading.
      </p>
    </div>
  </div>;

}