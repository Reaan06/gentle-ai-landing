export const siteData = {
  name: "Gentle-AI",
  tagline: "The AI Coding Ecosystem",
  description:
    "Transform any AI coding agent from a code-completing chatbot into a structured, memory-powered development partner.",
  github: "https://github.com/Gentleman-Programming/gentle-ai",
  youtube: "https://www.youtube.com/@gentlemanprogramming",
  twitch: "https://twitch.tv/gentleman_programming",
  creator: {
    name: "Alan Buscaglia",
    handle: "Gentleman Programming",
    title: "Lead Frontend Architect, Angular GDE & Microsoft MVP",
    youtube: "123K subscribers",
    videos: "840+ videos",
    views: "11M+ views",
    bio: "Alan Buscaglia is the creator of Gentleman Programming, a thriving community where he creates educational content, mentors developers, and shares insights on advanced software architecture patterns. As an Angular Google Developer Expert and Microsoft MVP, he brings deep expertise in cutting-edge front-end technologies and enterprise-scale software architecture.",
  },
  features: [
    {
      id: "engram",
      title: "Engram",
      subtitle: "Persistent Memory",
      description:
        "Auto-saves decisions, bugs, and context between sessions. Your AI remembers everything.",
      icon: "brain",
      color: "iris",
    },
    {
      id: "sdd",
      title: "SDD",
      subtitle: "Spec-Driven Development",
      description:
        "Structured workflow: Explore → Propose → Specify → Design → Implement → Verify. 11 phases with isolated sub-agents.",
      icon: "workflow",
      color: "foam",
    },
    {
      id: "skills",
      title: "Skills",
      subtitle: "Curated Patterns",
      description:
        "23+ embedded skills for React 19, Angular, TypeScript, Go, testing, and more. Load them on demand.",
      icon: "puzzle",
      color: "love",
    },
    {
      id: "mcp",
      title: "MCP Servers",
      subtitle: "Living Documentation",
      description:
        "Context7 for real-time framework docs. Engram for cross-session memory. Connected via Model Context Protocol.",
      icon: "server",
      color: "gold",
    },
    {
      id: "persona",
      title: "Persona",
      subtitle: "Senior Architect",
      description:
        "A teaching persona that doesn't just complete code — it explains WHY. 15+ years of architectural wisdom.",
      icon: "user",
      color: "rose",
    },
    {
      id: "agents",
      title: "16 Agents",
      subtitle: "Universal Support",
      description:
        "Claude Code, OpenCode, Cursor, Gemini CLI, VS Code Copilot, Codex, Windsurf, and 9 more.",
      icon: "cpu",
      color: "pine",
    },
  ],
  agents: [
    "Claude Code",
    "OpenCode",
    "Cursor",
    "Gemini CLI",
    "VS Code Copilot",
    "Codex",
    "Windsurf",
    "Kilo Code",
    "Antigravity",
    "Kimi Code",
    "Qwen Code",
    "Kiro IDE",
    "OpenClaw",
    "Trae",
    "Pi",
    "Hermes",
  ],
  installation: {
    macos: {
      label: "macOS / Linux",
      commands: [
        {
          name: "Quick Install",
          code: 'curl -fsSL https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.sh | bash',
        },
        {
          name: "Homebrew",
          code: "brew tap Gentleman-Programming/homebrew-tap\nbrew trust --formula gentleman-programming/tap/gentle-ai\nbrew install gentle-ai",
        },
        {
          name: "Go Install",
          code: "go install github.com/gentleman-programming/gentle-ai/cmd/gentle-ai@latest",
        },
      ],
    },
    windows: {
      label: "Windows",
      commands: [
        {
          name: "PowerShell",
          code: "irm https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/scripts/install.ps1 | iex",
        },
        {
          name: "Scoop",
          code: 'scoop bucket add gentleman https://github.com/Gentleman-Programming/scoop-bucket\nscoop install gentle-ai',
        },
      ],
    },
  },
  sddPhases: [
    { name: "Init", description: "Detect stack and testing capabilities" },
    { name: "Explore", description: "Investigate the codebase and think through ideas" },
    { name: "Propose", description: "Create change proposals with intent and scope" },
    { name: "Spec", description: "Write detailed specifications" },
    { name: "Design", description: "Create technical architecture" },
    { name: "Tasks", description: "Break down into implementation tasks" },
    { name: "Apply", description: "Implement code changes" },
    { name: "Verify", description: "Validate against specs" },
    { name: "Archive", description: "Close and persist final state" },
  ],
  presets: [
    {
      name: "full-gentleman",
      label: "Full Gentleman",
      description: "Everything: Engram + SDD + Skills + MCP + Persona",
    },
    {
      name: "ecosystem-only",
      label: "Ecosystem Only",
      description: "Core: Engram + SDD + Skills",
    },
    {
      name: "minimal",
      label: "Minimal",
      description: "Just Engram + SDD",
    },
    {
      name: "custom",
      label: "Custom",
      description: "Pick what you need",
    },
  ],
};
