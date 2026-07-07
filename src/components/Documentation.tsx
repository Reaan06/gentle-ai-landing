import { BookOpen, Layers, Terminal, Database, Monitor, ExternalLink, FileText } from 'lucide-react';

const docs = [
  {
    icon: BookOpen,
    title: 'Quickstart',
    description: 'Get up and running in under 5 minutes. Prerequisites, installation, and first run.',
    href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/quickstart.md',
  },
  {
    icon: FileText,
    title: 'Architecture',
    description: 'Deep dive into the codebase structure, testing commands, and design patterns.',
    href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/architecture.md',
  },
  {
    icon: Layers,
    title: 'Components',
    description: 'All 8 components, 20+ skills, and 4 presets explained in detail.',
    href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/components.md',
  },
  {
    icon: Terminal,
    title: 'Usage',
    description: 'Full CLI/TUI reference with all commands and options.',
    href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/usage.md',
  },
  {
    icon: Database,
    title: 'Engram',
    description: 'Persistent memory commands, MCP tools, and team sharing.',
    href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/engram.md',
  },
  {
    icon: Monitor,
    title: 'Platforms',
    description: 'OS support matrix, Windows config paths, and platform-specific notes.',
    href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/platforms.md',
  },
];

export default function Documentation() {
  return (
    <section id="docs" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-rosepine-gold to-rosepine-love bg-clip-text text-transparent">
              Documentation
            </span>
          </h2>
          <p className="text-rosepine-muted max-w-2xl mx-auto">
            Comprehensive docs to help you master every feature. From quickstart to advanced architecture.
          </p>
        </div>

        {/* Docs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docs.map((doc) => {
            const Icon = doc.icon;
            return (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-rosepine-surface/50 border border-rosepine-highlight-med/30 hover:border-rosepine-gold/30 transition-all duration-300 hover:shadow-xl hover:shadow-rosepine-gold/10 block hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rosepine-gold/20 to-rosepine-love/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-rosepine-gold" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-rosepine-text mb-2 flex items-center gap-2">
                  {doc.title}
                  <ExternalLink size={14} className="text-rosepine-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>

                {/* Description */}
                <p className="text-sm text-rosepine-muted leading-relaxed">
                  {doc.description}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
