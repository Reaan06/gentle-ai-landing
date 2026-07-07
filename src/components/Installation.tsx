import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Terminal, Monitor, Apple } from 'lucide-react';
import { siteData } from '../data/site';

function CodeBlock({ code, name }: { code: string; name: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-rosepine-subtle font-medium">{name}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-rosepine-muted hover:text-rosepine-iris transition-colors"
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
      <pre className="text-sm text-rosepine-foam overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function Installation() {
  const [activeTab, setActiveTab] = useState<'macos' | 'windows'>('macos');

  return (
    <section id="install" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-rosepine-foam to-rosepine-pine bg-clip-text text-transparent">
              Install
            </span>
            <span className="text-rosepine-text"> in Seconds</span>
          </h2>
          <p className="text-rosepine-muted">
            One command. That's it. Your AI agent is now supercharged.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center gap-2 mb-8">
            <button
              onClick={() => setActiveTab('macos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'macos'
                  ? 'bg-rosepine-iris text-rosepine-base shadow-lg shadow-rosepine-iris/25'
                  : 'bg-rosepine-surface text-rosepine-subtle hover:text-rosepine-text border border-rosepine-highlight-med/50'
              }`}
            >
              <Apple size={18} />
              macOS / Linux
            </button>
            <button
              onClick={() => setActiveTab('windows')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'windows'
                  ? 'bg-rosepine-iris text-rosepine-base shadow-lg shadow-rosepine-iris/25'
                  : 'bg-rosepine-surface text-rosepine-subtle hover:text-rosepine-text border border-rosepine-highlight-med/50'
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
          <div className="mt-8 p-6 rounded-2xl bg-rosepine-surface/50 border border-rosepine-highlight-med/30">
            <h3 className="text-lg font-bold text-rosepine-text mb-3 flex items-center gap-2">
              <Terminal size={18} className="text-rosepine-iris" />
              After Installation
            </h3>
            <div className="space-y-3 text-sm text-rosepine-muted">
              <p>
                <span className="text-rosepine-foam font-mono">/sdd-init</span> — Detect your project's stack and testing capabilities
              </p>
              <p>
                <span className="text-rosepine-foam font-mono">gentle-ai skill-registry refresh</span> — Scan and index installed skills
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
