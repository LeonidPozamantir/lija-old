import { NextResponse } from "next/server";

export async function POST(request: Request) {

    return NextResponse.json({
        time: new Date().valueOf(),
        events: [
            {
                type: 'resign'
            }
        ]
    });
}