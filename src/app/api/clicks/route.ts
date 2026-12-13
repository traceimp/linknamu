import { NextResponse } from "next/server";
import { getClickCounts } from "@/lib/clicks";

// 항상 최신 클릭 수를 반환 (캐시 금지)
export const dynamic = "force-dynamic";

export async function GET() {
  const counts = await getClickCounts();
  return NextResponse.json(counts);
}
