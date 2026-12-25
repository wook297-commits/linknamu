import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

// 등록된 링크 id만 집계합니다.
const validIds = new Set(links.map((link) => link.id));

export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    // 증가 후의 문서를 받아 최신 클릭 수를 클라이언트에 돌려줍니다.
    const doc = await db.collection("clicks").findOneAndUpdate(
      { linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true, returnDocument: "after" },
    );
    const count = typeof doc?.count === "number" ? doc.count : 0;
    return NextResponse.json({ ok: true, count });
  } catch (error) {
    console.error("클릭 집계 실패:", error);
    return NextResponse.json({ error: "집계에 실패했습니다." }, { status: 500 });
  }
}
