import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';

const HeroScene = lazy(() => import('./HeroScene'));

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (value) => `${Math.round(value)}${suffix}`);
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(`${to}${suffix}`);
      return;
    }
    if (!inView) return;
    const controls = animate(count, to, { duration: 1.2, ease: 'easeOut' });
    return () => controls.stop();
  }, [inView, reduceMotion, count, to, suffix]);

  useEffect(() => rounded.on('change', (value) => setDisplay(value)), [rounded]);

  return <span ref={ref}>{display}</span>;
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="absolute inset-0 bg-rosepine-base" />}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-rosepine-base/30 via-transparent to-rosepine-base pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rosepine-iris/10 border border-rosepine-iris/30 text-rosepine-iris text-sm mb-8">
          <Sparkles size={14} />
          Open Source • MIT License
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="text-rosepine-text">Gentle</span>
          <span className="bg-gradient-to-r from-rosepine-iris via-rosepine-foam to-rosepine-love bg-clip-text text-transparent">
            -AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-rosepine-subtle mb-4">
          The AI Coding Ecosystem
        </p>

        {/* Description */}
        <p className="text-lg text-rosepine-muted max-w-2xl mx-auto mb-10">
          Transform any AI coding agent from a code-completing chatbot into a structured, memory-powered development partner.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#install"
            className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-rosepine-iris to-rosepine-foam text-rosepine-base font-semibold text-lg hover:shadow-lg hover:shadow-rosepine-iris/25 transition-all hover:scale-105"
          >
            Get Started
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://github.com/Gentleman-Programming/gentle-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-xl border border-rosepine-highlight-med text-rosepine-text hover:bg-rosepine-highlight-low/50 hover:border-rosepine-iris/50 transition-all font-semibold text-lg"
          >
            <Code2 size={18} />
            View on GitHub
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 flex items-center justify-center gap-8 sm:gap-12 text-sm text-rosepine-muted">
          <div className="text-center">
            <div className="text-2xl font-bold text-rosepine-text"><CountUp to={16} /></div>
            <div>Agents</div>
          </div>
          <div className="w-px h-8 bg-rosepine-highlight-med" />
          <div className="text-center">
            <div className="text-2xl font-bold text-rosepine-text"><CountUp to={23} suffix="+" /></div>
            <div>Skills</div>
          </div>
          <div className="w-px h-8 bg-rosepine-highlight-med" />
          <div className="text-center">
            <div className="text-2xl font-bold text-rosepine-text"><CountUp to={11} /></div>
            <div>SDD Phases</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 rounded-full border-2 border-rosepine-muted/50 flex items-start justify-center p-1.5">
          <div className={`w-1.5 h-1.5 rounded-full bg-rosepine-iris ${reduceMotion ? '' : 'animate-bounce'}`} />
        </div>
      </div>
    </section>
  );
}
