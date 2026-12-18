'use client';

import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const go = (page: number) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const square =
    'inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-xl border text-sm font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40';
  const idle =
    'border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-ink-900 dark:text-slate-200';

  return (
    <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        type="button"
        onClick={() => go(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${square} ${idle} gap-1 px-3`}
        aria-label="Previous page"
      >
        <LuChevronLeft aria-hidden className="h-4 w-4" />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {getPageNumbers().map((page, index) =>
        page === '...' ? (
          <span key={`gap-${index}`} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => go(page as number)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`${square} ${
              page === currentPage
                ? 'border-brand-500 bg-brand-500 text-white shadow-md shadow-brand-500/25'
                : idle
            }`}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => go(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${square} ${idle} gap-1 px-3`}
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <LuChevronRight aria-hidden className="h-4 w-4" />
      </button>
    </nav>
  );
}
