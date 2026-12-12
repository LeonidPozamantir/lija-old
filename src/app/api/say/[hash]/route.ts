import { getGame } from "@/lib/dummy-server";
import { NextResponse } from "next/server";


export async function POST(request: Request, {
  params
}: {
  params: Promise<{ hash: string }>
}) {
    const { hash } = await params;
    return NextResponse.json([
      ['white', 'dummy message1'],
      ['black', 'dummy message2']
    ]);
}