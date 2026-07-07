import { useState } from 'react';
import { Menu, X, ExternalLink, Code2 } from 'lucide-react';

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#agents', label: 'Agents' },
  { href: '#install', label: 'Install' },
  { href: '#sdd', label: 'SDD' },
  { href: '#docs', label: 'Docs' },
  { href: '#guide', label: 'Guide' },
  { href: '#creator', label: 'Creator' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-rosepine-base/80 backdrop-blur-xl border-b border-rosepine-highlight-med/50 shadow-lg shadow-rosepine-base/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rosepine-iris to-rosepine-foam flex items-center justify-center text-rosepine-base font-bold text-sm group-hover:scale-110 transition-transform">
              G
            </div>
            <span className="font-bold text-lg text-rosepine-text">
              Gentle<span className="text-rosepine-iris">AI</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm text-rosepine-subtle hover:text-rosepine-text hover:bg-rosepine-highlight-low/50 transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* GitHub Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/Gentleman-Programming/gentle-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rosepine-highlight-med/50 text-rosepine-text hover:bg-rosepine-iris/20 hover:text-rosepine-iris transition-all text-sm font-medium"
            >
              <Code2 size={16} />
              GitHub
              <ExternalLink size={12} className="opacity-50" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="md:hidden p-2 rounded-lg text-rosepine-subtle hover:text-rosepine-text hover:bg-rosepine-highlight-low/50 transition-all"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-rosepine-highlight-med/50 bg-rosepine-base/95 backdrop-blur-xl ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-4 py-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 rounded-lg text-sm text-rosepine-subtle hover:text-rosepine-text hover:bg-rosepine-highlight-low/50 transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
