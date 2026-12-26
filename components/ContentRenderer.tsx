"use client";

import type { ContentBlock } from "@/types";
import { useState, useEffect, useCallback } from "react";
import { headingId, splitNumbered } from "@/lib/utils";

interface ContentRendererProps {
  content: ContentBlock[];
}

function GalleryLightbox({
  images,
  initialIndex,
  onClose,
}: {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, goNext, goPrev]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

      {/* Close button */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 backdrop-blur-md border border-white/20"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 text-white/80 text-sm font-semibold bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Previous button */}
      {images.length > 1 && (
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          className="absolute left-3 sm:left-6 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 backdrop-blur-md border border-white/20"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Image */}
      <div
        className="relative z-[1] max-w-[90vw] max-h-[85vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl shadow-black/50 animate-fade-in"
        />
      </div>

      {/* Next button */}
      {images.length > 1 && (
        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          className="absolute right-3 sm:right-6 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 backdrop-blur-md border border-white/20"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}

function splitStat(item: string): [string, string] {
  if (item.includes(':')) {
    const [first, ...rest] = item.split(':');
    return [first.trim(), rest.join(':').trim()];
  }
  if (item.includes('|')) {
    return [item.split('|')[0].trim(), item.substring(item.indexOf('|') + 1).trim()];
  }
  return [item, ''];
}

// Longest value that still reads well as a large number in a stat tile
const MAX_TILE_VALUE = 12;
// Longest label that fits the name column of a detail list
const MAX_COLUMN_LABEL = 26;

// Makes the leading figure stand out, e.g. "60* off 36", "3 for 23"
function DetailValue({ value }: { value: string }) {
  const figure = value.match(/^\d+(?:\*(?: off \d+)?| wickets? for \d+ runs| (?:for|off) \d+)/)?.[0];
  if (!figure) return <>{value}</>;
  return (
    <>
      <strong className="font-bold text-ink-900 dark:text-white">{figure}</strong>
      {value.slice(figure.length)}
    </>
  );
}

// "Label: longer text" items as one compact bulleted card
function DetailList({ items }: { items: string[] }) {
  const rows = items.map(splitStat);
  const inColumns = rows.every(([label, value]) => !value || label.length <= MAX_COLUMN_LABEL);

  return (
    <ul className="mb-8 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:divide-white/5 dark:border-white/10 dark:bg-ink-900/60">
      {rows.map(([label, value], index) => {
        const isAward = /player of the match/i.test(`${label} ${value}`);
        // "3 for 23, Player of the Match" shows the award as a badge instead
        const text = value.replace(/,\s*player of the match$/i, "");
        const hasBadge = text !== value;
        return (
          <li
            key={index}
            className={`flex gap-3 px-4 py-3 sm:px-5 ${isAward ? "bg-brand-50 dark:bg-brand-500/10" : ""}`}
          >
            <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-brand-500" aria-hidden />
            {value ? (
              <div
                className={`min-w-0 flex-1 text-base leading-7 ${inColumns ? "sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4" : ""}`}
              >
                <p className="font-bold text-ink-900 dark:text-white">{label}</p>
                <p className="text-slate-600 dark:text-slate-300">
                  <DetailValue value={text} />{" "}
                  {hasBadge && (
                    <span className="inline-block whitespace-nowrap rounded-full bg-brand-700 px-2.5 text-xs font-bold leading-6 text-white">
                      Player of the Match
                    </span>
                  )}
                </p>
              </div>
            ) : (
              <p className="min-w-0 flex-1 text-base leading-7 text-slate-600 dark:text-slate-300">{label}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function ContentRenderer({ content }: ContentRendererProps) {
  const [expandedCode, setExpandedCode] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  return (
    <>
      {lightbox && (
        <GalleryLightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}

      <div className="max-w-none">
        {content.map((block, index) => {
          switch (block.type) {
            case "heading": {
              const text = block.value || "";
              const { num, title } = splitNumbered(text);
              return (
                <h2
                  key={index}
                  id={headingId(text)}
                  className="group mb-5 mt-12 flex scroll-mt-28 items-center gap-4 first:mt-0"
                >
                  {num ? (
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ef4444,#b91c1c_60%,#7f1d1d)] font-display text-2xl text-white shadow-md shadow-red-900/30">
                      {/* Seam */}
                      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full" aria-hidden>
                        <path d="M13 5C19 13 19 35 13 43M35 5C29 13 29 35 35 43" fill="none" stroke="#fde2e2" strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="2 2.5" />
                      </svg>
                      <span className="relative">{num}</span>
                    </span>
                  ) : (
                    <span className="h-8 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                  )}
                  <span className="text-2xl font-bold leading-tight tracking-tight text-ink-900 dark:text-white sm:text-[28px]">
                    {title}
                  </span>
                </h2>
              );
            }

            case "paragraph":
              return (
                <p
                  key={index}
                  className="mb-6 text-lg leading-8 text-slate-700 dark:text-slate-300"
                >
                  {block.value}
                </p>
              );

            case "link":
              return (
                <a
                  key={index}
                  href={block.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-6 inline-flex items-center gap-1.5 font-semibold text-brand-600 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-700 dark:text-brand-400"
                >
                  {block.label}
                  <svg aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              );

            case "list": {
              // "Label: value" lists: tiles for short figures, a compact list for longer text
              const isStats = block.items?.some(
                (item) => item.includes(":") || item.includes("|"),
              );

              const fitsTiles = block.items?.every(
                (item) => splitStat(item)[1].length <= MAX_TILE_VALUE,
              );

              if (isStats && !fitsTiles) {
                return <DetailList key={index} items={block.items ?? []} />;
              }

              if (isStats) {
                return (
                  <div key={index} className="mb-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
                    {block.items?.map((item, itemIndex) => {
                      const [label, value] = splitStat(item);
                      return (
                        <div
                          key={itemIndex}
                          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md dark:border-white/10 dark:bg-ink-900 dark:hover:border-brand-500/40"
                        >
                          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-royal-500" aria-hidden />
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {label}
                          </p>
                          {value && (
                            <p className="mt-2 font-display text-4xl leading-none text-ink-900 dark:text-white sm:text-5xl">
                              {value}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              }

              return (
                <ul key={index} className="mb-8 space-y-3">
                  {block.items?.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-[17px] leading-7 text-slate-700 shadow-sm dark:border-white/10 dark:bg-ink-900/60 dark:text-slate-300"
                    >
                      <span className="mt-[7px] flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-brand-500/15" aria-hidden>
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            case "quote":
              return (
                <blockquote
                  key={index}
                  className="relative my-10 overflow-hidden rounded-2xl bg-ink-950 px-8 py-7 text-xl font-medium leading-relaxed text-white shadow-lg"
                >
                  <span className="absolute left-0 top-0 h-full w-1.5 bg-brand-500" aria-hidden />
                  <span className="absolute -right-2 -top-6 font-display text-[140px] leading-none text-white/5" aria-hidden>
                    &rdquo;
                  </span>
                  <span className="relative">{block.value}</span>
                </blockquote>
              );

            case "image":
              return (
                <figure key={index} className="my-10">
                  <img
                    src={block.src}
                    alt={block.alt || ""}
                    loading="lazy"
                    className="w-full rounded-2xl shadow-lg"
                  />
                  {block.alt && (
                    <figcaption className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
                      {block.alt}
                    </figcaption>
                  )}
                </figure>
              );

            case "code":
              return (
                <div key={index} className="my-6 overflow-hidden rounded-2xl bg-ink-950">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {block.language || "code"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedCode(expandedCode === index ? null : index)}
                      className="cursor-pointer text-xs font-bold text-brand-400 hover:text-brand-300"
                    >
                      {expandedCode === index ? "Collapse" : "Expand"}
                    </button>
                  </div>
                  <pre
                    className={`overflow-x-auto p-4 ${expandedCode === index ? "" : "max-h-48"} transition-all duration-300`}
                  >
                    <code className="text-sm text-slate-100">{block.value}</code>
                  </pre>
                </div>
              );

            case "gallery":
              return (
                <div key={index} className="my-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                  {block.images?.map((imageUrl, imgIndex) => (
                    <button
                      key={imgIndex}
                      type="button"
                      onClick={() => setLightbox({ images: block.images!, index: imgIndex })}
                      aria-label={`Open photo ${imgIndex + 1}`}
                      className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-0 bg-ink-900 p-0 shadow-md transition-shadow duration-300 hover:shadow-xl"
                    >
                      <img
                        src={imageUrl}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/40">
                        <svg
                          aria-hidden
                          className="h-10 w-10 text-white opacity-0 drop-shadow-lg transition-opacity duration-300 group-hover:opacity-100"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                        </svg>
                      </div>
                    </button>
                  ))}
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
    </>
  );
}
