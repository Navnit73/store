import Image from "next/image";

const SIZES = {
  sm: "size-10 rounded-[10px] text-base",
  md: "size-14 rounded-[14px] text-xl",
  lg: "size-20 rounded-[20px] text-3xl sm:size-24 sm:rounded-[24px] sm:text-4xl",
} as const;

/** The app's icon, or a black monogram tile with a lime initial when the app has none yet. */
export function AppIcon({ name, icon, size = "md" }: { name: string; icon: string | null; size?: keyof typeof SIZES }) {
  const px = size === "sm" ? 40 : size === "md" ? 56 : 96;
  if (icon) {
    return (
      <Image
        src={icon}
        alt={`${name} app icon`}
        width={px}
        height={px}
        className={`${SIZES[size]} shrink-0 object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={`${SIZES[size]} relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-black font-bold tracking-tight text-lime-600 [--dot:oklch(100%_0_0/0.1)]`}
    >
      <span className="bg-dots absolute inset-0" />
      <span className="relative">{name.charAt(0).toUpperCase()}</span>
    </span>
  );
}
