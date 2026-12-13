import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = { links: LinkItem[]; counts?: Record<string, number> };

export default function LinkList({ links, counts }: Props) {
  return (
    <ul className="grid w-full grid-cols-4 gap-2.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} count={counts ? (counts[link.id] ?? 0) : undefined} />
        </li>
      ))}
    </ul>
  );
}
