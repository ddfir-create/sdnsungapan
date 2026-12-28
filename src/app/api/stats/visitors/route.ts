import { NextResponse } from "next/server";
import { getVisitorStats, recordVisitorHit } from "@/lib/visitor-stats";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId") ?? undefined;
  const stats = await getVisitorStats(sessionId);
  return NextResponse.json(stats);
}

export async function POST(request: Request) {
  let sessionId: string | undefined;
  try {
    const body = (await request.json()) as { sessionId?: string };
    sessionId = body.sessionId;
  } catch {
    // Abaikan jika body kosong
  }

  const stats = await recordVisitorHit(sessionId);
  return NextResponse.json(stats);
}
