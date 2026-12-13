import Player from "@/entities/player";
import Piece from "@/entities/piece";
import CloneContext from "@/entities/cloneContext";
import Generator from "@/chess/generator";
import { useReducer } from "react";

function clonePlayer(player: Player): { player: Player; context: CloneContext } {
    const context = new CloneContext();
    const clone = player.clone(context);
    clone.game.board.compile();
    return { player: clone, context };
}

function killPiece(state: Player, key: string): Player {
    const piece = state.game.board.getPieceByKey(key);
    if (piece?.getGame() !== state.game || !piece.player.pieces?.includes(piece)) return state;

    return removePieceFromBoard(state, key);
}

function removePieceFromBoard(state: Player, key: string): Player {
    const { player: nextState, context } = clonePlayer(state);
    const board = nextState.game.board;
    const piece = board.getPieceByKey(key);
    if (!piece) return state;
    piece.isDead = true;
    board.compile();
    return nextState;
}

function promotePawn(state: Player, toPiece: string, key: string): Player {
    const promotionType = toPiece.toLowerCase();
    if (!['queen', 'rook', 'bishop', 'knight'].includes(promotionType)) return state;

    const PieceClass = Object.entries(Generator.types).find(
        ([type]) => type.toLowerCase() === promotionType
    )?.[1] as (new (x: number, y: number) => Piece) | undefined;
    const board = state.game.board;
    const pawn = board.getPieceByKey(key);

    if (!PieceClass) {
        return state;
    }

    const { player: nextState, context } = clonePlayer(state);
    const nextBoard = nextState.game.board;
    const nextPawn = context.get(pawn) as Piece | undefined;
    const nextSquare = nextBoard.getSquareByKey(key);

    if (!nextPawn || !nextSquare) return state;

    const owner = nextPawn.player;
    owner.pieces = owner.pieces.filter(piece => piece !== nextPawn);

    const promotedPiece = new PieceClass(nextSquare.x, nextSquare.y);
    promotedPiece.player = owner;
    owner.pieces = [...owner.pieces, promotedPiece];
    nextBoard.compile();

    return nextState;
}

function playerReducer(state: Player | undefined, action: { type: string; payload?: any }): Player | undefined {
    switch (action.type) {
        case 'MOVE_PIECE':
            if (!state) return state;
            const { fromKey, toKey } = action.payload;
            const board = state.game.board;
            const piece = board.getPieceByKey(fromKey);
            const destination = board.getSquareByKey(toKey);

            if (!piece || !destination || fromKey === toKey) {
                return state;
            }

            const capturedPiece = board.getPieceByKey(toKey);
            const { player: nextState, context } = clonePlayer(state);
            const nextBoard = nextState.game.board;
            const nextPiece = context.get(piece) as Piece | undefined;
            if (!nextPiece) return state;
            if (capturedPiece) {
                const nextCapturedPiece = context.get(capturedPiece) as Piece | undefined;
                if (!nextCapturedPiece) return state;
                nextCapturedPiece.isDead = true;
            }
            nextPiece.moveTo(destination.x, destination.y);
            nextBoard.compile();
            return nextState;
        case 'KILL_PIECE': {
            if (!state) return state;
            return killPiece(state, action.payload?.key);
        }
        case 'PROMOTE_PAWN': {
            if (!state) return state;
            const toPiece = action.payload?.toPiece;
            const key = action.payload?.key;
            if (typeof toPiece !== 'string' || typeof key !== 'string') return state;
            return promotePawn(state, toPiece, key);
        }
        case 'SET_PLAYER': {
            return action.payload as Player;
        }
        case 'RESIGN': {
            if (!state) return state;
            const { player: nextState } = clonePlayer(state);
            nextState.game.isFinished = true;
            const opponent = nextState.getOpponent();
            if (opponent) opponent.isWinner = true;
            return nextState;
        }
        case 'SET_MESSAGES': {
            if (!state) return state;
            const { player: nextState } = clonePlayer(state);
            nextState.game.room.messages = action.payload;
            return nextState;
        }
        case 'ADD_MESSAGE': {
            if (!state) return state;
            const { player: nextState } = clonePlayer(state);
            nextState.game.room.messages.push(action.payload);
            return nextState;
        }
        default:
            return state;
    }
}

export function usePlayerReducer(state?: Player | undefined) {
    const [player, dispatch] = useReducer(playerReducer, state);

    const movePiece = (from: string, to: string) => {
        dispatch({ type: 'MOVE_PIECE', payload: { fromKey: from, toKey: to } });
    };

    const killPiece = (key: string) => {
        dispatch({ type: 'KILL_PIECE', payload: { key } });
    };

    const promotePawn = (key: string, toPiece: string) => {
        dispatch({ type: 'PROMOTE_PAWN', payload: { key, toPiece } });
    };

    const setPlayer = (player: Player | undefined) => {
        dispatch({ type: 'SET_PLAYER', payload: player });
    };

    const resign = () => {
        dispatch({ type: 'RESIGN' });
    };

    const setMessages = (messages: string[][]) => {
        dispatch({ type: 'SET_MESSAGES', payload: messages });
    }

    const addMessage = (message: string[]) => {
        dispatch({ type: 'ADD_MESSAGE', payload: message });
    }

    return {
        player,
        actions: {
            movePiece,
            killPiece,
            promotePawn,
            setPlayer,
            resign,
            setMessages,
            addMessage
        }
    };
}
