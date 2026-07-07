import { motion } from 'framer-motion';
import { siteData } from '../data/site';

const agentColors: Record<string, string> = {
  'Claude Code': 'from-orange-400 to-amber-500',
  'OpenCode': 'from-violet-400 to-purple-500',
  'Cursor': 'from-blue-400 to-cyan-500',
  'Gemini CLI': 'from-blue-500 to-indigo-500',
  'VS Code Copilot': 'from-teal-400 to-emerald-500',
  'Codex': 'from-green-400 to-lime-500',
  'Windsurf': 'from-cyan-400 to-sky-500',
  'Kilo Code': 'from-pink-400 to-rose-500',
  'Antigravity': 'from-purple-400 to-fuchsia-500',
  'Kimi Code': 'from-rosepine-iris to-rosepine-foam',
  'Qwen Code': 'from-rosepine-foam to-rosepine-pine',
  'Kiro IDE': 'from-rosepine-gold to-amber-500',
  'OpenClaw': 'from-rosepine-love to-pink-500',
  'Trae': 'from-rosepine-rose to-red-500',
  'Pi': 'from-emerald-400 to-teal-500',
  'Hermes': 'from-amber-400 to-orange-500',
};

export default function Agents() {
  return (
    <section id="agents" className="py-24 px-4 sm:px-6 lg:px-8 bg-rosepine-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">Supports </span>
            <span className="bg-gradient-to-r from-rosepine-love to-rosepine-gold bg-clip-text text-transparent">
              16 Agents
            </span>
          </h2>
          <p className="text-rosepine-muted max-w-2xl mx-auto">
            One ecosystem, every agent. Gentle-AI works with the tools you already love.
          </p>
        </motion.div>

        {/* Agents Grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {siteData.agents.map((agent, index) => (
            <motion.div
              key={agent}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`px-5 py-3 rounded-xl bg-gradient-to-r ${agentColors[agent] || 'from-rosepine-iris to-rosepine-foam'} text-rosepine-base font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow cursor-default`}
            >
              {agent}
            </motion.div>
          ))}
        </div>

        {/* Agent Count */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-rosepine-muted text-sm"
        >
          ...and more added with every release
        </motion.p>
      </div>
    </section>
  );
}
