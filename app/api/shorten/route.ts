import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { url } = await request.json();

  const randomCode = Math.random()
    .toString(36)
    .substring(2, 8);

  return NextResponse.json({
    original: url,
    short: `short.ly/${randomCode}`,
  });
}