# Product Specification

Premium link-in-bio platform for creators. The primary experience stays as
simple as a conventional link-in-bio product; advanced customization is
optional and progressively disclosed.

## Audiences

Content creators, influencers, fashion/beauty/lifestyle creators, affiliate
creators, freelancers, developers, artists, creative professionals.

Initial market: Indonesia. Architecture must support international users.

## The page

A creator's public page is a single vertical composition of sections:

| Section | Contents | Notes |
|---|---|---|
| Hero / identity | Avatar or cover, display name, username, location, biography | Biography and location hidden when empty |
| Social links | Instagram, TikTok, GitHub, WhatsApp, LinkedIn, YouTube, X, Facebook, custom URLs | Custom labels, ordering, visibility |
| Project showcase | Title, short description, cover, category, stack, repository URL, live URL, status | Grid, list, asymmetric variants |
| Gallery | Image, alt text, caption, category, ordering | Masonry, grid, horizontal variants |
| Music | Spotify/YouTube embeds | Phase 5; validated canonical URLs only |
| About | Short and extended biography | |
| Contact | Email, WhatsApp, external links | |
| Footer | Creator signature, platform attribution | Restrained |

## Verified project registry (founder)

Derived only from repo metadata, READMEs, and the founder. Never invented.
Source: GitHub API, 2026-12-11.

| Project | Stack | Repo | Live | Description (verbatim source) |
|---|---|---|---|---|
| TRIVENT Business Solutions | TypeScript | [trivent-website](https://github.com/KhonsuGod/trivent-website) | [trivent-web-alpha.vercel.app](https://trivent-web-alpha.vercel.app) | — none provided |
| Khonsu Socials | JavaScript | [khonsu-socials](https://github.com/KhonsuGod/khonsu-socials) | [khonsu-socials-web.vercel.app](https://khonsu-socials-web.vercel.app) | — none provided |
| ZAZOUIM Bug Hunter | Python | [zazouim-bug-hunter](https://github.com/KhonsuGod/zazouim-bug-hunter) | — | "Local-first Windows desktop workstation for authorized security research." (README) |
| HID Fingerprint Approval | Electron, PHP | [HID-Fingerprint-Approval](https://github.com/KhonsuGod/HID-Fingerprint-Approval) | — | "Desktop fingerprint approval application built with Electron, PHP, and HID DigitalPersona integration." (repo description) |
| ZAZOUIM OSINT | Python, PySide6 | [zazouim-OSINT](https://github.com/KhonsuGod/zazouim-OSINT) | — | "Kali Linux-inspired local dataset viewer for ethical OSINT education." (repo description) |
| Erlin Minasih Portfolio | HTML | [erlin-minasih-portfolio](https://github.com/KhonsuGod/erlin-minasih-portfolio) | [erlin-minasih-portfolio.vercel.app](https://erlin-minasih-portfolio.vercel.app) | — none provided |

## Themes

| Theme | Direction | Palette anchors | Fonts |
|---|---|---|---|
| Lunar (founder) | Dark editorial, monochrome, fine borders, asymmetric composition | Ink #181817, Graphite #373733, Ash #85847C, Paper #E9E4D7, Lunar #B1A185 | Cormorant Garamond + Geist |
| Editorial | Warm paper, magazine composition, portrait-first imagery | — | Cormorant Garamond + DM Sans |
| Studio | Minimal, structured grid, neutral surfaces | — | Geist + Manrope |
| Archive | Vintage paper texture, fine-art presentation | — | TBD |

Themes differ through composition, typography, spacing, and layout — never
colour alone. Lunar ships first; Editorial next; the rest after the theme
engine proves reusable.

## Customization levels

- **Quick mode** — pick a theme, edit name/bio, upload avatar, add links,
  toggle sections, publish. No design vocabulary required.
- **Studio mode** — theme selection, custom colors, typography pairings,
  layout variants, section ordering and visibility, motion presets, preview.
- **Advanced mode (constrained)** — drag-and-drop ordering, layout variants,
  width/alignment/spacing overrides, per-section motion, undo/redo.
  No arbitrary absolute positioning, custom JavaScript, raw HTML, or
  free-form CSS.

All modes edit the same underlying content. Switching modes never deletes
content or silently resets overrides. Reset actions require confirmation.

## MVP acceptance

MVP is done when a creator can register, claim a unique username, edit
profile, add and reorder links, manage projects and gallery, choose a theme,
preview, publish, and share a public URL that renders responsively without
authentication — while empty sections stay hidden, unpublished drafts stay
private, and reduced-motion preferences are respected. See docs/ROADMAP.md.

## Non-goals (MVP)

- Full website builder or arbitrary third-party embeds.
- Spotify OAuth, autoplaying audio, or scraping protected platforms.
- Custom domain purchasing or provisioning without explicit approval.
- Founder content baked into reusable theme code.
