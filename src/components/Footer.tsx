import { Heart, ExternalLink, Code2, Play, Tv, Briefcase, Quote } from 'lucide-react';
import { siteData } from '../data/site';

const footerLinks = [
  { label: 'GitHub', href: 'https://github.com/Gentleman-Programming/gentle-ai' },
  { label: 'YouTube', href: 'https://www.youtube.com/@gentlemanprogramming' },
  { label: 'Twitch', href: 'https://twitch.tv/gentleman_programming' },
  { label: 'Documentation', href: 'https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/intended-usage.md' },
];

const creatorSocials = [
  { href: 'https://www.youtube.com/@gentlemanprogramming', label: 'YouTube', icon: Play },
  { href: 'https://twitch.tv/gentleman_programming', label: 'Twitch', icon: Tv },
  { href: 'https://www.linkedin.com/in/alanbuscaglia/', label: 'LinkedIn', icon: Briefcase },
  { href: 'https://github.com/Gentleman-Programming', label: 'GitHub', icon: Code2 },
];

export default function Footer() {
  return (
    <footer className="pt-16 px-4 sm:px-6 lg:px-8 border-t border-rosepine-highlight-med/30">
      <div className="max-w-7xl mx-auto">
        {/* Compact Creator Section */}
        <section id="creator" className="py-12 text-center border-b border-rosepine-highlight-med/20">
          <h2 className="text-2xl font-bold text-rosepine-text mb-1">
            {siteData.creator.name}
          </h2>
          <p className="text-sm text-rosepine-iris mb-5">
            {siteData.creator.title}
          </p>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-3 mb-6">
            {creatorSocials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-lg text-rosepine-muted hover:text-rosepine-text hover:bg-rosepine-highlight-low/50 transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          {/* Quote */}
          <div className="flex items-start justify-center gap-3 max-w-xl mx-auto">
            <Quote size={20} className="text-rosepine-gold flex-shrink-0 mt-0.5" />
            <p className="text-rosepine-subtle italic leading-relaxed">
              "Acá encontrarás contenido técnico sin relleno para developers que buscan crecer de verdad."
              <span className="block text-rosepine-muted text-sm not-italic mt-2">
                — {siteData.creator.handle}
              </span>
            </p>
          </div>
        </section>

        {/* Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rosepine-iris to-rosepine-foam flex items-center justify-center text-rosepine-base font-bold text-sm">
              G
            </div>
            <span className="font-bold text-lg text-rosepine-text">
              Gentle<span className="text-rosepine-iris">AI</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-rosepine-muted hover:text-rosepine-text transition-colors"
              >
                {link.label}
                <ExternalLink size={10} className="opacity-50" />
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Gentleman-Programming/gentle-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-rosepine-muted hover:text-rosepine-text hover:bg-rosepine-highlight-low/50 transition-all"
            >
              <Code2 size={18} />
            </a>
            <a
              href="https://www.youtube.com/@gentlemanprogramming"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-rosepine-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <Play size={18} />
            </a>
            <a
              href="https://twitch.tv/gentleman_programming"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-rosepine-muted hover:text-purple-400 hover:bg-purple-400/10 transition-all"
            >
              <Tv size={18} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pb-8 pt-8 border-t border-rosepine-highlight-med/20 text-center">
          <p className="text-sm text-rosepine-muted flex items-center justify-center gap-2">
            Made with <Heart size={14} className="text-rosepine-love" /> by Gentleman Programming • MIT License
          </p>
        </div>
      </div>
    </footer>
  );
}
