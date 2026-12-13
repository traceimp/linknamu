"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = { links: LinkItem[] };

export default function LinkList({ links }: Props) {
  // 데이터를 받기 전에는 비어 있고, 각 카드는 0회로 표시된다
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: Record<string, number>) => {
        if (!cancelled) setCounts(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // 클릭 즉시 화면의 숫자도 1 올린다 (서버 저장은 LinkCard 에서 전송)
  const bump = (id: string) =>
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  return (
    <ul className="grid w-full grid-cols-4 gap-2.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} count={counts[link.id] ?? 0} onVisit={bump} />
        </li>
      ))}
    </ul>
  );
}
