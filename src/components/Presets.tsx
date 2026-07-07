import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { siteData } from '../data/site';

const featureMap: Record<string, string[]> = {
  'full-gentleman': ['Engram', 'SDD', 'Skills', 'MCP', 'Persona'],
  'ecosystem-only': ['Engram', 'SDD', 'Skills'],
  minimal: ['Engram', 'SDD'],
  custom: ['Pick what you need'],
};

export default function Presets() {
  return (
    <section id="presets" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Choose Your <span className="text-accent">Preset</span>
          </h2>
          <p className="text-text-secondary">
            Start with a curated bundle or build exactly what you need.
          </p>
        </motion.div>

        {/* Preset Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.presets.map((preset) => {
            const features = featureMap[preset.name] ?? [];
            const isRecommended = preset.name === 'full-gentleman';
            return (
              <div
                key={preset.name}
                className={`group relative flex flex-col p-6 rounded-2xl border transition-colors duration-300 ${
                  isRecommended
                    ? 'bg-bg-card border-accent'
                    : 'bg-bg-card border-border hover:border-border-hover'
                }`}
              >
                {isRecommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold">
                    <Star size={12} className="fill-white" />
                    Recommended
                  </span>
                )}

                <h3 className="text-lg font-semibold text-text-primary mb-1">
                  {preset.label}
                </h3>
                <p className="text-sm text-text-tertiary mb-4">
                  {preset.name}
                </p>
                <p className="text-xs text-text-secondary mb-5 leading-relaxed">
                  {preset.description}
                </p>

                {/* Feature List */}
                <ul className="mt-auto space-y-2">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-text-secondary"
                    >
                      <Check
                        size={14}
                        strokeWidth={2}
                        className="flex-shrink-0 text-accent"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
