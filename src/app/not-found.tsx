import Link from "next/link";

export default function NotFound() {
    return <div className="lija_box">
      <h1 className="lija_title">Page not found (404)</h1>
      <img src="/images/sprite.png" alt="Open source Chess game" />
      <p>There is nothing to see here. If you think it's a bug, please send a mail to <span id="email"></span></p>
      <Link href={"/white"}>Start a new game</Link>
    </div>
}