import { motion } from 'framer-motion';
import { siteData } from '../data/site';

export default function SddWorkflow() {
  return (
    <section id="sdd" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Spec-Driven <span className="text-accent">Development</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
            A structured workflow that takes your idea from exploration to implementation. 11 phases, each with isolated sub-agents.
          </p>
        </motion.div>

        {/* Pipeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border hidden lg:block" />

          {/* Phases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteData.sddPhases.map((phase, index) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="relative group"
              >
                <div className="p-5 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition-colors duration-300">
                  {/* Phase Number */}
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-semibold text-sm mb-3">
                    {index + 1}
                  </div>

                  {/* Phase Name */}
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {phase.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-secondary">
                    {phase.description}
                  </p>
                </div>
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
          <p className="text-sm text-text-tertiary">
            <span className="text-accent">proposal</span> → <span className="text-text-secondary">specs</span> → <span className="text-accent">design</span> → <span className="text-text-secondary">tasks</span> → <span className="text-accent">apply</span> → <span className="text-text-secondary">verify</span> → <span className="text-accent">archive</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
