"use client";

import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

type Props = LinkItem & { count: number; onVisit: (id: string) => void };

export default function LinkCard({ id, title, url, count, onVisit }: Props) {
  // 이동을 막지 않도록 keepalive 로 백그라운드 전송
  const record = () => {
    fetch(`/api/click/${id}`, { method: "POST", keepalive: true }).catch(
      () => {},
    );
    onVisit(id);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={record}
      onAuxClick={record}
      className="flex h-full w-full flex-col items-center gap-2 rounded-2xl border border-white bg-white/85 px-1 py-4 text-center text-xs font-medium shadow-sm shadow-green-950/5 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-green-950/10 dark:border-white/10 dark:bg-white/5 dark:shadow-black/20 dark:hover:bg-white/10"
    >
      <LinkIcon id={id} />
      <span className="max-w-full truncate">{title}</span>
      <span className="text-[11px] font-normal text-[#7d8b75] dark:text-[#a9b8a0]">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
