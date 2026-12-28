// Bilingual content data grows with the portfolio, not with logic.
// oxlint-disable max-lines

import type { Content } from './schema.ts';

export const portfolio = {
  name: 'Renke Brixel',
  location: {
    en: 'Hamburg, Germany',
    de: 'Hamburg, Deutschland',
  },
  emailEncoded: 'cmVua2UuYnJpeGVsK3BvcnRmb2xpb0BnbWFpbC5jb20=',
  github: 'https://github.com/ReynkeDeVos',
  linkedin: 'https://www.linkedin.com/in/rbrixel/',
  portrait: {
    src: '/images/renke-portrait.avif',
    alt: { en: 'Portrait of Renke Brixel', de: 'Porträt von Renke Brixel' },
    width: 480,
    height: 480,
  },
  fullPortrait: {
    src: '/images/renke-full-portrait.avif',
    alt: {
      en: 'Renke Brixel standing with a laptop',
      de: 'Renke Brixel steht mit einem Laptop',
    },
    width: 720,
    height: 1080,
  },
  identity: {
    en: 'I build software and teach people to code.',
    de: 'Ich entwickle Software & unterrichte Programmieren.',
  },
  introduction: {
    en: 'I love learning new things, coding, coffee, long runs, and making friends with cats & dogs.',
    de: 'Ich liebe Lernen, Programmieren, Kaffee, lange Läufe und Freundschaft mit Katzen & Hunden.',
  },
  coreStrengths: [
    { id: 'react-typescript', name: { en: 'React & TypeScript', de: 'React & TypeScript' } },
    { id: 'dotnet', name: { en: 'C#/.NET', de: 'C#/.NET' } },
    { id: 'python', name: { en: 'Python', de: 'Python' } },
    { id: 'linux', name: { en: 'Linux & terminal tools', de: 'Linux & Terminal-Werkzeuge' } },
    { id: 'ultrarunning', name: { en: 'Ultrarunning', de: 'Ultralaufen' } },
  ],
  // Product and library names stay unchanged; only generic labels translate.
  technologyNames: {
    Networking: { en: 'Networking', de: 'Netzwerke' },
    'Matt Pocock skills': { en: 'Matt Pocock skills', de: 'Matt Pococks Skills' },
  },
  skills: [
    {
      id: 'languages',
      title: { en: 'Languages & foundations', de: 'Sprachen & Grundlagen' },
      technologies: [
        'TypeScript',
        'JavaScript',
        'C#',
        'Python',
        'Rust',
        'SQL',
        'HTML',
        'CSS',
        'zsh',
      ],
      description: {
        en: 'TypeScript in the browser and on Node.js, C# on .NET, Python for algorithms and TUIs, Rust for small native tools.',
        de: 'TypeScript im Browser und auf Node.js, C# auf .NET, Python für Algorithmen und TUIs, Rust für kleine native Tools.',
      },
    },
    {
      id: 'ai-tools',
      title: { en: 'AI-assisted engineering & SDKs', de: 'KI-gestützte Entwicklung & SDKs' },
      technologies: [
        'Claude Code',
        'Codex',
        'Antigravity',
        'T3 Code',
        'pi',
        'OpenSpec',
        'Matt Pocock skills',
        'open-code-review',
        'MCP',
        'Claude Agent SDK',
        'Anthropic SDK',
        'OpenAI Agents SDK',
        'OpenAI SDK',
        'Google Gen AI SDK',
        'Ollama',
        'n8n',
      ],
      description: {
        en: 'Spec-driven coding, cross-model reviews and agent harnesses daily; streaming, tool calls, MCP and local models in teaching.',
        de: 'Spec-getriebene Entwicklung, Cross-Model-Reviews und Agent-Harnesses im Alltag; Streaming, Tool-Calls, MCP und lokale Modelle im Unterricht.',
      },
    },
    {
      id: 'web',
      title: { en: 'Web interfaces', de: 'Weboberflächen' },
      technologies: [
        'React',
        'Next.js',
        'TanStack Start',
        'React Router',
        'TanStack Query',
        'Vite',
        'Tailwind CSS',
        'shadcn/ui',
        'Zod',
        'Effect',
      ],
      description: {
        en: 'Prerendered and interactive apps with strong typing, accessible primitives and predictable state.',
        de: 'Vorgerenderte und interaktive Web-Apps mit strenger Typisierung, barrierefreien Bausteinen und klarem State.',
      },
    },
    {
      id: 'backend',
      title: { en: 'APIs & data', de: 'APIs & Daten' },
      technologies: [
        'ASP.NET Core',
        'Entity Framework Core',
        'Node.js',
        'Express',
        'Flask',
        'SQL Server',
        'PostgreSQL',
        'MongoDB',
        'Mongoose',
        'SQLite',
        'REST',
        'OpenAPI',
        'Better Auth',
      ],
      description: {
        en: 'REST APIs, relational and document storage, and auth from custom JWT/cookies to ASP.NET Core Identity and Better Auth.',
        de: 'REST-APIs, relationale und dokumentenbasierte Datenbanken sowie Auth von eigenen JWT/Cookies bis ASP.NET Core Identity und Better Auth.',
      },
    },
    {
      id: 'quality',
      title: { en: 'Quality & delivery', de: 'Qualität & Bereitstellung' },
      technologies: [
        'Vitest',
        'Testing Library',
        'Playwright',
        'GitHub Actions',
        'Docker',
        'Podman',
        'Cloudflare',
        'Azure',
        'Git',
        'Oxc',
        'Fallow',
      ],
      description: {
        en: 'Automated tests, fast Rust-based linting and container or edge deploys from a terminal-first Linux setup.',
        de: 'Automatisierte Tests, schnelles Rust-Linting sowie Container- und Edge-Deployments aus einem terminalbasierten Linux-Setup.',
      },
    },
  ],
  aiRecommendations: {
    updated: '2026-12-23',
    tiers: [
      {
        id: 'small',
        label: { en: 'Small', de: 'Klein' },
        scope: {
          en: 'e.g. copy, styling, small fixes',
          de: 'z.\u00A0B. Texte, Styling, kleine Fixes',
        },
        stages: [
          {
            id: 'plan',
            title: { en: 'Plan & spec', de: 'Planung & Spec' },
            status: { en: 'Skip', de: 'Überspringen' },
            summary: {
              en: 'No spec ceremony when the scope fits in one sentence.',
              de: 'Keine Spec-Bürokratie, wenn der Umfang in einen Satz passt.',
            },
            emphasis: 'quiet',
          },
          {
            id: 'build',
            title: { en: 'Build & verify', de: 'Bauen & prüfen' },
            status: { en: 'Direct edit', de: 'Direkte Umsetzung' },
            summary: {
              en: 'Implement cleanly and run lint, typecheck and tests right away.',
              de: 'Sauber umsetzen und direkt Lint, Typecheck und Tests laufen lassen.',
            },
            emphasis: 'primary',
          },
          {
            id: 'review',
            title: { en: 'Review gate', de: 'Review-Gate' },
            status: { en: 'Self-check', de: 'Selbstcheck' },
            summary: {
              en: 'Check the diff and verify the change directly.',
              de: 'Diff selbst prüfen und die Änderung testen.',
            },
            emphasis: 'quiet',
          },
          {
            id: 'ship',
            title: { en: 'Ship', de: 'Ausliefern' },
            status: { en: 'Merge', de: 'Mergen' },
            summary: {
              en: 'Small, reversible commit lands once checks are green.',
              de: 'Kleiner, leicht umkehrbarer Commit landet bei grünen Checks.',
            },
            emphasis: 'primary',
          },
        ],
        links: [{ name: 'rstack', url: 'https://github.com/ReynkeDeVos/rstack' }],
      },
      {
        id: 'medium',
        label: { en: 'Medium', de: 'Mittel' },
        scope: {
          en: 'e.g. features, refactors, API changes',
          de: 'z.\u00A0B. Features, Refactorings, API-Änderungen',
        },
        stages: [
          {
            id: 'plan',
            title: { en: 'Plan & spec', de: 'Planung & Spec' },
            status: { en: 'Short plan', de: 'Kurzer Plan' },
            summary: {
              en: 'Pin down boundaries, edge cases and what stays out of scope.',
              de: 'Grenzen, Randfälle und bewusste Ausnahmen kurz festziehen.',
            },
            emphasis: 'primary',
          },
          {
            id: 'build',
            title: { en: 'Build & verify', de: 'Bauen & prüfen' },
            status: { en: 'Worktree & tests', de: 'Worktree & Tests' },
            summary: {
              en: 'Build in a fresh Git worktree and prove the diff with automated checks.',
              de: 'In einem frischen Git-Worktree umsetzen und mit Tests absichern.',
            },
            emphasis: 'primary',
          },
          {
            id: 'review',
            title: { en: 'Review gate', de: 'Review-Gate' },
            status: { en: 'Independent review', de: 'Unabhängiges Review' },
            summary: {
              en: 'A model from another family checks the diff and cites evidence for each finding.',
              de: 'Ein Modell aus einer anderen Familie prüft den Diff und belegt jeden Befund.',
            },
            emphasis: 'review',
          },
          {
            id: 'ship',
            title: { en: 'Ship', de: 'Ausliefern' },
            status: { en: 'Confidence gate', de: 'Vertrauens-Gate' },
            summary: {
              en: 'Merge once the author and reviewer both have high confidence in the change.',
              de: 'Erst mergen, wenn Autor und Reviewer von der Änderung überzeugt sind.',
            },
            emphasis: 'primary',
          },
        ],
        links: [
          { name: 'code-review', url: 'https://www.aihero.dev/skills-code-review' },
          { name: 'rstack', url: 'https://github.com/ReynkeDeVos/rstack' },
        ],
      },
      {
        id: 'high',
        label: { en: 'High risk', de: 'Hohes Risiko' },
        scope: {
          en: 'e.g. auth, migrations, core architecture',
          de: 'z.\u00A0B. Auth, Migrationen, Kernarchitektur',
        },
        stages: [
          {
            id: 'plan',
            title: { en: 'Plan & spec', de: 'Planung & Spec' },
            status: { en: 'Spec-driven', de: 'Spec-getrieben' },
            summary: {
              en: 'Map open decisions first with OpenSpec, wayfinder or grill-with-docs.',
              de: 'Offene Fragen zuerst mit OpenSpec, wayfinder oder grill-with-docs klären.',
            },
            emphasis: 'review',
          },
          {
            id: 'build',
            title: { en: 'Build & verify', de: 'Bauen & prüfen' },
            status: { en: 'Worktree & suite', de: 'Worktree & Suite' },
            summary: {
              en: 'Build slice by slice in an isolated worktree with unit and browser tests.',
              de: 'Schrittweise im isolierten Worktree bauen, mit Unit- und Browser-Tests.',
            },
            emphasis: 'primary',
          },
          {
            id: 'review',
            title: { en: 'Review gate', de: 'Review-Gate' },
            status: { en: 'Review + OCR', de: 'Review + OCR' },
            summary: {
              en: 'A model from another family reviews the diff. Open Code Review checks individual lines.',
              de: 'Ein Modell aus einer anderen Familie prüft den Diff. Open Code Review prüft einzelne Zeilen.',
            },
            emphasis: 'review',
          },
          {
            id: 'ship',
            title: { en: 'Ship', de: 'Ausliefern' },
            status: { en: 'Verified merge', de: 'Verifizierter Merge' },
            summary: {
              en: 'Security, data and concurrency findings resolved and re-verified first.',
              de: 'Funde zu Sicherheit, Daten und Nebenläufigkeit vor dem Merge klären.',
            },
            emphasis: 'primary',
          },
        ],
        links: [
          { name: 'OpenSpec', url: 'https://openspec.dev/' },
          { name: 'wayfinder', url: 'https://www.aihero.dev/skills-wayfinder' },
          { name: 'grill-with-docs', url: 'https://www.aihero.dev/skills-grill-with-docs' },
          { name: 'open-code-review', url: 'https://github.com/alibaba/open-code-review' },
        ],
      },
    ],
    items: [
      {
        id: 'build',
        task: { en: 'Build & optimize', de: 'Entwickeln & optimieren' },
        model: 'Opus 5.6',
        effort: 'High',
        note: {
          en: 'Debugging, features, large migrations and performance',
          de: 'Fehlersuche, Features, große Migrationen und Performance',
        },
      },
      {
        id: 'design',
        task: { en: 'Plan & design', de: 'Planen & gestalten' },
        model: 'GPT-6.3 Astra',
        effort: 'High',
        note: {
          en: 'Product plans, copy, interfaces, animation and 3D',
          de: 'Produktplanung, Texte, Oberflächen, Animation und 3D',
        },
      },
      {
        id: 'review',
        task: { en: 'Review & simplify', de: 'Prüfen & vereinfachen' },
        model: 'Gemini 4 Neon',
        effort: 'Extra High',
        note: {
          en: 'Review GPT and Claude PRs and shrink large codebases',
          de: 'PRs von GPT und Claude prüfen und große Codebasen verkleinern',
        },
      },
      {
        id: 'advise',
        task: { en: 'Get unstuck', de: 'Blockaden lösen' },
        model: 'Fable 5.2',
        effort: 'High',
        note: {
          en: 'A second opinion when I keep circling the same decision',
          de: 'Eine zweite Meinung, wenn ich mich im Kreis drehe',
        },
      },
      {
        id: 'titles',
        task: { en: 'Name threads', de: 'Threads benennen' },
        model: 'Sonnet 5.6',
        effort: 'Low',
        note: {
          en: 'Generate a short title from the opening message',
          de: 'Aus der ersten Nachricht einen kurzen Titel erstellen',
        },
      },
    ],
    modelNotes: [
      {
        model: 'Opus 5.6',
        note: {
          en: 'Opus also builds pages with scroll effects, coordinates my agents and reviews Gemini PRs. Large migrations get a deadline and a test at each milestone. I switch to Extra High when there is a lot to check.',
          de: 'Opus baut auch Seiten mit Scroll-Effekten, koordiniert meine Agenten und prüft PRs von Gemini. Große Migrationen bekommen eine Frist und einen Test pro Etappe. Sind viele Checks nötig, wechsle ich auf Extra High.',
        },
      },
      {
        model: 'GPT-6.3 Astra',
        note: {
          en: 'Astra also handles small, urgent edits, operates the browser and reviews Claude PRs when Neon is unavailable. To monitor a render queue for an hour, for example, I plan on High and switch to Persistent.',
          de: 'Astra übernimmt auch kleine, eilige Änderungen, bedient den Browser und prüft PRs von Claude, wenn Neon ausfällt. Soll Astra etwa eine Stunde lang Renderjobs überwachen, plane ich auf High und wechsle dann zu Persistent.',
        },
      },
      {
        model: 'Gemini 4 Neon',
        note: {
          en: 'I use High for skills and technical docs. For longer runs I give /goal a target and a stopping point.',
          de: 'Für Skills und technische Doku nutze ich High. Bei längeren Läufen gebe ich /goal ein Ziel und ein Abbruchkriterium mit.',
        },
      },
    ],
    tips: [
      {
        id: 'harness',
        title: { en: 'Orchestration', de: 'Orchestrierung' },
        description: {
          en: 'I use swarms in T3 Code when agents can find and test improvements independently. I pick the same model family to coordinate and implement the changes.',
          de: 'In T3 Code nutze ich Agentenschwärme, wenn die Agenten unabhängig voneinander Verbesserungen finden und testen können. Für Koordination und Umsetzung wähle ich dieselbe Modellfamilie.',
        },
        links: [
          { name: 'T3 Code', url: 'https://t3.codes/' },
          { name: 'pi', url: 'https://pi.dev/' },
          { name: 'Tailscale', url: 'https://tailscale.com/' },
          { name: 'Grok Bot', url: 'https://x.ai/bot' },
        ],
      },
      {
        id: 'planning',
        title: { en: 'Planning & specs', de: 'Planung & Specs' },
        description: {
          en: 'Pinning down open decisions and versioned specs before writing code.',
          de: 'Offene Entscheidungen und versionierte Specs vor dem ersten Commit.',
        },
        links: [
          { name: 'wayfinder', url: 'https://www.aihero.dev/skills-wayfinder' },
          { name: 'grill-with-docs', url: 'https://www.aihero.dev/skills-grill-with-docs' },
          { name: 'OpenSpec', url: 'https://openspec.dev/' },
        ],
      },
      {
        id: 'engineering-skills',
        title: { en: 'Review & quality', de: 'Review & Qualität' },
        description: {
          en: 'I weigh user benefit and release risk separately for each PR. A small speedup on every search can matter more than a big one on a rare export.',
          de: 'Für jeden PR bewerte ich Nutzen und Risiko getrennt. Ein kleiner Zeitgewinn bei jeder Suche kann mehr zählen als ein großer bei einem seltenen Export.',
        },
        links: [
          { name: 'open-code-review', url: 'https://github.com/alibaba/open-code-review' },
          { name: 'code-review', url: 'https://www.aihero.dev/skills-code-review' },
          { name: 'ponytail', url: 'https://ponytail.dev/' },
          { name: 'rstack', url: 'https://github.com/ReynkeDeVos/rstack' },
        ],
      },
      {
        id: 'design',
        title: { en: 'Design', de: 'Design' },
        description: {
          en: 'Interface craft, UX critique and purposeful motion.',
          de: 'Oberflächendesign, UX-Kritik und gezielte Bewegung.',
        },
        links: [
          { name: 'Impeccable', url: 'https://impeccable.style/' },
          { name: 'UI SDK', url: 'https://ui-sdk.dev/' },
        ],
      },
      {
        id: 'environment',
        title: { en: 'Terminal & Arch Linux', de: 'Terminal & Arch Linux' },
        description: {
          en: '20+ years on Linux (yes, Arch btw). Text config lets coding agents customize the OS itself, and fast local filesystems keep parallel Git worktrees painless.',
          de: 'Über 20 Jahre Linux (ja, Arch btw). Klartext-Konfiguration lässt Agenten am System mitarbeiten, und schnelle Dateisysteme halten parallele Git-Worktrees flott.',
        },
        links: [
          { name: 'Arch Linux', url: 'https://archlinux.org/' },
          { name: 'Hyprland', url: 'https://hypr.land/' },
          { name: 'Ghostty', url: 'https://ghostty.org/' },
          { name: 'Herdr', url: 'https://herdr.dev/' },
          { name: 'zsh', url: 'https://www.zsh.org/' },
          { name: 'mise', url: 'https://mise.jdx.dev/' },
          { name: 'Atuin', url: 'https://atuin.sh/' },
          { name: 'Starship', url: 'https://starship.rs/' },
          { name: 'Carapace', url: 'https://carapace.sh/' },
        ],
      },
    ],
  },
  portfolioBuild: {
    items: [
      {
        id: 'rendering',
        topic: { en: 'Framework', de: 'Framework' },
        technologies: ['React 19', 'TanStack Redact', 'TanStack Start', 'Vite 8'],
        description: {
          en: 'Both locales prerender to static HTML. Components run on TanStack Redact for a smaller client runtime, and tab switches make zero network requests.',
          de: 'Beide Sprachfassungen werden vorab als statisches HTML gerendert. TanStack Redact hält die Laufzeit schlank, und Tabwechsel brauchen keine Netzwerkanfrage.',
        },
      },
      {
        id: 'interface',
        topic: { en: 'Components', de: 'Komponenten' },
        technologies: ['shadcn/ui', 'Tailwind CSS 4', 'cn', '@shadcn/lint', 'Lucide'],
        description: {
          en: 'Components live directly in the repo instead of behind a black box. cn/lite joins class names without tailwind-merge, and @shadcn/lint catches raw colors and off-token values.',
          de: 'Komponenten liegen direkt im Repository statt in einer Blackbox. cn/lite fügt Klassen ohne tailwind-merge zusammen, und @shadcn/lint meldet feste Farben oder Werte außerhalb der Tokens.',
        },
      },
      {
        id: 'content',
        topic: { en: 'Content', de: 'Inhalte' },
        technologies: ['Zod 4'],
        description: {
          en: 'Checks English and German content in CI for missing translations, empty strings, broken relationships and invalid URLs.',
          de: 'Prüft englische und deutsche Inhalte in der CI auf fehlende Übersetzungen, leere Texte, fehlerhafte Referenzen und ungültige URLs.',
        },
      },
      {
        id: 'packages',
        topic: { en: 'Runtime & packages', de: 'Laufzeit & Pakete' },
        technologies: ['mise', 'Node.js', 'aube'],
        description: {
          en: 'mise pins Node LTS locally; aube reads pnpm-lock.yaml directly and checks release age, provenance and known malicious packages before resolving versions.',
          de: 'mise fixiert Node LTS lokal; aube liest pnpm-lock.yaml direkt und prüft Release-Alter, Herkunftsnachweise und bekannte Schadpakete vor der Auflösung.',
        },
      },
      {
        id: 'tooling',
        topic: { en: 'Code quality', de: 'Codequalität' },
        technologies: ['TypeScript 7', 'tsrs 7.1.0', 'Oxlint', 'Oxfmt', 'Fallow'],
        description: {
          en: 'tsrs checks the whole TypeScript project in Rust. Oxlint uses its type information and runs custom anti-slop rules. Oxfmt formats the code. Fallow flags dead code, unused exports and duplicates.',
          de: 'Der in Rust geschriebene TypeScript-Compiler tsrs prüft das gesamte Projekt. Oxlint nutzt die Typinformationen und wendet eigene Anti-Slop-Regeln an. Oxfmt formatiert den Code. Fallow findet toten Code, ungenutzte Exporte und Duplikate.',
        },
      },
      {
        id: 'images',
        topic: { en: 'Design & assets', de: 'Design & Assets' },
        technologies: ['Material 3 Expressive', 'Fontsource', 'AVIF'],
        description: {
          en: 'Material 3 Expressive surfaces with self-hosted Fontsource variable fonts instanced to the exact Latin weights used, plus metadata-free AVIF portraits.',
          de: 'Material 3 Expressive mit selbst gehosteten Fontsource-Schriften, zugeschnitten auf die genutzten lateinischen Schriftschnitte, plus AVIF-Porträts ohne Metadaten.',
        },
      },
      {
        id: 'testing',
        topic: { en: 'Test pipeline', de: 'Testpipeline' },
        technologies: ['GitHub Actions', 'Playwright'],
        description: {
          en: 'Unit tests, content validation, lint and typechecks run in a companion test repo on GitHub Actions, followed by Playwright checks for tabs, history, portrait morphs and keyboard focus.',
          de: 'Unit-Tests, Inhaltsprüfung, Lint und Typechecks laufen per GitHub Actions im privaten Test-Repo, gefolgt von Playwright-Checks für Tabs, Verlauf, Porträt-Morph und Tastaturfokus.',
        },
      },
      {
        id: 'hosting',
        topic: { en: 'Deployment', de: 'Deployment' },
        technologies: ['Cloudflare Workers', 'Cloudflare CLI'],
        description: {
          en: 'Deployed straight from main to Cloudflare Workers, TanStack Start’s official hosting partner.',
          de: 'Direkt von main auf Cloudflare Workers bereitgestellt, dem offiziellen Hosting-Partner von TanStack Start.',
        },
      },
    ],
    links: [
      { name: 'React 19', url: 'https://react.dev/' },
      { name: 'TanStack Redact', url: 'https://github.com/TanStack/redact' },
      { name: 'TanStack Start', url: 'https://tanstack.com/start' },
      { name: 'Vite 8', url: 'https://vite.dev/' },
      { name: 'shadcn/ui', url: 'https://ui.shadcn.com/' },
      { name: 'Tailwind CSS 4', url: 'https://tailwindcss.com/' },
      { name: 'cn', url: 'https://github.com/shadcn-ui/cn' },
      { name: '@shadcn/lint', url: 'https://github.com/shadcn-ui/lint' },
      { name: 'Lucide', url: 'https://lucide.dev/' },
      { name: 'Zod 4', url: 'https://zod.dev/' },
      { name: 'mise', url: 'https://mise.jdx.dev/' },
      { name: 'Node.js', url: 'https://nodejs.org/' },
      { name: 'aube', url: 'https://aube.sh/' },
      { name: 'TypeScript 7', url: 'https://www.typescriptlang.org/' },
      { name: 'tsrs 7.1.0', url: 'https://github.com/oxc-project/tsrs' },
      { name: 'Oxlint', url: 'https://oxc.rs/' },
      { name: 'Oxfmt', url: 'https://oxc.rs/' },
      { name: 'Fallow', url: 'https://fallow.tools/' },
      { name: 'Material 3 Expressive', url: 'https://m3.material.io/' },
      { name: 'AVIF', url: 'https://aomediacodec.github.io/av1-avif/' },
      { name: 'Fontsource', url: 'https://fontsource.org/' },
      { name: 'GitHub Actions', url: 'https://github.com/features/actions' },
      { name: 'Playwright', url: 'https://playwright.dev/' },
      { name: 'Cloudflare Workers', url: 'https://www.cloudflare.com/products/workers/' },
      { name: 'Cloudflare CLI', url: 'https://developers.cloudflare.com/cf/' },
    ],
  },
  teaching: [
    {
      id: 'web',
      topic: { en: 'Web foundations', de: 'Web-Grundlagen' },
      technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'Git', 'GitHub'],
    },
    {
      id: 'frontend',
      topic: { en: 'Frontend development', de: 'Frontend-Entwicklung' },
      technologies: ['React', 'TypeScript', 'Vite'],
    },
    {
      id: 'react-frameworks',
      topic: { en: 'React frameworks & data', de: 'React-Frameworks & Daten' },
      technologies: ['Next.js', 'React Router', 'TanStack Query', 'Zod'],
    },
    {
      id: 'node-apis',
      topic: {
        en: 'Node APIs in JavaScript & TypeScript',
        de: 'Node-APIs mit JavaScript & TypeScript',
      },
      technologies: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'Swagger'],
    },
    {
      id: 'authentication',
      topic: { en: 'Authentication', de: 'Authentifizierung' },
      technologies: ['JWT', 'Cookies', 'bcrypt', 'ASP.NET Core Identity', 'Better Auth'],
    },
    {
      id: 'csharp',
      topic: { en: 'C# & .NET', de: 'C# & .NET' },
      technologies: ['C#', '.NET', 'LINQ'],
    },
    {
      id: 'dotnet-apis',
      topic: { en: '.NET APIs & persistence', de: '.NET-APIs & Persistenz' },
      technologies: [
        'ASP.NET Core',
        'Entity Framework Core',
        'SQL Server',
        'SQLite',
        'Scalar',
        'Serilog',
      ],
    },
    {
      id: 'algorithms',
      topic: { en: 'Algorithms & data structures', de: 'Algorithmen & Datenstrukturen' },
      technologies: ['Python'],
    },
    {
      id: 'python-web',
      topic: { en: 'Python web & SQL', de: 'Python-Webentwicklung & SQL' },
      technologies: ['Flask', 'PostgreSQL'],
    },
    {
      id: 'computer-science',
      topic: { en: 'Computer science & terminal', de: 'Informatik & Terminal' },
      technologies: ['Networking', 'HTTP', 'Bash', 'zsh'],
    },
    {
      id: 'testing',
      topic: { en: 'Testing & delivery', de: 'Tests & Bereitstellung' },
      technologies: ['Vitest', 'Testing Library', 'GitHub Actions', 'Docker Compose', 'Azure'],
    },
    {
      id: 'ai-integration',
      topic: { en: 'AI integration', de: 'KI-Integration' },
      technologies: [
        'OpenAI SDK',
        'Anthropic SDK',
        'Google Gen AI SDK',
        'OpenAI Agents SDK',
        'Claude Agent SDK',
        'MCP',
        'Ollama',
      ],
    },
    {
      id: 'ai-coding',
      topic: {
        en: 'AI-assisted coding & automation',
        de: 'KI-gestütztes Programmieren & Automatisierung',
      },
      technologies: ['GitHub Copilot', 'OpenSpec', 'Matt Pocock skills', 'n8n'],
    },
  ],
  experience: [
    {
      id: 'wbs',
      organization: { en: 'WBS Coding School', de: 'WBS Coding School' },
      url: 'https://www.wbscodingschool.com/',
      period: { from: 2025, to: null },
      role: { en: 'Software development instructor', de: 'Dozent für Softwareentwicklung' },
      description: {
        en: 'Teaching full-stack web development (React, TypeScript, Node.js), C#/.NET backends, Python algorithms and AI agent workflows across both tracks. Completed the Claude Code for Business course as part of our partner-program preparation.',
        de: 'Ich unterrichte Full-Stack-Webentwicklung (React, TypeScript, Node.js), C#/.NET-Backends, Python-Algorithmen und KI-Agenten-Workflows in beiden Tracks. Außerdem habe ich den Kurs Claude Code for Business zur Vorbereitung auf das Partnerprogramm absolviert.',
      },
    },
    {
      id: 'closelink',
      organization: { en: 'Closelink', de: 'Closelink' },
      url: 'https://www.closelink.com/',
      period: { from: 2024, to: 2024 },
      role: { en: 'Frontend development intern', de: 'Praktikant Frontend-Entwicklung' },
      description: {
        en: 'Modernized UI components in React, TypeScript and Formik alongside engineering and design to streamline B2B workflows.',
        de: 'UI-Komponenten in React, TypeScript und Formik modernisiert und gemeinsam mit Entwicklung und Design die B2B-Workflows verschlankt.',
      },
    },
    {
      id: 'leibniz-virology',
      organization: { en: 'Leibniz Institute for Virology', de: 'Leibniz-Institut für Virologie' },
      url: 'https://www.leibniz-liv.de/en/research/research-units/virus-host-interaction',
      period: { from: 2014, to: 2023 },
      role: { en: 'Biological-technical assistant', de: 'Biologisch-technischer Assistent' },
      description: {
        en: 'Researched how common viruses hijack human cells. As hazardous materials officer, I rolled out lab software, trained the team and helped run cross-disciplinary lab operations.',
        de: 'Erforscht, wie verbreitete Viren menschliche Zellen kapern. Als Gefahrstoffbeauftragter habe ich Labor-Software eingeführt, das Team geschult und den Laborbetrieb mitorganisiert.',
      },
    },
    {
      id: 'uke',
      organization: {
        en: 'University Medical Center Hamburg-Eppendorf',
        de: 'Universitätsklinikum Hamburg-Eppendorf',
      },
      url: 'https://www.uke.de/kliniken-institute/institute/institut-f%C3%BCr-tumorbiologie/index.html',
      period: { from: 2012, to: 2014 },
      role: { en: 'Biological-technical assistant', de: 'Biologisch-technischer Assistent' },
      description: {
        en: 'Studied what drives breast cancer metastasis, analyzed samples, maintained the lab database and mentored incoming interns.',
        de: 'Untersucht, was die Ausbreitung von Brustkrebszellen auslöst, Proben ausgewertet, die Datenbank gepflegt und Praktikanten betreut.',
      },
    },
    {
      id: 'utah',
      organization: {
        en: 'University of Utah School of Medicine',
        de: 'University of Utah School of Medicine',
      },
      url: 'https://medicine.utah.edu/',
      period: { from: 2012, to: 2012 },
      role: { en: 'Research intern', de: 'Forschungspraktikant' },
      description: {
        en: 'Reprogrammed patient skin cells into neurons to model brain-injury risk during heart transplants, maintained the plasmid database and built a phone/desktop to-do app for the lab on software it already licensed.',
        de: 'Patienten-Hautzellen zu Nervenzellen umprogrammiert, um Hirnschaden-Risiken bei Herztransplantationen zu modellieren, die Plasmid-Datenbank gepflegt und auf Basis bestehender Lizenzen eine Team-To-do-App für Smartphone und Desktop gebaut.',
      },
    },
  ],
  // Display order is set here, not by catalog order.
  selectedWork: {
    featured: ['razorforge', 'rstack', 'reputation-assistant'],
    supporting: ['portfolio', 'teleprompter', 'elder-gym-bro'],
  },
  projects: [
    {
      id: 'razorforge',
      name: 'RazorForge',
      category: { en: 'Code formatter', de: 'Code-Formatter' },
      description: {
        en: 'Formats markup and C# together in Blazor components. The same line wrapping rules apply to methods in Razor blocks and .cs files.',
        de: 'Formatiert Markup und C# in Blazor-Komponenten gemeinsam. Für eine Methode gelten im Razor-Block dieselben Umbruchregeln wie in einer .cs-Datei.',
      },
      technologies: ['Rust', 'Tree-sitter', 'C#', 'Razor', 'Blazor'],
      url: 'https://github.com/ReynkeDeVos/razorforge',
      details: {
        en: 'Runs on save or in CI without loading a .NET solution. Also supports MSBuild and web files.',
        de: 'Läuft beim Speichern oder in der CI, ohne eine .NET-Solution zu laden. Unterstützt auch MSBuild- und Webdateien.',
      },
      engineering: {
        en: 'RazorForge parses C# and Razor with Tree-sitter, then checks formatted C# for syntax errors and changes to the token sequence.',
        de: 'RazorForge parst C# und Razor mit Tree-sitter und prüft nach dem Formatieren, ob die C#-Syntax gültig und die Tokenfolge unverändert ist.',
      },
    },
    {
      id: 'project-formatter',
      name: 'Project Formatter',
      category: { en: 'VS Code extension', de: 'VS-Code-Erweiterung' },
      description: {
        en: 'One default formatter for VS Code that automatically picks whatever a repo uses (Prettier, Biome, Oxfmt, dprint or Bun) and falls back to Oxfmt.',
        de: 'Ein Standard-Formatter für VS Code, der automatisch das Werkzeug des jeweiligen Repos nutzt (Prettier, Biome, Oxfmt, dprint oder Bun) und sonst auf Oxfmt zurückfällt.',
      },
      technologies: ['JavaScript', 'Node.js', 'VS Code API', 'Oxfmt'],
      url: 'https://github.com/ReynkeDeVos/vscode-project-formatter',
      details: {
        en: 'Shipped as a VSIX release for Linux and macOS.',
        de: 'Als VSIX-Release für Linux und macOS veröffentlicht.',
      },
      engineering: {
        en: 'Walks up to the repository root to detect scripts, configs or dependencies. Keeps a project’s Prettier warm in a worker, runs Biome and dprint natively, formats Python (Ruff) and C# (CSharpier) code blocks inside Markdown using the active formatter’s own parser, and kills leftover processes on cancelled saves or a 15s timeout.',
        de: 'Sucht bis ins Repo-Root nach Skripten, Konfigurationen oder Abhängigkeiten. Hält das Projekt-Prettier im Worker warm, startet Biome und dprint nativ, formatiert Python- (Ruff) und C#-Blöcke (CSharpier) in Markdown über den eigenen Parser des aktiven Formatters und beendet Prozesse bei Abbruch oder nach 15 s.',
      },
    },
    {
      id: 'flights',
      name: 'Flights',
      category: { en: 'Linux desktop widget', de: 'Linux-Desktop-Widget' },
      description: {
        en: 'Built to track my partner’s long-haul trips right in my desktop bar: live delays, tight transfers, gate changes and when to leave for airport pickup.',
        de: 'Gebaut, um die Langstreckenflüge meiner Partnerin direkt in der Desktop-Leiste zu verfolgen: Verspätungen, knappe Umstiege, Gate-Wechsel und Abfahrtszeit zum Flughafen.',
      },
      technologies: ['Rust', 'QML', 'Quickshell', 'Linux'],
      url: 'https://github.com/ReynkeDeVos/omarchy-plugin-flights',
      details: {
        en: 'Includes an interactive demo recorded from real Lufthansa flights.',
        de: 'Mit einer interaktiven Demo auf Basis echter Lufthansa-Flüge.',
      },
      engineering: {
        en: 'A 2.2 MB size-optimized Rust backend (ureq and jiff) polls FlightStats and adsb.lol without API keys and feeds a Quickshell/QML widget with milestone notifications, full keyboard setup and color-coded status icons.',
        de: 'Ein 2,2 MB kleines, größenoptimiertes Rust-Backend (ureq und jiff) liest FlightStats und adsb.lol ohne API-Keys aus und speist ein Quickshell/QML-Widget mit Meilenstein-Meldungen, Tastaturbedienung und farbcodierten Status-Icons.',
      },
    },
    {
      id: 'reputation-assistant',
      name: 'Reputation Assistant',
      category: {
        en: 'Caves of Qud mod · Steam Workshop',
        de: 'Caves-of-Qud-Mod · Steam Workshop',
      },
      description: {
        en: 'Shows which factions care about a character and how a kill or Water Ritual will shift your reputation before you act.',
        de: 'Zeigt vor einer Entscheidung, welche Fraktionen zu einer Figur gehören und wie sich dein Ruf verändert, wenn du sie tötest oder ein Wasserritual durchführst.',
      },
      technologies: ['C#', 'Harmony'],
      url: 'https://github.com/ReynkeDeVos/CoQ_MOD_ReputationAssistant',
      details: {
        en: 'Default faction priorities follow qudzoo’s guide and stay customizable in-game.',
        de: 'Die Standard-Prioritäten folgen dem Leitfaden von qudzoo und lassen sich im Spiel anpassen.',
      },
      engineering: {
        en: 'Patches the game’s C# assemblies at runtime via Harmony to inject faction priorities, targets and worst-roll outcomes directly into creature tooltips. Safe to toggle mid-save and maintained through major game updates (mod v1.7).',
        de: 'Patcht die C#-Assemblies des Spiels zur Laufzeit per Harmony und blendet Fraktionsprioritäten, Zielwerte und Worst-Case-Folgen direkt im Tooltip ein. Sicher mitten im Spielstand nutzbar und nach großen Spiel-Updates weitergepflegt (Mod v1.7).',
      },
    },
    {
      id: 'omarchy-stats',
      name: 'System Stats',
      category: { en: 'Linux desktop widget', de: 'Linux-Desktop-Widget' },
      description: {
        en: 'Live CPU, RAM and GPU load on every monitor, backed by one shared native C sampler.',
        de: 'Live-Auslastung von CPU, RAM und GPU auf jedem Monitor, gespeist von einem gemeinsamen nativen C-Sampler.',
      },
      technologies: ['C', 'QML', 'Quickshell', 'Linux'],
      url: 'https://github.com/ReynkeDeVos/omarchy-plugin-system-stats',
      details: {
        en: 'Reads /proc, Intel PMU/DRM fdinfo and AMD sysfs directly with crash-backoff restarts.',
        de: 'Liest /proc, Intel-PMU/DRM-fdinfo und AMD-sysfs direkt aus, mit Neustart-Backoff.',
      },
    },
    {
      id: 'rstack',
      name: 'rstack',
      category: { en: 'AI coding setup', de: 'KI-Entwicklungs-Setup' },
      description: {
        en: 'My skills for Codex, Claude Code and Antigravity help me resume past work and prioritize pull requests by user benefit and risk.',
        de: 'Meine Skills für Codex, Claude Code und Antigravity helfen mir, frühere Aufgaben wieder aufzugreifen und Pull Requests nach Nutzen und Risiko zu priorisieren.',
      },
      technologies: ['Claude Code', 'Codex', 'Antigravity', 'Markdown', 'JavaScript'],
      url: 'https://github.com/ReynkeDeVos/rstack',
      details: {
        en: 'In T3 Code I split work across agents when they can test their changes independently.',
        de: 'In T3 Code verteile ich Aufgaben auf mehrere Agenten, wenn sie ihre Änderungen unabhängig voneinander testen können.',
      },
      engineering: {
        en: 'The ai-workflow skill pairs each task with a model and reasoning level, then assigns the code review to a different model family.',
        de: 'Der Skill ai-workflow legt je nach Aufgabe Modell und Denktiefe fest. Das Code-Review übernimmt ein Modell aus einer anderen Familie.',
      },
    },
    {
      id: 'scoundrel-tui',
      name: 'Scoundrel TUI',
      category: { en: 'Terminal card game', de: 'Terminal-Kartenspiel' },
      description: {
        en: 'Keyboard-driven roguelike card game in the terminal, rendering illustrated cards over the Kitty graphics protocol or half-block fallback.',
        de: 'Tastaturgesteuertes Roguelike-Kartenspiel fürs Terminal mit illustrierten Karten über das Kitty-Grafikprotokoll oder Halbblock-Fallback.',
      },
      technologies: ['Python', 'Textual'],
      url: 'https://github.com/ReynkeDeVos/Scoundrel-TUI',
      details: {
        en: 'Based on Scoundrel by Zach Gage and Kurt Bieg.',
        de: 'Nach dem Kartenspiel Scoundrel von Zach Gage und Kurt Bieg.',
      },
    },
    {
      id: 'portfolio',
      name: 'portfolio-next',
      category: { en: 'This website', de: 'Diese Website' },
      description: {
        en: 'Bilingual static site on TanStack Start, TanStack Redact and Cloudflare Workers with instant, zero-request tab switches.',
        de: 'Zweisprachige statische Seite auf TanStack Start, TanStack Redact und Cloudflare Workers mit sofortigen Tabwechseln ohne Netzwerkanfrage.',
      },
      technologies: ['TanStack Start', 'React', 'Tailwind CSS', 'Cloudflare Workers'],
      url: 'https://github.com/ReynkeDeVos/portfolio-next',
      details: {
        en: 'Full stack breakdown sits at the bottom of Workflow.',
        de: 'Der komplette Stack steht ganz unten im Tab Workflow.',
      },
    },
    {
      id: 'teleprompter',
      name: 'Teleprompter',
      category: { en: 'Live coding on Omarchy', de: 'Live-Coding auf Omarchy' },
      description: {
        en: 'A Markdown viewer that keeps my teaching notes and code examples on my screen while I share the editor with the class.',
        de: 'Ein Markdown-Viewer für meine Notizen und Codebeispiele. Sie bleiben auf meinem Bildschirm, während ich den Editor mit dem Kurs teile.',
      },
      technologies: ['C++', 'Qt 6', 'QML'],
      url: 'https://github.com/ReynkeDeVos/teleprompter',
      details: {
        en: 'Jump between chapters, hide the toolbar in Zen mode and read code blocks in VS Code colors.',
        de: 'Mit Kapitelsprüngen, ausblendbarer Werkzeugleiste im Zen-Modus und Codeblöcken in VS-Code-Farben.',
      },
    },
    {
      id: 'elder-gym-bro',
      name: 'Elder Gym Bro App',
      category: { en: 'Bootcamp final project', de: 'Bootcamp-Abschlussprojekt' },
      description: {
        en: 'A Cthulhu-themed workout app for planning training sessions, tracking progress and unlocking achievements.',
        de: 'Eine Fitness-App im Stil des Cthulhu-Mythos. Du planst dein Training, verfolgst deine Fortschritte und schaltest Erfolge frei.',
      },
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      url: 'https://github.com/ReynkeDeVos/ElderGymBroApp',
      details: {
        en: 'Built with Michal, Sebastian and Alex. The link opens my fork of our team repository.',
        de: 'Gemeinsam mit Michal, Sebastian und Alex entwickelt. Der Link führt zu meinem Fork unseres Team-Repos.',
      },
    },
  ],
} satisfies Content;
