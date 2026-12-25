import type { Profile } from "@/lib/types";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center gap-4 text-center">
      <div className="relative">
        {/* 뒤쪽 은은한 그림자로 사진이 떠 있는 입체감을 줍니다. */}
        <div className="absolute inset-0 translate-y-3 scale-95 rounded-full bg-orange-300/40 blur-2xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.avatarUrl}
          alt={`${profile.name} 프로필 사진`}
          className="relative h-[150px] w-[150px] rounded-full object-cover ring-4 ring-white/90 shadow-xl shadow-orange-900/15"
        />
      </div>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-stone-800">{profile.name}</h1>
      <p className="text-sm leading-relaxed text-stone-500">{profile.bio}</p>
    </header>
  );
}
