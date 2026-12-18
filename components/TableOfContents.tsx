'use client';

import { useEffect, useState } from 'react';
import { LuListOrdered } from 'react-icons/lu';

export interface TocItem {
  id: string;
  num: string | null;
  title: string;
}

/** "On this page" list that highlights the section in view */
export default function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="card p-5">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        <LuListOrdered aria-hidden className="h-4 w-4 text-brand-500" />
        On this page
      </p>
      <ol className="mt-4 space-y-1 border-l border-slate-200 dark:border-white/10">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors duration-150 ${
                  isActive
                    ? 'border-brand-500 font-bold text-brand-700 dark:text-brand-400'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-ink-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.num && <span className="tabular-nums text-slate-400">{item.num}.</span>}
                <span>{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
