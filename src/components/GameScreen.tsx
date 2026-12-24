import { useTranslations } from "next-intl";

import Board from "./Board";
import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { usePlayer } from "@/state/usePlayer";
import { useSubscription } from "react-stomp-hooks";
import { useRouter } from "next/navigation";
import Cemetery from "./Cemetery";
import Table from "./Table";
import TableEnd from "./TableEnd";

export default function GameScreen({
  playerPageFlag = false
}: {
  playerPageFlag?: boolean
}) {

  const t = useTranslations();

  const { player, actions: { movePiece, killPiece, promotePawn, end, addMessage } } = usePlayer();

  const isStarted = player?.game.isStarted;
  const isFinished = player?.game.isFinished;

  const [isJoinVisible, setJoinVisible] = useState(true);
  const [isMyTurn, setIsMyTurn] = useState<boolean>(true);
  const [checkSquareKey, setCheckSquareKey] = useState<string>('');
  const [initialTitle, setInitialTitle] = useState(document.title);

  const router = useRouter();

  useSubscription('/user/queue/notifications', (message) => {
    const data = JSON.parse(message.body);
    if (data.hash) {
      router.replace('/player/' + data.hash);
    }
  });

  useSubscription('/user/queue/notifications', (message) => {
    const data = JSON.parse(message.body);
    updateFromJson(data);
  });

  const toggleJoinUrl = () => {
    if (isStarted) return;
    setJoinVisible(x => !x);
  };

  const sendMoveRequest = async (moveData: MoveData) => {
    const data = (await api.post<MoveReturnData>(`/api/move/${player?.getFullHash()}`, { data: { player: player?.getFullHash(), ...moveData } })).data;
    updateFromJson(data);
  };

  const doResign = async () => {
    const data = (await api.post(`/api/resign/${player?.getFullHash()}`)).data;
    updateFromJson(data);
  };

  const forceResignation = async () => {
    const data = (await api.post(`/api/force_resign/${player?.getFullHash()}`)).data;
    updateFromJson(data);
  };

  const changeAiLevel = (level: number) => {
    api.post(`/api/ai_level/${player?.getFullHash()}`, { level });
  }

  const updateFromJson = (data: MoveReturnData) => {
    if (data.possibleMoves) {
      setLijaData({ ...lijaData, possibleMoves: new Map(data.possibleMoves) });
      indicateTurn();
    }
    displayEvents(data.events);
  };

  const displayEvents = (events: EventData[]) => {
    // move first
    const moveEvent = events.find(event => event.type === 'move');
    if (moveEvent) {
      movePiece(moveEvent.from!, moveEvent.to!);
      events = events.filter(event => event !== moveEvent);
    }

    for (const event of events) {
      switch (event.type) {
        case 'message':
          addMessage(event.message);
          break;
        case 'promotion':
          promotePawn(event.key!, event.toPiece!);
          break;
        case 'castling':
          movePiece(event.from!, event.to!);
          break;
        case 'enpassant':
          killPiece(event.killed!);
          break;
        case 'check':
          setCheckSquareKey(event.key!);
          break;
        case 'end':
          end();
          break;
      }
    }
  };

  const changeTitle = (text: string) => {
    document.title = `${text} - ${initialTitle}`;
  }

  const indicateTurn = () => {
    if (lijaData.game.finished) changeTitle(t('Game over'));
    else if (!!lijaData.possibleMoves) {
      changeTitle(t('Your turn'));
      setIsMyTurn(true);
    } else {
      changeTitle(t('Waiting'));
      setIsMyTurn(false);
    }

  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!player?.getOpponent()?.isAi) {
      interval = setInterval(function () {
        document.title = (isMyTurn && !lijaData.game.finished)
          ? document.title = document.title.indexOf('/\\/') == 0
            ? '\\/\\ ' + document.title.replace(/\/\\\/ /, '')
            : '/\\/ ' + document.title.replace(/\\\/\\ /, '')
          : document.title;
      }, 500);
    }
    return () => clearInterval(interval);
  }, [player?.getOpponent()?.isAi]);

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

  const handlePlayWithAnybody = async (e) => {
    const data = (await api.post<{hash?: string}>(`/api/anybody/${player?.getFullHash()}`)).data;
    if (data.hash) router.replace(`/game/${data.hash}`);
    else router.replace('/waitAnybody/');
  };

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
    killed?: string;
    message: string[];
  };


  if (!player) return <></>;
  return (
    <div className={`lija_game ${!playerPageFlag ? 'lija_game_not_started' : ''} clearfix lija_player_${player.color} ${isMyTurn ? 'my_turn' : ''}`}>
      <div className="lija_board_wrap">
        <Board player={player} checkSquareKey={checkSquareKey} onMove={sendMoveRequest} movePiece={movePiece} options={lijaData} />
        {!playerPageFlag && <Link href={`/${player.getOpponent()!.color}`} className="lija_exchange" title="Change position"></Link>}
      </div>
      <div className="lija_table_wrap">
        {playerPageFlag
          ?
          <>
            <Cemetery player={player} position="top" />
            {isFinished ? <TableEnd forceResignation={forceResignation} /> : <Table resign={doResign} changeAiLevel={changeAiLevel} forceResignation={forceResignation} />}
            <Cemetery player={player.getOpponent()} position="bottom" />
          </>
          :
          <div className="lija_table lija_table_not_started">
            <a onClick={toggleJoinUrl} className="lija_button lija_toggle_join_url" title="Invite a friend to play with you">Play with a friend</a>
            {isJoinVisible &&
              <div className="lija_join_url">
                <p>To invite someone to play, give this url:</p>
                <span><a href={`/game/${player.game.hash}`}></a></span>
                <a href={`/ai/${player.getFullHash()}`} className="lija_button" title="Challenge the artificial intelligence">Play with the machine</a>
                <a onClick={handlePlayWithAnybody} className="lija_button" title="Pick a random human opponent">Play with anybody</a>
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

