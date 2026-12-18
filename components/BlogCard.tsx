import type { Blog } from '@/types';
import Link from 'next/link';
import { LuArrowRight, LuCalendar, LuClock } from 'react-icons/lu';
import { formatDate, truncateText } from '@/lib/utils';
import CoverImage from './CoverImage';

interface BlogCardProps {
  blog: Blog;
  /** Larger horizontal layout for a lead story */
  featured?: boolean;
}

export default function BlogCard({ blog, featured = false }: BlogCardProps) {
  const href = `/blog/${blog.slug}`;

  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/10 dark:border-white/10 dark:bg-ink-900 dark:hover:border-brand-500/40 ${
        featured ? 'flex-col lg:flex-row' : 'flex-col'
      }`}
    >
      {/* Cover */}
      <div
        className={`relative shrink-0 overflow-hidden bg-ink-900 ${
          featured ? 'aspect-[16/9] lg:aspect-auto lg:w-3/5' : 'aspect-[16/9]'
        }`}
      >
        <CoverImage src={blog.coverImage} title={blog.title} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" />
      </div>

      {/* Body */}
      <div className={`flex flex-grow flex-col ${featured ? 'p-6 sm:p-8 lg:justify-center' : 'p-6'}`}>
        <div className="relative z-10 mb-3 flex flex-wrap gap-2">
          {blog.tags.slice(0, 2).map((tag) => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-500 hover:text-white dark:bg-brand-500/10 dark:text-brand-300 dark:hover:bg-brand-500 dark:hover:text-white"
            >
              {tag}
            </Link>
          ))}
          {blog.tags.length > 2 && (
            <span className="px-1 py-1 text-xs font-semibold text-slate-400">+{blog.tags.length - 2}</span>
          )}
        </div>

        <h3
          className={`font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 ${
            featured ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {/* Stretched link: the whole card is clickable */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {blog.title}
          </Link>
        </h3>

        <p className={`mt-2 flex-grow text-slate-600 dark:text-slate-400 ${featured ? 'text-base' : 'text-sm'}`}>
          {truncateText(blog.description || '', featured ? 200 : 120)}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <LuCalendar aria-hidden className="h-3.5 w-3.5" />
              {formatDate(blog.date)}
            </span>
            {blog.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <LuClock aria-hidden className="h-3.5 w-3.5" />
                {blog.readTime} min
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 font-bold text-brand-600 dark:text-brand-400">
            Read
            <LuArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
