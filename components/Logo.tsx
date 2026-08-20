import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  href?: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function Logo({
  href,
  width = 34,
  height = 34,
  className = "",
}: LogoProps) {
  const content = (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Icon */}
      <Image
        src="/logo.png"
        alt="Future Mind Agency"
        width={width}
        height={height}
        priority
        className="h-8 w-8 shrink-0 object-contain sm:h-8.5 sm:w-8.5"
      />

      {/* Brand Text */}
      <div className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">
          FUTURE MIND
        </span>
        <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-blue-600">
          AGENCY
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}