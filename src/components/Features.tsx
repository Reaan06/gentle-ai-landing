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

export default function Features() {
  return (
    <section id="features" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Everything You Need to{' '}
            <span className="text-accent">Supercharge</span> Your AI
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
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
                className="group p-8 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition-colors duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mb-5">
                  {Icon && <Icon size={24} strokeWidth={1.5} className="text-accent" />}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-text-primary mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-tertiary mb-3">
                  {feature.subtitle}
                </p>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
