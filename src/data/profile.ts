import type { LinkItem, Profile } from "@/lib/types";

// 더미 데이터입니다. 실제 내용은 나중에 채웁니다.
export const profile: Profile = {
  name: "GW",
  bio: "세계 최강 바이브코더",
  avatarUrl: "/avatar-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/example" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/example" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
