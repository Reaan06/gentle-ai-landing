import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Terminal, Monitor, Apple, CheckCircle2, Zap } from 'lucide-react';
import { siteData } from '../data/site';

function CodeBlock({ code, name }: { code: string; name: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#1c1c1e] rounded-xl border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-text-secondary font-medium">{name}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-text-tertiary hover:text-text-primary transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="text-sm text-text-secondary overflow-x-auto"><code>{code}</code></pre>
    </div>
  );
}

function StepCode({ code, name }: { code: string; name: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#1c1c1e] rounded-xl border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-text-secondary font-medium">{name}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-text-tertiary hover:text-text-primary transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="text-sm text-text-secondary overflow-x-auto"><code>{code}</code></pre>
    </div>
  );
}

const quickStartSteps = [
  {
    number: 1,
    title: 'Prerequisites',
    description: 'Make sure you have the required tools installed.',
    code: '# You need:\n# - Go 1.24+ (for go install)\n# - OR Homebrew (for brew install)\n# - OR curl (for quick install)\n\ngo version  # Verify Go is installed',
    codeName: 'Check prerequisites',
  },
  {
    number: 2,
    title: 'Install Gentle-AI',
    description: 'Choose your preferred installation method.',
    code: '# Quick install (recommended)\ncurl -fsSL https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.sh | bash\n\n# OR via Homebrew\nbrew tap Gentleman-Programming/homebrew-tap\nbrew install gentle-ai',
    codeName: 'Install',
  },
  {
    number: 3,
    title: 'Run Gentle-AI',
    description: 'Launch the TUI and select your agent.',
    code: '# Launch the interactive TUI\ngentle-ai\n\n# Or run with a specific agent\ngentle-ai install --agent claude\n\ngentle-ai install --agent opencode',
    codeName: 'Run',
  },
  {
    number: 4,
    title: 'Initialize SDD',
    description: 'Set up Spec-Driven Development in your project.',
    code: '# Navigate to your project\ncd your-project\n\n# Initialize SDD context\n# (This detects your stack and testing capabilities)\n/sdd-init\n\n# Refresh skill registry\ngentle-ai skill-registry refresh',
    codeName: 'Initialize',
  },
  {
    number: 5,
    title: 'Start Building',
    description: "You're ready! Your AI agent is now supercharged.",
    code: '# Your agent now has:\n# - Persistent memory (Engram)\n# - Structured workflow (SDD)\n# - Curated skills\n# - Living documentation (Context7)\n# - Senior architect persona\n\n# Try a quick command:\n/sdd-new my-feature',
    codeName: 'Start',
  },
];

export default function Installation() {
  const [activeTab, setActiveTab] = useState<'macos' | 'windows'>('macos');

  return (
    <section id="install" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Install <span className="text-accent">in Seconds</span>
          </h2>
          <p className="text-text-secondary">
            One command. That's it. Your AI agent is now supercharged.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center gap-8 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab('macos')}
              className={`flex items-center gap-2 pb-3 -mb-px border-b-2 font-medium transition-colors ${
                activeTab === 'macos'
                  ? 'border-accent text-text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <Apple size={18} />
              macOS / Linux
            </button>
            <button
              onClick={() => setActiveTab('windows')}
              className={`flex items-center gap-2 pb-3 -mb-px border-b-2 font-medium transition-colors ${
                activeTab === 'windows'
                  ? 'border-accent text-text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <Monitor size={18} />
              Windows
            </button>
          </div>

          {/* Code Blocks */}
          <div className="space-y-4">
            {siteData.installation[activeTab].commands.map((cmd) => (
              <CodeBlock key={cmd.name} code={cmd.code} name={cmd.name} />
            ))}
          </div>

          {/* Post Install */}
          <div className="mt-8 p-6 rounded-2xl bg-bg-card border border-border">
            <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
              <Terminal size={18} className="text-accent" />
              After Installation
            </h3>
            <div className="space-y-3 text-sm text-text-secondary">
              <p>
                <span className="text-accent font-mono">/sdd-init</span> — Detect your project's stack and testing capabilities
              </p>
              <p>
                <span className="text-accent font-mono">gentle-ai skill-registry refresh</span> — Scan and index installed skills
              </p>
            </div>
          </div>

          {/* Quick Start */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold tracking-tight text-text-primary mb-2 text-center">
              Quick <span className="text-accent">Start</span>
            </h3>
            <p className="text-text-secondary text-center mb-10">
              From zero to supercharged in 5 minutes.
            </p>

            <div className="space-y-8">
              {quickStartSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-semibold">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-text-primary mb-2">
                        {step.title}
                      </h4>
                      <p className="text-text-secondary mb-4">
                        {step.description}
                      </p>
                      <StepCode code={step.code} name={step.codeName} />
                    </div>
                  </div>
                  {index < quickStartSteps.length - 1 && (
                    <div className="absolute left-5 top-12 w-px h-8 bg-border" />
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 p-6 rounded-2xl bg-bg-card border border-border flex items-start gap-4"
            >
              <CheckCircle2 size={24} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-text-primary mb-1 flex items-center gap-2">
                  You're all set!
                  <Zap size={16} className="text-accent" />
                </h4>
                <p className="text-sm text-text-secondary">
                  Your AI agent now has persistent memory, structured workflows, curated skills, and a senior architect persona. Start building something amazing.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
