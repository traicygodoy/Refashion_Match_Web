import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  asLink?: boolean;
}

// Display widths — height is auto (preserves 1536×1024 native ratio)
const WIDTH = { sm: 140, md: 200, lg: 220 } as const;

export function Logo({ className, size = 'md', href = '/', asLink = true }: LogoProps) {
  const w = WIDTH[size];

  const inner = (
    <div className={cn('flex-shrink-0', className)}>
      <Image
        src="/logo.png"
        alt="REfashion Match"
        width={1536}
        height={1024}
        priority
        style={{ width: w, height: 'auto', display: 'block' }}
      />
    </div>
  );

  if (asLink) {
    return <Link href={href} className="inline-flex items-center">{inner}</Link>;
  }

  return inner;
}
