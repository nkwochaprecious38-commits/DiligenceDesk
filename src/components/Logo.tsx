import Image from 'next/image';
import Link from 'next/link';
// Uses the supplied DiligenceDesk logo (mark + wordmark). `dark` = variant for dark backgrounds.
export function Logo({ dark = true, size = 30, word = true }: { dark?: boolean; size?: number; word?: boolean }) {
  return (
    <Link href="/" aria-label="DiligenceDesk home" className="inline-flex items-center gap-2">
      <Image src={dark ? '/logo-mark-dark.png' : '/logo-mark.png'} alt="" width={Math.round(size * 0.864)} height={size} priority />
      {word && (
        <Image src={dark ? '/logo-word-dark.png' : '/logo-word.png'} alt="DiligenceDesk" width={Math.round(size * 0.52 * 5.9)} height={Math.round(size * 0.52)} priority style={{ height: size * 0.52, width: 'auto' }} />
      )}
    </Link>
  );
}
