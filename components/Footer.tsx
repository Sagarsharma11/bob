import Link from 'next/link';
import Image from 'next/image';
import { FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { LuArrowUpRight, LuMail } from 'react-icons/lu';
import { Stumps } from './CricketArt';

const exploreLinks = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'All Blogs' },
  { href: '/blog/blasters-of-bharat-match-gallery', label: 'Gallery' },
  { href: '/blog/blasters-of-bharat-team-stats', label: 'Team Stats' },
];

const teamLinks = [
  { href: '/captains', label: 'Captains Corner' },
  { href: '/toss', label: 'Coin Toss' },
  { href: '/join', label: 'Join Us' },
  { href: '/blog/team-equipment-and-contribution-policy', label: 'Equipment Policy' },
];

const socials = [
  { href: 'mailto:sagarsharmatech00@gmail.com', label: 'Email', icon: LuMail },
  { href: 'https://x.com/mishraksachin', label: 'X (Twitter)', icon: FaXTwitter },
  { href: 'https://www.instagram.com/sagars_soul/?hl=en', label: 'Instagram', icon: FaInstagram },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-24 bg-ink-950 text-slate-300">
      {/* Stumps standing on the boundary line */}
      <div className="pointer-events-none absolute -top-[52px] left-1/2 -translate-x-1/2 text-ink-950 dark:text-ink-800" aria-hidden>
        <Stumps className="h-14 w-10" />
      </div>
      <div className="tricolor h-1 w-full" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/images/BOB.png" alt="" width={48} height={48} className="h-12 w-12 rounded-full" />
              <span className="font-display text-3xl text-white">
                Blasters <span className="text-brand-500">of</span> Bharat
              </span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-slate-400">
              Just a bunch of engineers escaping code on weekends to play cricket and share our matches,
              stats, and moments from the ground.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                >
                  <Icon aria-hidden className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Explore</h4>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 transition-colors hover:text-brand-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Team */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">The Team</h4>
            <ul className="mt-4 space-y-3">
              {teamLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 transition-colors hover:text-brand-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/join"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-400 transition-colors hover:text-brand-300"
            >
              Want to play with us?
              <LuArrowUpRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© {currentYear} Blasters of Bharat. All rights reserved.</p>
          <p className="font-display text-lg tracking-wider text-slate-600">Weekend cricket. Pure passion.</p>
        </div>
      </div>
    </footer>
  );
}
