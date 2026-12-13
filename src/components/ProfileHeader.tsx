import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, bio, avatarUrl }: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-600 text-4xl font-bold text-white"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-4 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-neutral-600 dark:text-neutral-400">{bio}</p>
    </header>
  );
}
