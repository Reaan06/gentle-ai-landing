const problems = [
  {
    title: 'Context Amnesia',
    description:
      'Every new chat starts from zero. Your AI forgets architecture decisions, past bugs, and team conventions.',
  },
  {
    title: 'Chaotic Workflows',
    description:
      'No structure, no specs, no verification. Code gets written and pushed without systematic quality gates.',
  },
  {
    title: 'Tool Sprawl',
    description:
      'Juggling 10+ tools for memory, testing, code review, and deployment. Nothing talks to each other.',
  },
];

export default function LandingProblem() {
  return (
    <section id="problems" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-rosepine-love to-rosepine-iris bg-clip-text text-transparent">
              The Problem
            </span>
          </h2>
          <p className="text-rosepine-muted max-w-2xl mx-auto">
            Most teams give their AI agent free rein and wonder why quality drifts. These are the three forces working against you.
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="group relative p-6 rounded-2xl bg-rosepine-surface/50 border border-rosepine-highlight-med/30 hover:border-rosepine-love/30 transition-all duration-300 hover:shadow-xl hover:shadow-rosepine-love/10 hover:-translate-y-1"
            >
              <h3 className="text-xl font-bold text-rosepine-text mb-3">
                {problem.title}
              </h3>
              <p className="text-rosepine-muted text-sm leading-relaxed">
                {problem.description}
              </p>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-rosepine-love/5 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
