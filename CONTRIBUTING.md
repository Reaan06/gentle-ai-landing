# Contributing to Gentle-AI Landing

Thanks for your interest in contributing! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/gentle-ai-landing.git
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a branch for your changes:
   ```bash
   git checkout -b feat/your-feature
   ```

## Development

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production (tsc + vite) |
| `npm run lint` | Run linter (oxlint) |
| `npm run preview` | Preview production build |

## Code Style

- **TypeScript** — strict mode enabled
- **Tailwind CSS** — utility classes, no custom CSS unless necessary
- **Components** — functional components with hooks
- **Naming** — PascalCase for components, camelCase for functions/variables

### Color Palette

We use a minimalist dark theme. Color tokens are defined in `src/index.css`:

```css
--color-bg: #000000;
--color-accent: #2997ff;
--color-text-primary: #ffffff;
--color-text-secondary: rgba(255, 255, 255, 0.6);
```

Use these tokens, not hardcoded values.

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

feat     New feature
fix      Bug fix
docs     Documentation
style    Code style (formatting, etc.)
refactor Code refactoring
test     Adding tests
chore    Maintenance
```

Examples:
```
feat(hero): add count-up animation
fix(nav): correct mobile menu toggle
docs: update contributing guidelines
```

## Pull Request Process

1. **Branch naming**: `feat/`, `fix/`, `docs/`, `chore/`
2. **One feature per PR** — keep changes focused
3. **Update documentation** if your change affects user-facing behavior
4. **Test your changes**:
   ```bash
   npm run build
   npm run lint
   ```
5. **Write a clear PR description** explaining what and why

### PR Title

Use the same convention as commits:

```
feat(hero): add scroll animations
```

## Reporting Issues

### Bug Reports

Include:
- Browser and version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

### Feature Requests

Include:
- Clear description of the feature
- Use case (why is this needed?)
- Possible implementation approach

## Code of Conduct

Be respectful, inclusive, and constructive. We're here to build something great together.

## Questions?

Open an issue or reach out on [GitHub Discussions](https://github.com/Gentleman-Programming/gentle-ai-landing/discussions).
