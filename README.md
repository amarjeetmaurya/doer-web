<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/wordmark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="public/wordmark-light.svg" />
  <img src="public/wordmark-light.svg" height="58" alt="Doer" />
</picture>

<br />

**The official product landing page for Doer** — a voice-first desktop agent supporting English, Hinglish, and **10 Indian languages** (with **Auto-detect**) across your browser, native apps, and system tools. Available on **Linux** today, with **Windows** and **macOS** coming next.

[![React 19](https://img.shields.io/badge/React-19-2c2825?style=flat-square&logo=react&logoColor=61dafb)](package.json)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](src/styles/globals.css)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](vite.config.ts)
[![Doer Desktop](https://img.shields.io/badge/Desktop_App-amarjeetmaurya%2FDoer-bf5a2b?style=flat-square&logo=github)](https://github.com/amarjeetmaurya/Doer)

</div>

---

<p align="center">
  <img src="assets/preview.png" alt="Doer landing page preview" width="100%" />
</p>

> [!IMPORTANT]
> **Looking for the actual Doer app code?**  
> This repository (`doer-web`) only contains the **landing page**. The main Doer desktop agent source code, setup instructions, browser extension, and skills live here:
>
> - **Main App Repo:** [github.com/amarjeetmaurya/Doer](https://github.com/amarjeetmaurya/Doer)
> - **Quick Setup Guide:** [Doer#quick-setup](https://github.com/amarjeetmaurya/Doer#quick-setup)
> - **Supported Languages:** [Doer#supported-languages](https://github.com/amarjeetmaurya/Doer#supported-languages)

## Design Direction

- **Clean plain-canvas minimalism:** Pure white background (`#FFFFFF`), soft neutral limestone cards (`#F6F4F0`), crisp hairline borders (`#E8E3DC`), deep charcoal ink (`#1A1715`), and warm terracotta (`#BF5A2B`), sage (`#2E6650`), and gold (`#F7D868`) accents.
- **Brand wordmark:** Bare layered-`D` **`[D]oer`** wordmark (no box container on the page; square badge kept for `favicon.svg`).
- **Tactile controls:** Rounded capsule buttons (`rounded-full`) with subtle beveled gradients and inner highlights.
- **Typography:** `Plus Jakarta Sans` for crisp UI & headings, `Instrument Serif` for editorial accents, and `JetBrains Mono` for commands and technical metadata.

## Sections

1. **Navbar** — Seamless & transparent at the top of the page, morphing on scroll into a frosted floating capsule pill (`backdrop-blur-xl`) with the `[D]oer` wordmark, anchor links, GitHub icon link, and `Get Doer` CTA.
2. **Hero** — Rotating 3-line headline (`Browser` · `Apps` · `Terminal` · `Email`) with tilted colored icon tiles, dual CTAs (`Download` & `Play` icons), and a **proportionally scaled `16:10` desktop mockup** featuring the real pure-black floating Doer window auto-switching across 4 authentic Linux workspaces (Browser Email, YouTube, VS Code + Fish Terminal, and System Settings).
3. **Doer Horizon Divider** — Seamless full-bleed animated 3-stream wave weave echoing the Doer logo's bar proportions (2 full-height streams + 1 half-height pulse stream) inside complete concentric arches.
4. **Value Bento Grid** — `2 · 1 (tall featured) · 2` layout highlighting flow, semantic control, **10 Indian languages + English + Auto-detect** (with staggered Hinglish/Hindi/Tamil/English voice preview), human-in-the-loop safety, and instant interruptibility.
5. **Capabilities (`#capabilities`)** — Product demo video frame (Linux/KDE window chrome) alongside clickable scenario tabs and flat numbered steps.
6. **How It Works (`#how-it-works`)** — The 3-step voice loop (**Sarvam Saaras STT**, **Sarvam 105B**, **Sarvam Bulbul TTS**) plus the dark-framed 3-tier execution engine.
7. **Trust & Control (`#safety`)** — Approval guards, secret protection, prompt-injection resistance, and instant cancellation.
8. **Get Started (`#install`)** — OS-tabbed quickstart with copy-to-clipboard Linux commands and *Coming soon* panels for Windows and macOS.
9. **Roadmap & Footer** — Upcoming milestones and developer links.

## Tech Stack

- React 19 + TypeScript
- Vite
- **Tailwind CSS v4** (`@tailwindcss/vite`) with custom `@theme` tokens in `src/styles/globals.css`
- **`lucide-react`** icons
- `oxlint`

## Project Structure

```text
DoerAi/
├── assets/
│   └── preview.png              # README hero preview screenshot
├── index.html
├── public/
│   ├── favicon.svg
│   ├── wordmark-light.svg       # README logo (light mode)
│   └── wordmark-dark.svg        # README logo (dark mode)
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   └── globals.css          # Theme tokens, animations & tactile button utilities
    ├── data/
    │   ├── content.ts           # Copy, scenarios, roadmap & GITHUB_URL
    │   └── mockupScenes.ts      # 4 animated desktop workspace scenes
    └── components/
        ├── BrandMark.tsx        # Layered-D monogram & [D]oer wordmark
        ├── GitHubIcon.tsx
        ├── Navbar.tsx           # Scroll-morphing frosted capsule navbar
        ├── Hero.tsx             # Rotating 3-line hero + CTAs
        ├── DoerAppMockup.tsx    # Fixed 16:10 scaled stage + floating Doer window
        ├── MockupDesktop.tsx    # Authentic VS Code, Terminal, YouTube, Browser & Settings panes
        ├── LogoRibbonDivider.tsx
        ├── ValueStrip.tsx       # 2 · 1 · 2 bento grid
        ├── Showcase.tsx
        ├── HowItWorks.tsx
        ├── SafetySection.tsx
        ├── InstallSection.tsx
        ├── Roadmap.tsx
        └── Footer.tsx
```

## Getting Started

```bash
pnpm install
pnpm dev
```

### Other Commands

```bash
pnpm build     # Type-check and build for production (dist/)
pnpm preview   # Preview the production build locally
pnpm lint      # Run oxlint
```

## Easy Customization

- **GitHub repository URL:** Update `GITHUB_URL` in `src/data/content.ts` — it powers the navbar, install commands, coming-soon buttons, and footer links.
- **Demo video:** Replace the placeholder frame inside `src/components/Showcase.tsx` with your `<video>` element or embed once recorded.
