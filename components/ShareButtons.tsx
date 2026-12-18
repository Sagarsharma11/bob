'use client';

import { useState } from 'react';
import { FaFacebookF, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { LuCheck, LuLink } from 'react-icons/lu';

interface ShareButtonsProps {
  title: string;
  slug: string;
  /** Show the "Share" label before the icons */
  showLabel?: boolean;
}

export default function ShareButtons({ title, slug, showLabel = true }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getUrl = () =>
    typeof window !== 'undefined' ? `${window.location.origin}/blog/${slug}` : `/blog/${slug}`;

  const targets = [
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      hover: 'hover:border-[#25D366] hover:bg-[#25D366]',
      href: () => `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} - ${getUrl()}`)}`,
    },
    {
      name: 'X',
      icon: FaXTwitter,
      hover: 'hover:border-black hover:bg-black dark:hover:border-white dark:hover:bg-white dark:hover:text-black',
      href: () =>
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(getUrl())}`,
    },
    {
      name: 'Facebook',
      icon: FaFacebookF,
      hover: 'hover:border-[#1877F2] hover:bg-[#1877F2]',
      href: () => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getUrl())}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
    } catch {
      const input = document.createElement('input');
      input.value = getUrl();
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const base =
    'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:text-white dark:border-white/10 dark:bg-ink-900 dark:text-slate-300';

  return (
    <div className="flex items-center gap-2">
      {showLabel && (
        <span className="mr-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Share</span>
      )}
      {targets.map(({ name, icon: Icon, hover, href }) => (
        <button
          key={name}
          type="button"
          onClick={() => window.open(href(), '_blank', 'noopener,noreferrer,width=600,height=500')}
          aria-label={`Share on ${name}`}
          title={`Share on ${name}`}
          className={`${base} ${hover}`}
        >
          <Icon aria-hidden className="h-[18px] w-[18px]" />
        </button>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label={copied ? 'Link copied' : 'Copy link'}
        title={copied ? 'Copied!' : 'Copy link'}
        className={`${base} ${
          copied ? '!border-green-500 !bg-green-500 !text-white' : 'hover:border-brand-500 hover:bg-brand-500'
        }`}
      >
        {copied ? <LuCheck aria-hidden className="h-[18px] w-[18px]" /> : <LuLink aria-hidden className="h-[18px] w-[18px]" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  );
}
