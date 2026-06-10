import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function LandingCta() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.005 }}
          className="gradient-cta-banner relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-14 sm:py-16"
        >
          <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Sparkles size={28} className="text-white" />
          </motion.div>

          <h2 className="relative font-display text-2xl font-bold text-white sm:text-4xl">
            Ready to split fairly?
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-sm text-white/85 sm:text-base">
            Join your group and start tracking expenses in minutes — free forever.
          </p>
          <Link
            to="/signup"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-brand-700 shadow-lg transition-all hover:scale-[1.03] hover:shadow-xl active:scale-[0.98]"
          >
            Start for Free <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
