import type { Profile } from "@/lib/types";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={profile.avatarUrl}
        alt={`${profile.name} 프로필 사진`}
        className="h-36 w-36 rounded-full object-cover ring-2 ring-zinc-200"
      />
      <h1 className="text-xl font-semibold text-zinc-900">{profile.name}</h1>
      <p className="text-sm text-zinc-600">{profile.bio}</p>
    </header>
  );
}
