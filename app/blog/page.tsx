'use client';

import { useState, useMemo } from 'react';
import Container from '@/components/Container';
import BlogCard from '@/components/BlogCard';
import BlogFilter from '@/components/BlogFilter';
import Pagination from '@/components/Pagination';
import PageHeader from '@/components/PageHeader';
import { LuSearchX } from 'react-icons/lu';
import { getAllBlogs, searchBlogs, paginateBlogs } from '@/lib/blogUtils';
import type { Blog } from '@/types';

const BLOGS_PER_PAGE = 6;

export default function BlogListPage({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const [searchQuery, setSearchQuery] = useState(searchParams.search || '');
  const [selectedTag, setSelectedTag] = useState<string | null>(
    searchParams.tag || null
  );
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.page || '1', 10)
  );

  // Filter and search logic
  const filteredBlogs = useMemo(() => {
    let result: Blog[] = getAllBlogs();

    if (searchQuery) {
      result = searchBlogs(searchQuery);
    }

    if (selectedTag) {
      result = result.filter((blog) => blog.tags.includes(selectedTag));
    }

    return result;
  }, [searchQuery, selectedTag]);

  // Pagination
  const { data: paginatedBlogs, pages: totalPages } = paginateBlogs(
    filteredBlogs,
    currentPage,
    BLOGS_PER_PAGE
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleTagFilter = (tag: string | null) => {
    setSelectedTag(tag);
    setCurrentPage(1);
  };

  return (
    <div>
      <PageHeader
        eyebrow="The Dressing Room"
        title="Stories from the ground"
        description="Match reports, stats, team news and everything else from our weekends on the field."
      />

      <section className="py-12">
        <Container>
          <div className="-mt-20 relative z-10">
            <BlogFilter
              onSearch={handleSearch}
              onTagFilter={handleTagFilter}
              initialQuery={searchQuery}
              initialTag={selectedTag}
            />
          </div>

          <p className="mb-6 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
            Showing <span className="font-bold text-ink-900 dark:text-white">{filteredBlogs.length}</span> article
            {filteredBlogs.length !== 1 ? 's' : ''}
            {searchQuery && <> for &ldquo;{searchQuery}&rdquo;</>}
            {selectedTag && <> tagged &ldquo;{selectedTag}&rdquo;</>}
          </p>

          {paginatedBlogs.length === 0 ? (
            <div className="card flex flex-col items-center px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                <LuSearchX aria-hidden className="h-7 w-7" />
              </span>
              <p className="mt-4 text-xl font-bold text-ink-900 dark:text-white">No blogs found</p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">Try another word or clear the tag filter.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {paginatedBlogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>

              {totalPages > 1 && (
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              )}
            </>
          )}
        </Container>
      </section>
    </div>
  );
}
