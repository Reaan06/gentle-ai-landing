import { motion } from 'framer-motion';
import { siteData } from '../data/site';

const phaseColors = [
  'from-rosepine-iris to-rosepine-foam',
  'from-rosepine-foam to-rosepine-pine',
  'from-rosepine-pine to-rosepine-gold',
  'from-rosepine-gold to-rosepine-love',
  'from-rosepine-love to-rosepine-rose',
  'from-rosepine-rose to-rosepine-iris',
  'from-rosepine-iris to-rosepine-gold',
  'from-rosepine-gold to-rosepine-foam',
  'from-rosepine-foam to-rosepine-love',
];

export default function SddWorkflow() {
  return (
    <section id="sdd" className="py-24 px-4 sm:px-6 lg:px-8 bg-rosepine-surface/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">Spec-Driven </span>
            <span className="bg-gradient-to-r from-rosepine-iris to-rosepine-love bg-clip-text text-transparent">
              Development
            </span>
          </h2>
          <p className="text-rosepine-muted max-w-2xl mx-auto">
            A structured workflow that takes your idea from exploration to implementation. 11 phases, each with isolated sub-agents.
          </p>
        </motion.div>

        {/* Pipeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-rosepine-iris via-rosepine-foam to-rosepine-love opacity-30 hidden lg:block" />

          {/* Phases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {siteData.sddPhases.map((phase, index) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="relative group"
              >
                <div className="p-5 rounded-2xl bg-rosepine-surface/80 border border-rosepine-highlight-med/30 hover:border-rosepine-iris/30 transition-all duration-300">
                  {/* Phase Number */}
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${phaseColors[index]} flex items-center justify-center text-rosepine-base font-bold text-sm mb-3`}>
                    {index + 1}
                  </div>

                  {/* Phase Name */}
                  <h3 className="text-lg font-bold text-rosepine-text mb-1">
                    {phase.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-rosepine-muted">
                    {phase.description}
                  </p>
                </div>

                {/* Arrow (visible on larger screens) */}
                {index < siteData.sddPhases.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-8 -translate-y-1/2 text-rosepine-muted/50">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dependency Graph Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-rosepine-muted">
            <span className="text-rosepine-iris">proposal</span> → <span className="text-rosepine-foam">specs</span> → <span className="text-rosepine-gold">design</span> → <span className="text-rosepine-love">tasks</span> → <span className="text-rosepine-rose">apply</span> → <span className="text-rosepine-pine">verify</span> → <span className="text-rosepine-iris">archive</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
