'use client';

import { useState } from 'react';
import { LuSearch, LuX } from 'react-icons/lu';
import { getAllTags } from '@/lib/blogUtils';

interface BlogFilterProps {
  onSearch: (query: string) => void;
  onTagFilter: (tag: string | null) => void;
  initialQuery?: string;
  initialTag?: string | null;
}

export default function BlogFilter({ onSearch, onTagFilter, initialQuery = '', initialTag = null }: BlogFilterProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedTag, setSelectedTag] = useState<string | null>(initialTag);
  const tags = getAllTags();

  const updateSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };

  const selectTag = (tag: string | null) => {
    setSelectedTag(tag);
    onTagFilter(tag);
  };

  const chip = (active: boolean) =>
    `shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
      active
        ? 'border-brand-500 bg-brand-500 text-white shadow-md shadow-brand-500/25'
        : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700 dark:border-white/10 dark:bg-ink-900 dark:text-slate-300 dark:hover:border-brand-500/50 dark:hover:text-brand-300'
    }`;

  return (
    <div className="card mb-8 p-4 sm:p-5">
      <label htmlFor="blog-search" className="sr-only">
        Search blogs
      </label>
      <div className="relative">
        <LuSearch aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          id="blog-search"
          type="search"
          placeholder="Search by title, author or tag"
          value={searchQuery}
          onChange={(e) => updateSearch(e.target.value)}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-base text-ink-900 placeholder-slate-400 transition-colors focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/15 dark:border-white/10 dark:bg-ink-950 dark:text-white dark:focus:bg-ink-950"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => updateSearch('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/5"
          >
            <LuX aria-hidden className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
        <button type="button" onClick={() => selectTag(null)} className={chip(selectedTag === null)} aria-pressed={selectedTag === null}>
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => selectTag(selectedTag === tag ? null : tag)}
            className={chip(selectedTag === tag)}
            aria-pressed={selectedTag === tag}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
