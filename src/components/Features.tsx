import { Brain, Workflow, Puzzle, Server, User, Cpu, type LucideIcon } from 'lucide-react';
import { siteData } from '../data/site';

const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  workflow: Workflow,
  puzzle: Puzzle,
  server: Server,
  user: User,
  cpu: Cpu,
};

const colorMap: Record<string, string> = {
  iris: 'from-rosepine-iris to-rosepine-iris/50',
  foam: 'from-rosepine-foam to-rosepine-foam/50',
  love: 'from-rosepine-love to-rosepine-love/50',
  gold: 'from-rosepine-gold to-rosepine-gold/50',
  rose: 'from-rosepine-rose to-rosepine-rose/50',
  pine: 'from-rosepine-pine to-rosepine-pine/50',
};

const glowMap: Record<string, string> = {
  iris: 'hover:shadow-rosepine-iris/20',
  foam: 'hover:shadow-rosepine-foam/20',
  love: 'hover:shadow-rosepine-love/20',
  gold: 'hover:shadow-rosepine-gold/20',
  rose: 'hover:shadow-rosepine-rose/20',
  pine: 'hover:shadow-rosepine-pine/20',
};

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">Everything You Need to </span>
            <span className="bg-gradient-to-r from-rosepine-iris to-rosepine-foam bg-clip-text text-transparent">
              Supercharge
            </span>
            <span className="text-rosepine-text"> Your AI</span>
          </h2>
          <p className="text-rosepine-muted max-w-2xl mx-auto">
            Gentle-AI doesn't install agents — it transforms them. Every component works together to create a development experience that remembers, learns, and guides.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.features.map((feature) => {
            const Icon: LucideIcon = iconMap[feature.icon] || Brain;
            return (
              <div
                key={feature.id}
                className={`group relative p-6 rounded-2xl bg-rosepine-surface/50 border border-rosepine-highlight-med/30 hover:border-rosepine-iris/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${glowMap[feature.color]}`}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[feature.color]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {Icon && <Icon size={24} className="text-rosepine-base" />}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-rosepine-text mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-rosepine-iris mb-3">
                  {feature.subtitle}
                </p>

                {/* Description */}
                <p className="text-rosepine-muted text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-rosepine-iris/5 to-transparent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
