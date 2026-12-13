import type { Profile } from "@/data/profile";

export default function ProfileHeader({
  name,
  bio,
  avatarUrl,
  avatarEmoji,
}: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatarEmoji ? (
        <div
          role="img"
          aria-label={`${name} 프로필 사진`}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-[#FFF0C5] text-6xl dark:bg-gradient-to-br dark:from-[#3a4a33] dark:to-[#1f2a1e] dark:shadow-lg dark:shadow-black/40 dark:ring-4 dark:ring-white/10"
        >
          {avatarEmoji}
        </div>
      ) : avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover dark:ring-4 dark:ring-white/10"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-600 text-4xl font-bold text-white"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-[#223127] dark:text-[#eef2e6]">{name}</h1>
      <p className="mt-2 text-[15px] text-[#5F6E61] dark:text-[#a9b8a0]">{bio}</p>
    </header>
  );
}
