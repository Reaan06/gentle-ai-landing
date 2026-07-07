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
    <section id="tui-demo" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">See the </span>
            <span className="bg-gradient-to-r from-rosepine-foam to-rosepine-pine bg-clip-text text-transparent">
              TUI in Action
            </span>
          </h2>
          <p className="text-rosepine-muted">
            A clean terminal interface to pick your agent and preset in seconds.
          </p>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="rounded-2xl overflow-hidden border border-rosepine-highlight-med/50 bg-rosepine-surface/80 shadow-2xl shadow-rosepine-iris/10"
        >
          {/* Title Bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-rosepine-highlight-low/60 border-b border-rosepine-highlight-med/40">
            <span className="w-3 h-3 rounded-full bg-rosepine-love/80" />
            <span className="w-3 h-3 rounded-full bg-rosepine-gold/80" />
            <span className="w-3 h-3 rounded-full bg-rosepine-foam/80" />
            <span className="ml-2 flex items-center gap-2 text-xs text-rosepine-subtle font-mono">
              <Terminal size={12} className="text-rosepine-foam" />
              gentle-ai — Terminal
            </span>
          </div>

          {/* Terminal Body */}
          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm leading-relaxed text-rosepine-foam whitespace-pre [text-shadow:0_0_8px_rgba(156,207,216,0.25)]">
              {tuiArt}
            </pre>
            <p className="mt-4 font-mono text-sm text-rosepine-iris [text-shadow:0_0_8px_rgba(196,167,231,0.3)]">
              <span className="text-rosepine-foam">$</span> gentle-ai install --agent claude --preset full-gentleman
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
