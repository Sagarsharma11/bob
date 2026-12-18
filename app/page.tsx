import Container from '@/components/Container';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';
import Image from 'next/image';
import type { IconType } from 'react-icons';
import {
  LuArrowRight,
  LuChartColumn,
  LuCoins,
  LuCrown,
  LuImages,
  LuNewspaper,
  LuPlay,
  LuUserPlus,
} from 'react-icons/lu';
import { getAllBlogs, getBlogBySlug, getLatestBlogs } from '@/lib/blogUtils';
import VideoGallery from '@/components/VideoGallery';
import { CricketBall, GroundIllustration, Stumps } from '@/components/CricketArt';

/** Reads "Label: value" items from the team stats post so the numbers stay in one place */
function teamStats() {
  const stats = new Map<string, string>();
  getBlogBySlug('blasters-of-bharat-team-stats')?.content.forEach((block) => {
    block.items?.forEach((item) => {
      const i = item.indexOf(':');
      if (i > 0) stats.set(item.slice(0, i).trim().toLowerCase(), item.slice(i + 1).trim());
    });
  });
  return stats;
}

const explore: { href: string; title: string; text: string; icon: IconType }[] = [
  { href: '/blog/blasters-of-bharat-team-stats', title: 'Team Stats', text: 'Every match, win and toss in numbers.', icon: LuChartColumn },
  { href: '/blog/blasters-of-bharat-match-gallery', title: 'Gallery', text: 'Photos from the ground and the tournaments.', icon: LuImages },
  { href: '/captains', title: 'Captains Corner', text: 'See who leads the side best.', icon: LuCrown },
  { href: '/toss', title: 'Coin Toss', text: 'A fair toss before every game.', icon: LuCoins },
];

export default function Home() {
  const [lead, ...rest] = getLatestBlogs(3);
  const stats = teamStats();

  const heroStats = [
    { value: stats.get('matches played'), label: 'Matches played' },
    { value: stats.get('matches won'), label: 'Matches won' },
    { value: stats.get('toss won'), label: 'Tosses won' },
    { value: String(getAllBlogs().length), label: 'Stories published' },
  ].filter((s) => s.value);

  return (
    <div>
      {/* Hero */}
      <section className="hero-band">
        <Container>
          <div className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.25fr_1fr] lg:py-28">
            <div>
              <p className="eyebrow !text-brand-400 animate-fade-up">
                <CricketBall className="h-4 w-4" />
                Weekend Cricket Club
              </p>
              <h1 className="mt-5 font-display text-[64px] leading-[0.9] text-white animate-fade-up [animation-delay:60ms] sm:text-[88px] lg:text-[104px]">
                Blasters
                <br />
                <span className="text-brand-500">of</span> Bharat
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 animate-fade-up [animation-delay:120ms] sm:text-xl">
                Just a bunch of engineers escaping code on weekends to play cricket and share our matches,
                stats, and moments from the ground.
              </p>
              <div className="mt-9 flex flex-wrap gap-3 animate-fade-up [animation-delay:180ms]">
                <Link href="/blog" className="btn-primary">
                  <LuNewspaper aria-hidden className="h-4 w-4" />
                  Read our stories
                </Link>
                <Link href="/join" className="btn-ghost">
                  <LuUserPlus aria-hidden className="h-4 w-4" />
                  Join the team
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] animate-fade-in [animation-delay:200ms] sm:max-w-sm lg:max-w-md">
              <div className="absolute inset-4 -z-10 rounded-full bg-turf-500/25 blur-3xl" aria-hidden />
              <GroundIllustration className="h-auto w-full drop-shadow-2xl" />
              {/* Team crest on the pitch */}
              <div className="absolute left-1/2 top-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white bg-white shadow-xl shadow-black/40">
                <Image
                  src="/images/BOB.png"
                  alt="Blasters of Bharat team logo"
                  width={240}
                  height={240}
                  priority
                  className="h-auto w-full scale-[1.45]"
                />
              </div>
              {/* Ball circling the ground */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -ml-4 -mt-4 [--orbit:150px] sm:[--orbit:178px] lg:[--orbit:205px]">
                <div className="animate-ball-orbit">
                  <CricketBall className="h-8 w-8 drop-shadow-lg" />
                </div>
              </div>
            </div>
          </div>

          {/* Scoreboard */}
          {heroStats.length > 0 && (
            <div className="mb-12 overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
                <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-slate-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" aria-hidden />
                  Scoreboard
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-500">All time</span>
              </div>
              <dl className="grid grid-cols-2 divide-white/10 sm:grid-cols-4 sm:divide-x">
                {heroStats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse px-4 py-5 text-center">
                    <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">{s.label}</dt>
                    <dd className="font-display text-5xl tabular-nums text-amber-300 [text-shadow:0_0_18px_rgba(252,211,77,0.45)] sm:text-6xl">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Container>
      </section>

      {/* Latest */}
      <section className="py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <CricketBall className="h-3.5 w-3.5" />
                Fresh off the pitch
              </p>
              <h2 className="section-title mt-2">Latest stories</h2>
            </div>
            <Link href="/blog" className="btn-outline hidden sm:inline-flex">
              View all
              <LuArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>

          {lead && (
            <div className="mb-8">
              <BlogCard blog={lead} featured />
            </div>
          )}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {rest.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link href="/blog" className="btn-outline">
              View all stories
              <LuArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Explore */}
      <section className="border-y border-slate-200 bg-white py-20 dark:border-white/10 dark:bg-ink-900/40">
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">
                <CricketBall className="h-3.5 w-3.5" />
                Around the club
              </p>
            <h2 className="section-title mt-2">Explore the team</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map(({ href, title, text, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group card relative flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-ink-900/10 dark:hover:border-brand-500/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-400">
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink-900 dark:text-white">{title}</h3>
                <p className="mt-1 flex-grow text-sm text-slate-600 dark:text-slate-400">{text}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-600 dark:text-brand-400">
                  Open
                  <LuArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Highlights */}
      <section className="py-20">
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">
              <LuPlay aria-hidden className="h-3.5 w-3.5" />
              Watch
            </p>
            <h2 className="section-title mt-2">Match highlights</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Our best moments and weekend matches, straight from the ground.
            </p>
          </div>
          <VideoGallery />
        </Container>
      </section>

      {/* Join CTA */}
      <section className="pb-4">
        <Container>
          <div className="hero-band relative rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16">
            <Stumps className="absolute bottom-0 left-8 hidden h-28 w-20 text-white/10 sm:block" />
            <Stumps className="absolute bottom-0 right-8 hidden h-28 w-20 text-white/10 sm:block" />
            <h2 className="font-display text-5xl text-white sm:text-6xl">
              Got a bat? <span className="text-brand-500">Join us.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Fill out a short form and we'll connect with you on WhatsApp.
            </p>
            <Link href="/join" className="btn-primary mt-8">
              <LuUserPlus aria-hidden className="h-4 w-4" />
              Join the team
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
