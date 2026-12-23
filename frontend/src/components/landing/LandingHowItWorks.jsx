import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { LANDING_STEPS } from '../../lib/landingContent';
import { staggerContainer, fadeUpItem } from '../../lib/motion';

export default function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-y border-line bg-canvas/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-600">Workflow</p>
          <h2 className="text-3xl font-bold sm:text-4xl">How SplitNest works</h2>
          <p className="mt-3 text-ink-secondary">Five steps to fair, transparent expense sharing</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-2"
        >
          {LANDING_STEPS.map((step, i) => (
            <div key={step.step} className="flex flex-1 items-center gap-2 lg:flex-col lg:gap-0">
              <motion.div
                variants={fadeUpItem}
                whileHover={{ y: -3 }}
                className="card-premium flex flex-1 flex-col items-center p-5 text-center lg:min-h-[200px]"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-md ${step.color}`}
                >
                  {step.step}
                </div>
                <h3 className="mb-2 text-sm font-semibold text-ink">{step.title}</h3>
                <p className="text-xs leading-relaxed text-ink-secondary">{step.desc}</p>
              </motion.div>
              {i < LANDING_STEPS.length - 1 && (
                <ChevronRight
                  size={20}
                  className="hidden shrink-0 text-brand-300 lg:block"
                />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
