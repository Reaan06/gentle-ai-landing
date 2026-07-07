import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const tuiArt = `╭─────────────────────────────────╮
│  Gentle-AI — AI Coding Ecosystem │
├─────────────────────────────────┤
│  > Select your agent:           │
│    [1] Claude Code              │
│    [2] OpenCode                 │
│    [3] Cursor                   │
│    [4] Gemini CLI               │
│    ...                          │
│                                 │
│  > Select preset:               │
│    [1] Full Gentleman (recommended) │
│    [2] Ecosystem Only           │
│    [3] Minimal                  │
│    [4] Custom                   │
╰─────────────────────────────────╯`;

export default function TuiDemo() {
  return (
    <section id="tui-demo" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            See the <span className="text-accent">TUI in Action</span>
          </h2>
          <p className="text-text-secondary">
            A clean terminal interface to pick your agent and preset in seconds.
          </p>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="rounded-2xl overflow-hidden border border-border bg-[#1c1c1e]"
        >
          {/* Title Bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]/80" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]/80" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]/80" />
            <span className="ml-2 flex items-center gap-2 text-xs text-text-tertiary font-mono">
              <Terminal size={12} className="text-text-secondary" />
              gentle-ai — Terminal
            </span>
          </div>

          {/* Terminal Body */}
          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm leading-relaxed text-[#30d158] whitespace-pre">
              {tuiArt}
            </pre>
            <p className="mt-4 font-mono text-sm text-text-secondary">
              <span className="text-text-primary">$</span> gentle-ai install --agent claude --preset full-gentleman
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
