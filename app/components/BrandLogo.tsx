import Image from "next/image";
import Link from "next/link";

export default function BrandLogo({ prominent = false }: { prominent?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Santiago Valparaíso Transfer — Home"
      className={
        prominent
          ? "inline-flex w-80 max-w-full items-center rounded-2xl bg-white px-4 py-3 shadow-lg sm:w-96 sm:px-5 sm:py-4"
          : "inline-flex w-64 max-w-full items-center sm:w-72"
      }
    >
      <Image
        src="/logo.png?v=2"
        alt="Santiago Valparaíso Transfer"
        width={1400}
        height={228}
        unoptimized
        loading="eager"
        className="block h-auto w-full"
      />
    </Link>
  );
}
