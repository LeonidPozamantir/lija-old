import { NextResponse } from "next/server";

export async function POST(request: Request) {

    return NextResponse.json({ player: {hash: 'abcdefjihg', previousHash: 'klmnopqrst'}});
}