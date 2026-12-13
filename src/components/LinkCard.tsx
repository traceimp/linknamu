"use client";

import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

type Props = LinkItem & { count?: number };

export default function LinkCard({ id, title, url, count }: Props) {
  // 이동을 막지 않도록 keepalive 로 백그라운드 전송
  const record = () => {
    fetch(`/api/click/${id}`, { method: "POST", keepalive: true }).catch(
      () => {},
    );
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={record}
      onAuxClick={record}
      className="flex w-full items-center justify-between rounded-2xl border border-neutral-300 px-5 py-4 font-medium transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md dark:border-neutral-700 dark:hover:border-emerald-400"
    >
      <span className="flex items-center gap-3">
        <LinkIcon id={id} />
        {title}
      </span>
      {count !== undefined && (
        <span className="text-sm font-normal text-neutral-500 dark:text-neutral-400">
          {count.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
