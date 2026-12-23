import Link from 'next/link';

interface BrandMarkProps {
  inverted?: boolean;
  href?: string;
}

export function BrandMark({ inverted = false, href = '/' }: BrandMarkProps) {
  const inner = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-[10px] ${
          inverted ? 'bg-white text-[#6538D4]' : 'bg-[#6538D4] text-white'
        } shadow-sm`}
      >
        <span className="font-display text-xl leading-none tracking-tight">V</span>
        <span
          className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${
            inverted ? 'bg-[#6538D4]' : 'bg-[#BBD7FF]'
          }`}
        />
      </span>
      <span
        className={`font-display text-xl tracking-tight ${
          inverted ? 'text-white' : 'text-[#171827]'
        }`}
      >
        Vektor
      </span>
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="inline-flex items-center shrink-0 focus:outline-none">
      {inner}
    </Link>
  );
}
