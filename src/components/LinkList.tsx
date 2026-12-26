"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/types";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모든 링크가 0으로 표시됩니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Record<string, number> }) => {
        if (cancelled) return;
        // 응답 전에 이미 받은 최신 값(클릭 응답)은 덮어쓰지 않습니다.
        setCounts((prev) => ({ ...data.counts, ...prev }));
      })
      .catch(() => {
        // 조회 실패 시 0으로 유지합니다.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(linkId: string) {
    // 화면에는 먼저 +1을 반영하고, 서버가 돌려준 실제 값으로 맞춥니다.
    setCounts((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));

    // 페이지 이동을 막지 않고 클릭만 기록합니다. keepalive로 이동 중에도 전송됩니다.
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { count: number }) => {
        setCounts((prev) => ({ ...prev, [linkId]: data.count }));
      })
      .catch(() => {
        // 집계 실패는 사용자 경험에 영향을 주지 않도록 무시합니다.
      });
  }

  return (
    <section className="flex w-full flex-col gap-5">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          count={counts[link.id] ?? 0}
          onClick={handleClick}
        />
      ))}
    </section>
  );
}
