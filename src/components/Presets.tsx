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
    <section id="presets" className="py-24 px-4 sm:px-6 lg:px-8 bg-rosepine-surface/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">Choose Your </span>
            <span className="bg-gradient-to-r from-rosepine-iris to-rosepine-foam bg-clip-text text-transparent">
              Preset
            </span>
          </h2>
          <p className="text-rosepine-muted">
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
                className={`group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  isRecommended
                    ? 'bg-rosepine-iris/10 border-rosepine-iris/50 shadow-xl shadow-rosepine-iris/10'
                    : 'bg-rosepine-surface/50 border-rosepine-highlight-med/30 hover:border-rosepine-iris/30 hover:shadow-xl hover:shadow-rosepine-iris/10'
                }`}
              >
                {isRecommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-rosepine-iris to-rosepine-foam text-rosepine-base text-xs font-bold">
                    <Star size={12} className="fill-rosepine-base" />
                    Recommended
                  </span>
                )}

                <h3 className="text-lg font-bold text-rosepine-text mb-1">
                  {preset.label}
                </h3>
                <p className="text-sm text-rosepine-iris mb-4">
                  {preset.name}
                </p>
                <p className="text-xs text-rosepine-muted mb-5 leading-relaxed">
                  {preset.description}
                </p>

                {/* Feature List */}
                <ul className="mt-auto space-y-2">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-rosepine-subtle"
                    >
                      <Check
                        size={14}
                        className="flex-shrink-0 text-rosepine-foam"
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
