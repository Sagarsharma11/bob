'use client';

import { useState, useCallback } from 'react';
import Container from '@/components/Container';
import PageHeader from '@/components/PageHeader';
import Image from 'next/image';
import { GiCricketBat } from 'react-icons/gi';
import { LuCoins, LuHistory, LuLoaderCircle } from 'react-icons/lu';

type TossResult = 'heads' | 'tails';

interface TossRecord {
  result: TossResult;
  id: number;
}

export default function TossPage() {
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState<TossResult | null>(null);
  const [history, setHistory] = useState<TossRecord[]>([]);


  const flipCoin = useCallback(() => {
    if (isFlipping) return;

    setIsFlipping(true);
    setResult(null);

    // Random result
    const newResult: TossResult = Math.random() < 0.5 ? 'heads' : 'tails';

    // Wait for animation to finish
    setTimeout(() => {
      setResult(newResult);
      setIsFlipping(false);

      setHistory((prev) => [{ result: newResult, id: Date.now() }, ...prev].slice(0, 20));
    }, 2000);
  }, [isFlipping]);

  const headsCount = history.filter((h) => h.result === 'heads').length;
  const tailsCount = history.filter((h) => h.result === 'tails').length;

  return (
    <div className="min-h-screen">
      <PageHeader
        align="center"
        eyebrow="Before the first ball"
        title="Coin Toss"
        description="Settle it fairly before every match. Heads or tails?"
      />

      <section className="py-12">
        <Container>
          <div className="max-w-2xl mx-auto">
            {/* Coin Area */}
            <div className="flex flex-col items-center mb-12">
              {/* The Coin */}
              <div className="perspective-container mb-10" style={{ perspective: '1000px' }}>
                <div
                  className={`coin-wrapper ${isFlipping ? 'coin-flipping' : ''} ${
                    result === 'tails' && !isFlipping ? 'show-tails' : ''
                  }`}
                  style={{
                    width: '200px',
                    height: '200px',
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    transition: isFlipping ? 'none' : 'transform 0.5s ease-out',
                    transform: result === 'tails' && !isFlipping ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Heads Side */}
                  <div
                    className="absolute inset-0 rounded-full flex items-center justify-center backface-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      background: 'linear-gradient(145deg, #fbbf24, #f59e0b, #d97706)',
                      boxShadow: '0 8px 32px rgba(245, 158, 11, 0.4), inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
                      border: '4px solid #b45309',
                    }}
                  >
                    <div className="text-center">
                      <Image src="/images/BOB.png" alt="" width={88} height={88} className="mx-auto mb-1 h-[88px] w-[88px] rounded-full ring-4 ring-amber-900/20" />
                      <div className="font-display text-2xl tracking-widest text-amber-950">HEADS</div>
                    </div>
                  </div>

                  {/* Tails Side */}
                  <div
                    className="absolute inset-0 rounded-full flex items-center justify-center backface-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      background: 'linear-gradient(145deg, #364474, #18213d, #0e1529)',
                      boxShadow: '0 8px 32px rgba(14, 21, 41, 0.45), inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
                      border: '4px solid #f97316',
                    }}
                  >
                    <div className="text-center">
                      <GiCricketBat aria-hidden className="mx-auto mb-2 h-20 w-20 text-white drop-shadow" />
                      <div className="font-display text-2xl tracking-widest text-white">TAILS</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Result Display */}
              <div className="mb-6 flex h-16 items-center justify-center" aria-live="polite">
                {isFlipping ? (
                  <p className="animate-pulse font-display text-3xl tracking-wider text-slate-400">
                    Flipping...
                  </p>
                ) : result ? (
                  <div className="text-center animate-bounce-in">
                    <p className="font-display text-6xl tracking-wider text-ink-900 dark:text-white">
                      It&apos;s <span className="text-brand-500">{result === 'heads' ? 'Heads' : 'Tails'}!</span>
                    </p>
                  </div>
                ) : (
                  <p className="text-lg text-slate-500 dark:text-slate-400">
                    Tap the button to toss!
                  </p>
                )}
              </div>

              {/* Toss Button */}
              <button
                onClick={flipCoin}
                disabled={isFlipping}
                className="btn-primary !px-10 !py-4 !text-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isFlipping ? (
                  <>
                    <LuLoaderCircle aria-hidden className="h-5 w-5 animate-spin" /> Tossing...
                  </>
                ) : (
                  <>
                    <LuCoins aria-hidden className="h-5 w-5" /> Toss the coin
                  </>
                )}
              </button>
            </div>

            {/* Stats */}
            {history.length > 0 && (
              <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { label: 'Heads', value: headsCount, tone: 'text-amber-500' },
                  { label: 'Tails', value: tailsCount, tone: 'text-brand-500' },
                  { label: 'Total', value: history.length, tone: 'text-ink-900 dark:text-white' },
                ].map((s) => (
                  <div key={s.label} className="card p-5 text-center">
                    <div className={`font-display text-5xl leading-none ${s.tone}`}>{s.value}</div>
                    <div className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* History */}
            {history.length > 0 && (
              <div className="card p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-ink-900 dark:text-white">
                  <LuHistory aria-hidden className="h-5 w-5 text-brand-500" />
                  Toss history
                  <span className="text-sm font-normal text-slate-500">(last 20)</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {history.map((record) => (
                    <span
                      key={record.id}
                      title={record.result === 'heads' ? 'Heads' : 'Tails'}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                        record.result === 'heads'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                          : 'bg-ink-100 text-ink-800 dark:bg-white/10 dark:text-slate-200'
                      }`}
                    >
                      {record.result === 'heads' ? 'H' : 'T'}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes coinFlip {
          0% {
            transform: rotateY(0deg) rotateX(0deg) translateY(0);
          }
          10% {
            transform: rotateY(360deg) rotateX(20deg) translateY(-120px);
          }
          20% {
            transform: rotateY(720deg) rotateX(-10deg) translateY(-200px);
          }
          30% {
            transform: rotateY(1080deg) rotateX(15deg) translateY(-250px);
          }
          40% {
            transform: rotateY(1440deg) rotateX(-5deg) translateY(-220px);
          }
          50% {
            transform: rotateY(1800deg) rotateX(10deg) translateY(-180px);
          }
          60% {
            transform: rotateY(2160deg) rotateX(-8deg) translateY(-120px);
          }
          70% {
            transform: rotateY(2520deg) rotateX(5deg) translateY(-60px);
          }
          80% {
            transform: rotateY(2880deg) rotateX(-3deg) translateY(-20px);
          }
          90% {
            transform: rotateY(3060deg) rotateX(1deg) translateY(-5px);
          }
          100% {
            transform: rotateY(3240deg) rotateX(0deg) translateY(0);
          }
        }

        .coin-flipping {
          animation: coinFlip 2s ease-in-out forwards;
        }

        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }

        .animate-bounce-in {
          animation: bounceIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
