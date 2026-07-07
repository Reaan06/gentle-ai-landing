import { Heart, Quote, Play, Tv, Briefcase, Code2 } from 'lucide-react';

export default function Tribute() {
  return (
    <section id="creator" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">The </span>
            <span className="bg-gradient-to-r from-rosepine-gold to-rosepine-love bg-clip-text text-transparent">
              Creator
            </span>
          </h2>
          <p className="text-rosepine-muted">
            Built with passion by a developer who cares about the community
          </p>
        </div>

        {/* Creator Card */}
        <div className="relative p-8 sm:p-10 rounded-3xl bg-rosepine-surface/80 border border-rosepine-highlight-med/30 overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-rosepine-iris/5 via-transparent to-rosepine-love/5 pointer-events-none" />

          <div className="relative flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-rosepine-iris via-rosepine-foam to-rosepine-love p-1">
                <div className="w-full h-full rounded-full bg-rosepine-surface flex items-center justify-center overflow-hidden">
                  <div className="text-4xl font-bold bg-gradient-to-br from-rosepine-iris to-rosepine-foam bg-clip-text text-transparent">
                    AB
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-rosepine-text mb-1">
                Alan Buscaglia
              </h3>
              <p className="text-rosepine-iris font-medium mb-3">
                Lead Frontend Architect • Angular GDE • Microsoft MVP
              </p>
              <p className="text-rosepine-muted text-sm leading-relaxed mb-6">
                Alan Buscaglia is the creator of Gentleman Programming, a thriving community where he creates educational content, mentors developers, and shares insights on advanced software architecture patterns. As an Angular Google Developer Expert and Microsoft MVP, he brings deep expertise in cutting-edge front-end technologies and enterprise-scale software architecture.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-rosepine-text">123K</div>
                  <div className="text-xs text-rosepine-muted">Subscribers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rosepine-text">840+</div>
                  <div className="text-xs text-rosepine-muted">Videos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rosepine-text">11M+</div>
                  <div className="text-xs text-rosepine-muted">Views</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <a
                  href="https://www.youtube.com/@gentlemanprogramming"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
                >
                  <Play size={16} />
                  YouTube
                </a>
                <a
                  href="https://twitch.tv/gentleman_programming"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 transition-all text-sm font-medium"
                >
                  <Tv size={16} />
                  Twitch
                </a>
                <a
                  href="https://www.linkedin.com/in/alanbuscaglia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 transition-all text-sm font-medium"
                >
                  <Briefcase size={16} />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Gentleman-Programming"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rosepine-highlight-med/50 border border-rosepine-highlight-med text-rosepine-text hover:bg-rosepine-iris/10 hover:border-rosepine-iris/30 transition-all text-sm font-medium"
                >
                  <Code2 size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Quote */}
          <div className="mt-8 pt-8 border-t border-rosepine-highlight-med/30">
            <div className="flex items-start gap-3">
              <Quote size={24} className="text-rosepine-gold flex-shrink-0 mt-1" />
              <div>
                <p className="text-rosepine-subtle italic leading-relaxed">
                  "Acá encontrarás contenido técnico sin relleno para developers que buscan crecer de verdad."
                </p>
                <p className="text-rosepine-muted text-sm mt-2">
                  — Alan Buscaglia, Gentleman Programming
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Heart */}
        <div className="mt-8 text-center">
          <p className="text-rosepine-muted text-sm flex items-center justify-center gap-2">
            Made with <Heart size={14} className="text-rosepine-love" /> by the Gentleman Programming community
          </p>
        </div>
      </div>
    </section>
  );
}
