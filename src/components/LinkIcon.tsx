import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLink, FaPenNib, FaYoutube } from "react-icons/fa6";

// 링크 id → 아이콘 (새 링크를 추가하면 여기에도 등록, 없으면 기본 링크 아이콘)
const icons: Record<string, IconType> = {
  blog: FaPenNib,
  github: FaGithub,
  instagram: FaInstagram,
  youtube: FaYoutube,
};

export default function LinkIcon({ id }: { id: string }) {
  const Icon = icons[id] ?? FaLink;
  return <Icon aria-hidden className="h-5 w-5 shrink-0" />;
}
