import CloneContext from "./cloneContext";

export default class Room {

    private _messages: string[][] = [];

    public clone(context: CloneContext): Room {
        const existing = context.get(this);
        if (existing) return existing;

        const clone = Object.assign(Object.create(Object.getPrototypeOf(this)) as Room, this);
        context.set(this, clone);
        clone._messages = this._messages.map(message => [...message]);
        return clone;
    }

    public get messages(): string[][] {
        return this._messages;
    }

    public set messages(value: string[][]) {
        this._messages = value;
    }

    public addMessage(user: string, message: string): void {
        this._messages.push([user, message]);
    }
}