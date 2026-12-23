import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star } from 'lucide-react';
import { LANDING_TRUST_ITEMS } from '../../lib/landingContent';
import { fadeUpItem, staggerContainer } from '../../lib/motion';
import LandingProductPreview from './LandingProductPreview';

const AVATARS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=a1',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=a2',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=a3',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=a4',
];

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 10% 0%, rgba(124, 92, 255, 0.14), transparent 55%),
            radial-gradient(ellipse 60% 50% at 95% 20%, rgba(20, 184, 166, 0.1), transparent 50%)
          `,
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeUpItem}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-4 py-2 text-xs font-semibold text-brand-700 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse" />
            Collaborative Expense & Settlement Platform
          </motion.div>

          <motion.h1
            variants={fadeUpItem}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
          >
            Split expenses,
            <br />
            <span className="text-gradient">not friendships</span>
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-secondary lg:mx-0 sm:text-lg"
          >
            SplitNest helps hostel mates, trip groups, and flatmates track shared spending,
            optimize settlements, and stay motivated with XP, badges, and trust scores.
          </motion.p>

          <motion.div
            variants={fadeUpItem}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Link
              to="/signup"
              className="btn-primary w-full justify-center px-7 py-3.5 text-base shadow-lg hover:scale-[1.03] sm:w-auto"
            >
              Start for Free <ArrowRight size={18} />
            </Link>
            <a
              href="#how-it-works"
              className="btn-secondary w-full justify-center px-7 py-3.5 text-base hover:shadow-md sm:w-auto"
            >
              <Play size={16} className="text-brand-600" /> Watch Demo
            </a>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start"
          >
            {LANDING_TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                <Icon size={13} className="text-brand-600" /> {text}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="mt-6 flex flex-col items-center gap-2 sm:flex-row lg:justify-start"
          >
            <div className="flex -space-x-2">
              {AVATARS.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-surface ring-1 ring-line"
                  style={{ zIndex: AVATARS.length - i }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-xs font-medium text-ink-secondary">Loved by groups everywhere</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="animate-float">
          <LandingProductPreview />
        </div>
      </div>
    </section>
  );
}
