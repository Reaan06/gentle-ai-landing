import { motion } from 'framer-motion';

const agentCategories: { name: string; agents: string[] }[] = [
  {
    name: 'IDE Agents',
    agents: ['Claude Code', 'Cursor', 'VS Code Copilot', 'Windsurf', 'Kiro IDE', 'Trae'],
  },
  {
    name: 'CLI Agents',
    agents: ['OpenCode', 'Gemini CLI', 'Codex', 'Kilo Code', 'OpenClaw'],
  },
  {
    name: 'Emerging',
    agents: ['Antigravity', 'Kimi Code', 'Qwen Code', 'Pi', 'Hermes'],
  },
];

export default function Agents() {
  return (
    <section id="agents" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Supports <span className="text-accent">16 Agents</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
            One ecosystem, every agent. Gentle-AI works with the tools you already love.
          </p>
        </motion.div>

        {/* Categorized Agents */}
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          {agentCategories.map((category) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Category Header */}
              <h3 className="text-xs uppercase tracking-wider text-text-tertiary mb-5">
                {category.name}
              </h3>

              {/* Agents Grid */}
              <div className="flex flex-wrap gap-3">
                {category.agents.map((agent, index) => (
                  <motion.span
                    key={agent}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04, duration: 0.4 }}
                    className="px-4 py-2 rounded-full bg-bg-card border border-border text-sm text-text-secondary hover:border-accent hover:text-text-primary transition-colors cursor-default"
                  >
                    {agent}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Agent Count */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-text-tertiary text-sm"
        >
          ...and more added with every release
        </motion.p>
      </div>
    </section>
  );
}
