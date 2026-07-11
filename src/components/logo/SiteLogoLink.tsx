import Image from "next/image";
import Link from "next/link";
export default function SiteLogoLink() {
  return (
    <Link
      href="/"
      className="flex min-h-11 flex-row items-center rounded-lg px-1 transition-colors hover:bg-primary-soft/70"
    >
      <div className="flex items-center pr-2">
        <Image
          src="/image/logo/prof-cat.svg"
          alt="サイトアイコン画像"
          width={123.62683}
          height={80.06085}
          priority={true}
          loading="eager"
          className="h-7 w-auto"
        />
      </div>
      <span className="font-medium text-foreground text-xl tracking-[0.03em]">rixia.dev</span>
    </Link>
  );
}
