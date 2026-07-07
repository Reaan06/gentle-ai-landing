import { Heart, ExternalLink, Code2, Play, Tv, Briefcase } from 'lucide-react';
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
    <footer className="pt-20 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        {/* Creator (compact inline) */}
        <section id="creator" className="flex flex-col md:flex-row items-center justify-between gap-6 py-10 border-b border-border">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-text-primary font-semibold">{siteData.creator.name}</p>
              <p className="text-sm text-text-tertiary">{siteData.creator.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {creatorSocials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-card transition-colors"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              );
            })}
          </div>
        </section>

        {/* Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg text-text-primary tracking-tight">
              Gentle<span className="text-accent">AI</span>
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
                className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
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
              className="p-2 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-card transition-colors"
            >
              <Code2 size={18} strokeWidth={1.5} />
            </a>
            <a
              href="https://www.youtube.com/@gentlemanprogramming"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-card transition-colors"
            >
              <Play size={18} strokeWidth={1.5} />
            </a>
            <a
              href="https://twitch.tv/gentleman_programming"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-card transition-colors"
            >
              <Tv size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pb-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-text-tertiary flex items-center justify-center gap-2">
            Made with <Heart size={14} className="text-accent" /> by Gentleman Programming • MIT License
          </p>
        </div>
      </div>
    </footer>
  );
}
