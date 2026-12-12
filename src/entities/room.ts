export default class Room {

    private _messages: string[][] = [];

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