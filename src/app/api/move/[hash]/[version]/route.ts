import { NextResponse } from "next/server";

export async function POST(request: Request) {

    return NextResponse.json({
        o: true,
        v: 4,
        e: [
            {
                type: 'move',
                from: 'g2',
                to: 'g4'
            },
            {
                type: 'promotion',
                key: 'h2',
                toPiece: 'queen'
            },
            {
                type: 'enpassant',
                killed: 'f7'
            },
            {
                type: 'check',
                key: 'e8'
            },
            {
                type: 'possible_moves',
                possibleMoves: [
                    ['a7', ['a6', 'a5']],
                    ['h7', ['h6', 'h5']]
                ],
            }
        ]
    });
}