import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";

export async function POST(
  _req: Request,
  { params }: { params: { id: string } },
) {
  // 등록된 링크 id만 허용 (임의 문서 생성 방지)
  if (!links.some((l) => l.id === params.id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 404 });
  }
  try {
    const ok = await incrementClick(params.id);
    // DB 미연결(ok=false)은 오류가 아니라 "집계 비활성화" 상태
    return NextResponse.json({ ok, disabled: !ok });
  } catch (e) {
    console.error("클릭 기록 실패", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
