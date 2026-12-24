import { NextResponse } from "next/server";


export async function POST(request: Request, {
  params
}: {
  params: Promise<{ hash: string }>
}) {
    const { hash } = await params;
    return NextResponse.json({
      time: new Date().valueOf(),
      events: [
        {
          type: 'message',
          message: ['white', 'dummy message1'],
        },
        {
          type: 'message',
          message: ['black', 'dummy message2'],
        },
        {
          type: 'message',
          message: ['system', 'dummy message3'],
        }
      ]
    });
}