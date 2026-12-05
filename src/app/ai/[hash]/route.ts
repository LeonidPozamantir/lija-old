import { NextResponse } from "next/server";


// TODO: dummy route
export async function GET(request: Request, {
  params
}: {
  params: Promise<{ hash: string }>
}) {
    return NextResponse.redirect(new URL(`/player/${(await params).hash}`, request.url));
}