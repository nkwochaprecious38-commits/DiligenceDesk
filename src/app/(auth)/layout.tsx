import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { HeroArt } from '@/components/art';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-dark relative grid min-h-screen place-items-center overflow-hidden px-5 py-24">
      <div className="absolute inset-0 opacity-60"><HeroArt /></div>
      <div className="absolute inset-x-0 top-0 z-10 flex h-16 items-center justify-between px-[var(--gutter)]"><Logo size={36} /><Link href="/" className="text-sm opacity-80 hover:opacity-100">← Back to site</Link></div>
      <div className="relative z-10 w-full max-w-[26rem] rounded-xl border p-7 backdrop-blur" style={{ background: 'rgba(14,11,11,.88)', borderColor: '#262220' }}>{children}</div>
    </div>
  );
}
