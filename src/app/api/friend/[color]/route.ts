import { NextResponse } from "next/server";

export async function POST(request: Request, {
  params
}: {
  params: Promise<{ color: string }>
}) {
    const { color } = await params;
    return NextResponse.json({hash: color === 'white' ? 'abcdefghij' : 'abcdefjihg'});
}