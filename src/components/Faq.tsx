import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What AI agents does Gentle-AI support?',
    answer:
      '16 agents including Claude Code, OpenCode, Cursor, Gemini CLI, VS Code Copilot, Codex, Windsurf, and more.',
  },
  {
    question: 'Do I need to know Go to use Gentle-AI?',
    answer:
      'No. You can install via curl, Homebrew, or npm. Go is optional.',
  },
  {
    question: 'What is SDD?',
    answer:
      'Spec-Driven Development — a structured workflow with 11 phases from exploration to verification, ensuring systematic quality.',
  },
  {
    question: 'Is it free?',
    answer: 'Yes. Gentle-AI is open source under the MIT License.',
  },
  {
    question: 'Can I customize which features to enable?',
    answer:
      'Yes. Use presets: Full Gentleman, Ecosystem Only, Minimal, or Custom to pick exactly what you need.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-rosepine-text">Frequently Asked </span>
            <span className="bg-gradient-to-r from-rosepine-foam to-rosepine-pine bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-rosepine-muted">
            Everything you need to know before getting started.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-rosepine-surface/50 border border-rosepine-highlight-med/30 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-rosepine-highlight-low/40 transition-colors"
                >
                  <span className="font-medium text-rosepine-text">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`flex-shrink-0 text-rosepine-iris transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-rosepine-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
