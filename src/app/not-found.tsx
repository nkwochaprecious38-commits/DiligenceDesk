import Link from 'next/link';
export default function NotFound() {
  return (<div className="theme-dark grid min-h-screen place-items-center px-6 text-center"><div><p className="eyebrow">404</p><h1 className="h-xl mt-3">Page not found</h1><p className="lede mt-4 opacity-70">The page you are looking for does not exist or has moved.</p><div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn btn-lg">Go home</Link><Link href="/app" className="btn btn-lg btn-ghost">Dashboard</Link></div></div></div>);
}
