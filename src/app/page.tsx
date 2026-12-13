import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-8">
      <div className="flex w-full flex-col items-center gap-9 main-card rounded-[2.25rem] border px-6 py-8">
        <div className="flex w-full justify-end">
          <ThemeToggle />
        </div>
        <ProfileHeader {...profile} />
        <LinkList links={links} />
      </div>
    </main>
  );
}
