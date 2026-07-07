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
    <section id="docs" className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
            <span className="text-accent">Documentation</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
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
                className="group p-6 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition-colors duration-300 block"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mb-4">
                  <Icon size={24} strokeWidth={1.5} className="text-accent" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
                  {doc.title}
                  <ExternalLink size={14} className="text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed">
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
