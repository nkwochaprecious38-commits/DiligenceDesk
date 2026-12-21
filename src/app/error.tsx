'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (<div className="theme-dark grid min-h-screen place-items-center px-6 text-center"><div><h1 className="h-lg">Something went wrong</h1><p className="lede mt-3 opacity-70">An unexpected error occurred. Please try again.</p><button className="btn btn-lg mt-8" onClick={reset}>Try again</button></div></div>);
}
