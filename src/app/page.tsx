import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import { isDbConfigured } from "@/lib/mongodb";

// 클릭 수는 매 요청마다 최신 값을 보여준다
export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = isDbConfigured() ? await getClickCounts() : undefined;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-8">
      <div className="flex w-full flex-col items-center gap-9 main-card rounded-[2.25rem] border px-6 py-8">
        <div className="flex w-full justify-end">
          <ThemeToggle />
        </div>
        <ProfileHeader {...profile} />
        <LinkList links={links} counts={counts} />
      </div>
    </main>
  );
}
