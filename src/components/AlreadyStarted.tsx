import Link from "next/link";

export default function AlreadyStarted() {
    return <div className="lija_box">
      <h1 className="lija_title">This game has 2 players</h1>
      <img src="/images/sprite.png" alt="Open source Chess game" />
      <p>You cannot join this game, because it is already started!</p>
      <Link className="lija_new_game" href={"/white"}>Start a new game</Link>
    </div>
}