import type { LinkItem, Profile } from "@/lib/types";

// 더미 데이터입니다. 실제 내용은 나중에 채웁니다.
export const profile: Profile = {
  name: "GW",
  bio: "분석 리더 | 요즘에는 AX 활용에 관심이 많아요",
  avatarUrl: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "😊 깃허브", url: "https://github.com/wook297-commits/" },
  { id: "blog", title: "✒️ 블로그", url: "https://blog.naver.com/wook2971" },
  { id: "email", title: "📧 이메일", url: "mailto:wook297@gmail.com" },
  { id: "instagram", title: "🌠 인스타그램", url: "https://www.instagram.com/wook297" },
];
