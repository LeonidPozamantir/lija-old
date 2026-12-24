export default function OpponentStatus({
  isOpponentConnected,
  isGameFinished,
  forceResignation
}: {
  isOpponentConnected: boolean
  isGameFinished: boolean
  forceResignation: () => void
}) {
  if (isOpponentConnected) return 'Human opponent connected';
  if (isGameFinished) return 'Human opponent offline';
  return <>
    The other player has left the game. You can force resignation to end up the game.
    <a className="force_resignation" onClick={forceResignation}>Force resignation</a>
  </>;
};