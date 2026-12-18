import type { ReactNode } from 'react';
import Container from './Container';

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
      <Container>
        <div className={`py-14 sm:py-20 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
          {eyebrow && (
            <p className={`eyebrow !text-brand-400 animate-fade-up ${centered ? 'justify-center' : ''}`}>
              <span className="h-px w-6 bg-brand-400" aria-hidden />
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
