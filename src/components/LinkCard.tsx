"use client";

import type { LinkItem } from "@/lib/types";

export default function LinkCard({ link }: { link: LinkItem }) {
  function handleClick() {
    // 페이지 이동을 막지 않고 클릭만 기록합니다. keepalive로 이동 중에도 전송됩니다.
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: link.id }),
      keepalive: true,
    }).catch(() => {
      // 집계 실패는 사용자 경험에 영향을 주지 않도록 무시합니다.
    });
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="block w-full rounded-2xl border border-white/70 bg-white/45 px-6 py-4 text-center font-medium text-stone-800 shadow-lg shadow-orange-900/5 backdrop-blur-xl transition duration-300 hover:bg-white/60 hover:shadow-xl hover:shadow-orange-900/10 active:scale-[0.99]"
    >
      {link.title}
    </a>
  );
}
