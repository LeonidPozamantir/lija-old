import { useTranslations } from "next-intl";

import Board from "./Board";
import Link from "next/link";
import { useState } from "react";
import api from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";
import { useSubscription } from "react-stomp-hooks";
import { useRouter } from "next/navigation";
import Cemetery from "./Cemetery";

export default function GameScreen({
  playerPageFlag = false
}: {
  playerPageFlag?: boolean
}) {

  const t = useTranslations();

  const { player, actions: { movePiece, killPiece, promotePawn } } = usePlayer();

  const isStarted = player?.game.isStarted;
  const isFinished = player?.game.isFinished;

  const [isJoinVisible, setJoinVisible] = useState(true);
  const [isMyTurn, setIsMyTurn] = useState<boolean>(true);
  const [checkSquareKey, setCheckSquareKey] = useState<string>('');

  const router = useRouter();

  useSubscription('/user/queue/notifications', (message) => {
    const data = JSON.parse(message.body);
    if (data.status === 'start') {
      router.replace(data.url);
    }
  });

  useSubscription('/user/queue/notifications', (message) => {
    const data = JSON.parse(message.body);
    if (data.status === 'start') {
      updateFromJson(data);
    }
  });

  const toggleJoinUrl = () => {
    if (isStarted) return;
    setJoinVisible(x => !x);
  };

  const resign = () => {
    api.post(`/api/resign/${player?.getFullHash()}`);
  };

  const sendMoveRequest = async (moveData: MoveData) => {
    const data = (await api.post<MoveReturnData>(`/api/move/${player?.getFullHash()}`, { data: { player: player?.getFullHash(), ...moveData } })).data;
    updateFromJson(data);
  };

  const updateFromJson = (data: MoveReturnData) => {
    setLijaData({ ...lijaData, possibleMoves: new Map(data.possibleMoves) });
    displayEvents(data.events);
    indicateTurn();
  };

  const displayEvents = (events: EventData[]) => {
    for (const event of events) {
      switch (event.type) {
        case 'move':
          movePiece(event.from!, event.to!);
          break;
        case 'promotion':
          promotePawn(event.key!, event.toPiece!);
          break;
        case 'castling':
          movePiece(event.rook!, event.rookTo!);
          break;
        case 'enpassant':
          killPiece(event.killed!);
          break;
        case 'check':
          setCheckSquareKey(event.key!);
      }
    }
  };

  const indicateTurn = () => {
    if (lijaData.game.finished) document.title = t('Game over');
    else if (!!lijaData.possibleMoves) {
      document.title = t('Your turn');
      setIsMyTurn(true);
    } else {
      document.title = t('Waiting for opponent');
      setIsMyTurn(false);
    }

  };


  const [lijaData, setLijaData] = useState({
    game: {
      started: isStarted,
      finished: isFinished,
    },
    player: {
      color: player?.color,
      code: 'not implemented yet'
    },
    possibleMoves: new Map([
      ['c6', ['b4', 'd4']], // TODO: dummy
      ['b7', ['b2', 'b1']]
    ])
  });

  type MoveReturnData = {
    possibleMoves: [[string, string[]]];
    events: EventData[];
  };

  type EventData = {
    type: string;
    from?: string;
    to?: string;
    key?: string;
    toPiece?: string;
    rook?: string;
    rookTo?: string;
    killed?: string;
  };




  if (!player) return <></>;
  return (
    <div className={`lija_game clearfix lija_player_${player.color} ${isMyTurn ? 'my_turn' : ''}`}>
      <div className="lija_board_wrap">
        <Board player={player} checkSquareKey={checkSquareKey} onMove={sendMoveRequest} movePiece={movePiece} options={lijaData} />
        {!playerPageFlag && <Link href={`/${player.getOpponent()!.color}`} className="lija_exchange" title="Change position"></Link>}
      </div>
      <div className="lija_table_wrap">
        {playerPageFlag 
          ?
          <>
            <Cemetery player={player} position="top" />
            <div className="lija_table">
              <div className="lija_opponent">
                {player.getOpponent()?.isAi ? 'Opponent is Crafty A.I.' : 'Human opponent'}
              </div>
              <div className="lija_separator" />
              <div className="lija_current_player">
                {player.isWhite() && isMyTurn && 
                  <div className="lija_player white">
                    <div className="lija_piece king white" />
                    <p>{player.isWhite() ? 'Your turn' : 'Waiting for opponent'}</p>
                  </div>
                }
                {player.isBlack() && isMyTurn && 
                  <div className="lija_player black">
                    <div className="lija_piece king black" />
                    <p>{player.isBlack() ? 'Your turn' : 'Waiting for opponent'}</p>
                  </div>
                }
              </div>
              <div className="lija_control clearfix">
                <a className="lija_permalink_toggle">Save</a>
                <a className="lija_resign" title="Give up" onClick={resign}>Resign</a>
              </div>
              <div className="lija_permalink">
                To continue later, keep this url:
                <span>{`/player/${player.getFullHash()}`}</span>
              </div>
            </div>
            <Cemetery player={player.getOpponent()} position="bottom" />
          </>
          : 
          <div className="lija_table lija_table_not_started">
            <a onClick={toggleJoinUrl} className="lija_button lija_toggle_join_url">Play with a friend</a>
            {isJoinVisible &&
              <div className="lija_join_url">
                <p>To invite someone to play, give this url:</p>
                <span><a href={`/game/${player.game.hash}`}></a></span>
                <div className="lija_join_ai">
                  <a href={`/ai/${player.getFullHash()}`} className="lija_button">Play with the machine</a>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  );
}

export type MoveData = {
  from: string;
  to: string;
  promotion?: string;
};

