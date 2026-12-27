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

  const isStarted = player?.game.isStarted || false;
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
    syncSuccess(data);
  });

  const [lijaData, setLijaData] = useState({
    game: {
      started: isStarted,
      finished: isFinished,
    },
    player: {
      color: player?.color,
      code: 'not implemented yet',
      version: 0
    },
    possibleMoves: new Map([
      ['c6', ['b4', 'd4']], // TODO: dummy
      ['b7', ['b2', 'b1']]
    ]),
    opponent: {
      connected: true
    }
  });

  const toggleJoinUrl = () => {
    if (isStarted) return;
    setJoinVisible(x => !x);
  };

  const sendMoveRequest = async (moveData: MoveData) => {
    syncUrl<MoveData>(`/api/move/${player?.getFullHash()}/${lijaData.player.version}`, () => {
      if (player?.getOpponent()?.isAi) {
        setTimeout(() => syncUrl(`/api/sync/${player?.getFullHash()}/${lijaData.player.version}`, null, {}), 1500); // TODO
      }
    }, moveData);
  };

  const doResign = async () => {
    syncUrl(`/api/resign/${player?.getFullHash()}/${lijaData.player.version}`, null, {});
  };

  const forceResignation = async () => {
    syncUrl(`/api/force_resign/${player?.getFullHash()}`, null, {});
  };

  const changeAiLevel = (level: number) => {
    api.post(`/api/ai_level/${player?.getFullHash()}`, { level });
  }

  const syncUrl = async <T,>(url: string, callback: (() => void) | null, postData: T) => {
    const data = (await api.post<SyncReturnData>(`/api/move/${player?.getFullHash()}/${lijaData.player.version}`, { data: postData })).data;
    if (lijaData.game.started) setLijaData({ ...lijaData, opponent: { connected: data.o } });
    if (data.v && data.v !== lijaData.player.version) {
      setLijaData({ ...lijaData, player: { ...lijaData.player, version: data.v } });
      applyEvents(data.e);
    }
    if (callback) callback();
  };

  const applyEvents = (events: EventData[]) => {
    // apply and overwrite possible_moves
    const possibleMoveEvent = events.find(event => event.type === 'possible_moves');
    if (possibleMoveEvent) {
      setLijaData({ ...lijaData, possibleMoves: new Map(possibleMoveEvent.possibleMoves) });
      indicateTurn();
    }
    const messageEvent = events.find(event => event.type === 'message');
    if (messageEvent) {
      addMessage(messageEvent.message);
    }

    // move first
    const moveEvent = events.find(event => event.type === 'move');
    if (moveEvent) {
      movePiece(moveEvent.from!, moveEvent.to!);
      events = events.filter(event => event !== moveEvent);
    }

    for (const event of events) {
      switch (event.type) {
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
        default:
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



  const handlePlayWithAnybody = async (e) => {
    const data = (await api.post<{ hash?: string }>(`/api/anybody/${player?.getFullHash()}`)).data;
    if (data.hash) router.replace(`/game/${data.hash}`);
    else router.replace('/waitAnybody/');
  };

  type SyncReturnData = {
    o: boolean;
    v: number;
    e: EventData[];
  };

  type EventData = {
    type: string;
    from?: string;
    to?: string;
    key?: string;
    toPiece?: string;
    killed?: string;
    message: string[];
    possibleMoves?: Map<string, string[]>;
  };


  if (!player) return <></>;
  return (
    <div className={`lija_game ${!playerPageFlag ? 'lija_game_not_started' : ''} clearfix lija_player_${player.color} ${isMyTurn ? 'my_turn' : ''}`}>
      <div className="lija_board_wrap">
        <Board player={player} checkSquareKey={checkSquareKey} onMove={sendMoveRequest} movePiece={movePiece} options={lijaData} />
        {!playerPageFlag && <Link href={`/${player.getOpponent()!.color}`} className="lija_exchange" title="Change position"></Link>}
      </div>
      <div className="lija_ground">
        {playerPageFlag
          ?
          <>
            <Cemetery player={player} position="top" />
            <div className="lija_table_wrap">
              {isFinished ? <TableEnd forceResignation={forceResignation} /> : <Table resign={doResign} changeAiLevel={changeAiLevel} forceResignation={forceResignation} />}
            </div>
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

