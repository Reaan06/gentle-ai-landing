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
    <section id="social-proof" className="py-24 px-4 sm:px-6 lg:px-8 bg-rosepine-surface/30">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">Trusted by </span>
            <span className="bg-gradient-to-r from-rosepine-iris to-rosepine-foam bg-clip-text text-transparent">
              Developers Worldwide
            </span>
          </h2>
          <p className="text-rosepine-muted">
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
              className="group relative p-8 rounded-2xl bg-rosepine-surface/60 border border-rosepine-highlight-med/30 text-center hover:border-rosepine-iris/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rosepine-iris/10"
            >
              <div className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-br from-rosepine-foam to-rosepine-iris bg-clip-text text-transparent">
                {stat.value}
              </div>
              <p className="text-rosepine-subtle text-sm font-medium">
                {stat.label}
              </p>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-rosepine-iris/5 to-transparent" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
