'use client';

import { useState } from 'react';
import { CricketBall } from './CricketArt';

/** Cover photo that falls back to a branded title tile if the file is missing */
export default function CoverImage({ src, title }: { src?: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="hero-band flex h-full w-full items-end p-5">
        <CricketBall className="absolute right-5 top-5 h-7 w-7 opacity-90" />
        <span className="font-display text-3xl leading-none text-white/90 line-clamp-3 sm:text-4xl">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}
