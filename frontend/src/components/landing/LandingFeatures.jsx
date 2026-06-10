import { motion } from 'framer-motion';
import { LANDING_FEATURES, FEATURE_ICON_STYLES } from '../../lib/landingContent';
import { staggerContainer, fadeUpItem } from '../../lib/motion';

export default function LandingFeatures() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-600">Features</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Everything you need</h2>
          <p className="mx-auto mt-3 max-w-lg text-ink-secondary">
            A complete collaborative finance system with smart splits, settlements, and gamification.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {LANDING_FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUpItem}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="card-premium group p-6"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${FEATURE_ICON_STYLES[feature.color]}`}
              >
                <feature.icon size={22} />
              </div>
              <h3 className="mb-2 text-base font-semibold text-ink">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
