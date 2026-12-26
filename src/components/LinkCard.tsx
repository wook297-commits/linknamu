import type { LinkItem } from "@/lib/types";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onClick: (linkId: string) => void;
};

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick(link.id)}
      className="relative block w-full rounded-2xl border border-white/70 bg-white/45 px-6 py-4 text-center font-medium text-stone-800 shadow-lg shadow-orange-900/5 backdrop-blur-xl transition duration-300 hover:bg-white/60 hover:shadow-xl hover:shadow-orange-900/10 active:scale-[0.99]"
    >
      {link.title}
      <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-500">
        {count}회
      </span>
    </a>
  );
}
