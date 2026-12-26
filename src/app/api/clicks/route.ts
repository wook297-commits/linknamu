import { connection, NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

// 모든 링크의 현재 클릭 수를 한 번에 반환합니다. 기록이 없는 링크는 0입니다.
export async function GET() {
  // 빌드 시점에 미리 렌더링되어 값이 고정되지 않도록 요청 시점까지 기다립니다.
  await connection();

  try {
    const db = await getDb();
    const docs = await db
      .collection("clicks")
      .find({ linkId: { $in: links.map((link) => link.id) } })
      .toArray();

    const counts: Record<string, number> = Object.fromEntries(
      links.map((link) => [link.id, 0]),
    );
    for (const doc of docs) {
      if (typeof doc.linkId === "string") {
        counts[doc.linkId] = typeof doc.count === "number" ? doc.count : 0;
      }
    }

    return NextResponse.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "클릭 수를 가져오지 못했습니다." }, { status: 500 });
  }
}
