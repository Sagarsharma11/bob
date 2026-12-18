import type { ReactNode } from 'react';
import Container from './Container';
import { CricketBall, Stumps } from './CricketArt';

interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
}

/** Dark navy band used at the top of inner pages */
export default function PageHeader({ eyebrow, title, description, children, align = 'left' }: PageHeaderProps) {
  const centered = align === 'center';
  return (
    <section className="hero-band">
      <Stumps className="absolute bottom-0 right-[6%] hidden h-40 w-28 text-white/[0.07] md:block" />
      <div className="boundary-rope absolute inset-x-0 bottom-0 h-1 opacity-30" aria-hidden />
      <Container>
        <div className={`relative py-14 sm:py-20 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
          {eyebrow && (
            <p className={`eyebrow !text-brand-400 animate-fade-up ${centered ? 'justify-center' : ''}`}>
              <CricketBall className="h-4 w-4" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-4 font-display text-5xl text-white animate-fade-up [animation-delay:60ms] sm:text-6xl md:text-7xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg leading-relaxed text-slate-300 animate-fade-up [animation-delay:120ms] sm:text-xl">
              {description}
            </p>
          )}
          {children && <div className="mt-8 animate-fade-up [animation-delay:180ms]">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
