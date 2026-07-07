import { Brain, GitBranch, Boxes, type LucideIcon } from 'lucide-react';

const problems: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Context Amnesia',
    description:
      'Every new chat starts from zero. Your AI forgets architecture decisions, past bugs, and team conventions.',
    icon: Brain,
  },
  {
    title: 'Chaotic Workflows',
    description:
      'No structure, no specs, no verification. Code gets written and pushed without systematic quality gates.',
    icon: GitBranch,
  },
  {
    title: 'Tool Sprawl',
    description:
      'Juggling 10+ tools for memory, testing, code review, and deployment. Nothing talks to each other.',
    icon: Boxes,
  },
];

export default function LandingProblem() {
  return (
    <section id="problems" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            The Problem
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Most teams give their AI agent free rein and wonder why quality drifts. These are the three forces working against you.
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className="group p-8 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mb-5">
                  <Icon size={24} strokeWidth={1.5} className="text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {problem.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
