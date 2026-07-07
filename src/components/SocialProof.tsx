import { motion, type Variants } from 'framer-motion';

const stats = [
  { value: '16+', label: 'AI Agents Supported' },
  { value: '23+', label: 'Curated Skills' },
  { value: '11', label: 'SDD Workflow Phases' },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function SocialProof() {
  return (
    <section id="social-proof" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Trusted by <span className="text-accent">Developers Worldwide</span>
          </h2>
          <p className="text-text-secondary">
            Gentleman Programming — Angular GDE &amp; Microsoft MVP
          </p>
        </motion.div>

        {/* Stat Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              className="p-8 rounded-2xl bg-bg-card border border-border text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold text-text-primary mb-2">
                {stat.value}
              </div>
              <p className="text-text-tertiary text-sm font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
