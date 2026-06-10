import { motion } from 'framer-motion';
import { LANDING_USE_CASES } from '../../lib/landingContent';
import { staggerContainer, fadeUpItem } from '../../lib/motion';

export default function LandingUseCases() {
  return (
    <section id="use-cases" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-600">Use cases</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Built for real groups</h2>
          <p className="mt-3 text-ink-secondary">Wherever people share expenses</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {LANDING_USE_CASES.map((item) => (
            <motion.div
              key={item.label}
              variants={fadeUpItem}
              whileHover={{ y: -4, scale: 1.01 }}
              className="card-premium flex gap-4 p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-canvas text-2xl">
                {item.emoji}
              </span>
              <div>
                <h3 className="font-semibold text-ink">{item.label}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
