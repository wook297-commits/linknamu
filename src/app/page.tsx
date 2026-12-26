import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center gap-14 px-8 py-24">
      <ProfileHeader profile={profile} />
      <LinkList links={links} />
    </main>
  );
}
