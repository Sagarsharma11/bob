import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';

export default function NotFound() {
  return (
    <div className="hero-band flex min-h-[70vh] items-center justify-center px-4">
      <div className="text-center">
        <p className="font-display text-[120px] leading-none text-brand-500 sm:text-[160px]">404</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Clean bowled! This post is not here.</h1>
        <p className="mt-3 text-slate-300">It may have moved, or the link has a typo.</p>
        <Link href="/blog" className="btn-primary mt-8">
          <LuArrowLeft aria-hidden className="h-4 w-4" />
          Back to blogs
        </Link>
      </div>
    </div>
  );
}
