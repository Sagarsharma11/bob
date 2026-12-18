import Container from '@/components/Container';
import ContentRenderer from '@/components/ContentRenderer';
import BlogCard from '@/components/BlogCard';
import ShareButtons from '@/components/ShareButtons';
import TableOfContents, { type TocItem } from '@/components/TableOfContents';
import { getBlogBySlug, getRelatedBlogs, getAllBlogs } from '@/lib/blogUtils';
import { formatDate, headingId, splitNumbered } from '@/lib/utils';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CricketBall, Stumps } from '@/components/CricketArt';
import { LuArrowLeft, LuCalendar, LuChevronRight, LuClock } from 'react-icons/lu';

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const blogs = getAllBlogs();
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export function generateMetadata({ params }: BlogDetailPageProps): Metadata {
  const blog = getBlogBySlug(params.slug);

  if (!blog) {
    return {
      title: 'Blog Not Found',
      description: 'The blog post you are looking for does not exist.',
    };
  }

  return {
    title: blog.title,
    description: blog.description || blog.title,
    keywords: blog.tags,
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const blog = getBlogBySlug(params.slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = getRelatedBlogs(params.slug, 3);

  // A table of contents helps on long, sectioned posts
  const toc: TocItem[] = blog.content
    .filter((b) => b.type === 'heading' && b.value)
    .map((b) => ({ id: headingId(b.value!), ...splitNumbered(b.value!) }));
  const showToc = toc.length >= 4;

  return (
    <div>
      {/* Header */}
      <header className="hero-band">
        <Stumps className="absolute bottom-0 right-[6%] hidden h-48 w-32 text-white/[0.07] lg:block" />
        <div className="boundary-rope absolute inset-x-0 bottom-0 h-1 opacity-30" aria-hidden />
        <Container>
          <div className="max-w-4xl py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-400 animate-fade-up">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <LuChevronRight aria-hidden className="h-3.5 w-3.5" />
              <Link href="/blog" className="transition-colors hover:text-white">
                Blogs
              </Link>
            </nav>

            <div className="mt-6 flex flex-wrap gap-2 animate-fade-up [animation-delay:40ms]">
              {blog.tags.slice(0, 3).map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-brand-400/30 bg-brand-500/10 px-3 py-1 text-xs font-bold text-brand-300 transition-colors hover:bg-brand-500 hover:text-white"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white animate-fade-up [animation-delay:80ms] sm:text-5xl md:text-[56px]">
              {blog.title}
            </h1>

            {blog.description && (
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300 animate-fade-up [animation-delay:120ms] sm:text-xl">
                {blog.description}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300 animate-fade-up [animation-delay:160ms]">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                  {initials(blog.author)}
                </span>
                <span className="font-semibold text-white">{blog.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuCalendar aria-hidden className="h-4 w-4 text-brand-400" />
                {formatDate(blog.date)}
              </span>
              {blog.readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <LuClock aria-hidden className="h-4 w-4 text-brand-400" />
                  {blog.readTime} min read
                </span>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* Body */}
      <section className="py-12 sm:py-16">
        <Container>
          <div
            className={
              showToc
                ? 'grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14'
                : 'mx-auto max-w-3xl'
            }
          >
            <article className="min-w-0">
              {showToc && (
                <div className="mb-10 lg:hidden">
                  <TableOfContents items={toc} />
                </div>
              )}

              {blog.coverImage && blog.coverImageInsideBlog && (
                <img
                  src={blog.coverImage}
                  alt=""
                  className="mb-10 max-h-[520px] w-full rounded-2xl object-cover shadow-lg"
                />
              )}

              <ContentRenderer content={blog.content} />

              {/* Post footer */}
              <div className="card mt-14 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 font-bold text-white">
                    {initials(blog.author)}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Written by</p>
                    <p className="text-lg font-bold text-ink-900 dark:text-white">{blog.author}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{formatDate(blog.date)}</p>
                  </div>
                </div>
                <ShareButtons title={blog.title} slug={blog.slug} />
              </div>

              <Link
                href="/blog"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
              >
                <LuArrowLeft aria-hidden className="h-4 w-4" />
                Back to all blogs
              </Link>
            </article>

            {showToc && (
              <aside className="hidden lg:block">
                <div className="sticky top-28 space-y-6">
                  <TableOfContents items={toc} />
                  <div className="card p-5">
                    <ShareButtons title={blog.title} slug={blog.slug} />
                  </div>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </section>

      {/* Related */}
      {relatedBlogs.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16 dark:border-white/10 dark:bg-ink-900/40">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">
                  <CricketBall className="h-3.5 w-3.5" />
                  Keep reading
                </p>
                <h2 className="section-title mt-2">Related articles</h2>
              </div>
              <Link href="/blog" className="btn-outline hidden sm:inline-flex">
                All blogs
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {relatedBlogs.map((relatedBlog) => (
                <BlogCard key={relatedBlog.id} blog={relatedBlog} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
