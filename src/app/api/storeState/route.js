import { NextResponse } from "next/server";
import { getStoreStatus } from "@/lib/hours";

// Sem isto o Next gera a resposta uma única vez, no build.
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ isStoreOpen: getStoreStatus() });
}
