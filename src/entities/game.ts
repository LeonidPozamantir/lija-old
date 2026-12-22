import Board from "./board";
import Piece from "./piece";
import Player from "./player";
import CloneContext from "./cloneContext";
import Room from "./room";

export default class Game {

    private _status: number = Game.CREATED;
    private _hash: string;
    private _isStarted: boolean = false;
    private _isFinished: boolean = false;
    private _players: { [color: string]: Player } = {};
    private _creator?: Player;
    private _turns: number = 0;
    private _board?: Board;
    private _room?: Room;

    private _updatedAt: number;
    
    static CREATED = 10;
    static STARTED = 20;
    static MATE = 30;
    static RESIGN = 31;
    static STALEMATE = 32;
    static TIMEOUT = 33;

    constructor() {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789_';
        this._hash = Array.from(
            { length: 6 },
            () => chars[Math.floor(Math.random() * chars.length)]
        ).join('');

        this._updatedAt = Date.now();
    }

    public clone(context: CloneContext): Game {
        const existing = context.get(this);
        if (existing) return existing;

        const clone = Object.assign(Object.create(Object.getPrototypeOf(this)) as Game, this);
        context.set(this, clone);
        clone._players = Object.fromEntries(
            Object.entries(this._players).map(([color, player]) => [color, player.clone(context)])
        );
        clone._creator = this._creator?.clone(context);
        clone._board = this._board?.clone(context);
        clone._room = this._room?.clone(context);
        return clone;
    }

    get status(): number {
        return this._status;
    }

    public getStatusMessage(): string {
        switch (this._status) {
            case Game.MATE: return 'Checkmate';
            case Game.RESIGN: return this.getWinner()?.getOpponent()?.color + ' resigned';
            case Game.STALEMATE: return '';
            case Game.TIMEOUT: return this.getWinner()?.getOpponent()?.color + ' left the game';
            default: return '';
        }
    }

    set status(status: number) {
        this._status = status;
    }

    get board(): Board {
        if (!this._board) {
            this._board = new Board(this);
        }
        return this._board;
    }
    
    set board(board: Board) {
        this._board = board;
    }

    get isStarted(): boolean {
        return this._isStarted;
    }

    set isStarted(isStarted: boolean) {
        this._isStarted = isStarted;
    }

    get isFinished(): boolean {
        return this._isFinished;
    }

    set isFinished(isFinished: boolean) {
        this._isFinished = isFinished;
    }

    public getIsTimeOut() {
        return this._status === Game.TIMEOUT;
    }
    
    set players(players: { [color: string]: Player }) {
        this._players = players;
    }

    get players(): { [color: string]: Player } {
        return this._players;
    }
    
    get room(): Room {
        if (!this._room) {
            this._room = new Room();
        }
        return this._room;
    }

    get updatedAt() {
        return this._updatedAt;
    }

    set updatedAt(updatedAt: number) {
        this._updatedAt = updatedAt;
    }

    public getPlayer(color: string): Player | undefined {
        return this._players[color];
    }

    public getPlayerByHash(hash: string): Player | undefined {
        if (this.getPlayer('white')?.hash === hash) return this.getPlayer('white');
        return this.getPlayer('black');
    }

    public getTurnPlayer(): Player | undefined {
        if (this._turns % 2 === 0) {
            return this.getPlayer('white');
        }
        return this.getPlayer('black');
    }

    get creator(): Player | undefined {
        return this._creator;
    }

    public getInvited(): Player | undefined {
        if (!this._creator) return undefined;
        if (this.creator?.isWhite()) return this.getPlayer('black');
        return this.getPlayer('white');
    }

    set creator(creator: Player | undefined) {
        this._creator = creator;
    }

    public getWinner(): Player | undefined {
        if (this.getPlayer('white')?.isWinner) return this.getPlayer('white');
        if (this.getPlayer('black')?.isWinner) return this.getPlayer('black');
    }

    get hash(): string {
        return this._hash;
    }

    get turns(): number {
        return this._turns;
    }

    public getPieces(): Piece[] {
        return [...this.getPlayer('white')?.pieces || [], ...this.getPlayer('black')?.pieces || []];
    }

}
