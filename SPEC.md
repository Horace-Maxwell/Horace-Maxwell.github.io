# Portfolio website spec

Status: approved by Horace on 2026-11-29 ("SPEC 没问题"). Two small build notes are at the end.

## 1. Purpose

- **Audience:** employers and anyone else who wants to see what I can do.
- **Positioning:** first, someone who builds products with AI; second, a business analyst.
- **The one line a visitor should remember:** "I build AI products that show their work."
- **What links the three projects:** each one makes AI show its evidence instead of making things up.

## 2. Address and files

- Live address: `https://horace-maxwell.github.io` (repository `Horace-Maxwell/Horace-Maxwell.github.io`, public, GitHub Pages from `main` / root).
- Files: `index.html`, `style.css`, `script.js`, `SPEC.md`, `PROMPTS.md`, `README.md`, and `images/` for the three SVG illustrations.
- Plain HTML, CSS and a little JavaScript. No frameworks, no build step. Comments in the code explain each part for a beginner.
- No template was used; the site is built from scratch.

## 3. Page layout (one page, top to bottom)

### 3.1 Header (stays at the top while scrolling)

- Left: "Horace Dong".
- Right: links to Projects, About, Contact, and a light/dark toggle button.
- On a phone the links stay on one line in smaller type; nothing hides behind a menu.

### 3.2 Intro

- Name: **Horace Dong**
- Headline: **I build AI products that show their work.**
- One sentence under it: "Sophomore at Carnegie Mellon's Tepper School of Business. I make AI tools that cite their sources, check their own claims, and say what they cannot do."
- Two buttons: "See projects" (scrolls down) and "Email me".

### 3.3 Projects (three cards)

Each card has an SVG illustration, a title, four short labelled parts (What it is / Why I built it / What happened / What I used) and buttons. Cards fade in as they scroll into view.

**Card 1. Receipts: sourced weekly stock briefs**

- *What it is.* Every Monday, Receipts reads last week's SEC filings and news for a 10-stock watchlist and writes a short brief for a student-managed fund analyst. Each brief gives a call against the S&P 500 for the next 20 trading days (bullish, neutral or bearish), a confidence level, and the evidence on both sides. Code checks that every quote appears word for word in its source, and that every number comes from the quote or the price data. A person still makes the decision; it never trades or gives price targets.
- *Why I built it.* It grew out of NewsBot, a personal bot I run that collects news across AI, world, finance and tech every morning and sends me a summary. Receipts was my attempt to turn that kind of digest into something an analyst could actually work from, which meant every claim had to be checkable.
- *What happened.* In the midpoint test (10 cases, 3 runs each), all 30 briefs matched their sources, the agent ignored planted instructions in 15 of 15 runs, and it flagged all 4 critical events in every run. Passing everything mostly told us the cases were too easy, so the final test set is adversarial.
- *What I used.* Claude, Python, Streamlit, SEC EDGAR, GDELT news, Yahoo Finance prices, FRED.
- Note line: Team project with Kevin Wang · 70-445 AI for Business Leaders, Carnegie Mellon.
- Buttons: **Live demo** → https://receipts-70445.streamlit.app/ · **Code** → https://github.com/Horace-Maxwell/receipts-70445
- Illustration: a paper receipt with a check mark and a small link icon.

**Card 2. Horosa Skill: AI that runs the calculation instead of guessing**

- *What it is.* An open-source tool layer that lets AI assistants such as Claude, ChatGPT and Codex call 119 real techniques from Horosa, a desktop app for astrology and Chinese metaphysics, on the user's own machine and offline. The AI does not make up the chart. It calls the engine, gets a structured result, and has to ask the user for any missing setting (time, place, time zone and so on) before it runs.
- *Why I built it.* I wanted AI to stop making things up, and I wanted anyone to be able to study these traditions with a systematic, checkable method: the same inputs always give the same result, and every claim can be traced back to how it was computed.
- *What happened.* 541 GitHub stars and 97 forks (as of November 2026); 8,199 automated tests; a 125-case benchmark that includes adversarial cases such as a wrong chart and a user pushing for flattery. Released for macOS and Windows, and a hosted version is listed in the ChatGPT plugin directory.
- *What I used.* Python, the Model Context Protocol (MCP), a JSON-first command-line tool, GitHub Actions, and Claude Code for much of the development.
- Note line: Personal project.
- Buttons: **Live demo** → the Horosa plugin in ChatGPT (https://chatgpt.com/plugins/plugin_asdk_app_6aee791ab12481918a546e97d0d69a2b) · **Code** → https://github.com/Horace-Maxwell/horosa-skill
- Illustration: a circular chart with a small "source" card attached to it.

**Card 3. UI-Evaluator: a method for AI-built web pages, not just taste**

- *What it is.* An Agent Skill and Claude Code plugin. When a coding agent builds or reviews a web page, it starts from who the users are and what each page is for, checks the rendered page in a real browser (accessibility, contrast, layout, AI-template tells), has separate reviewers who never saw the builder's reasoning judge the design, and fixes one verified problem at a time.
- *Why I built it.* I wanted AI-built pages to stop looking the same. After taking Designing Human Centered Software (05-391) at CMU, I wanted to put methods from that course, such as heuristic evaluation and cognitive walkthroughs, to work in a tool people actually use.
- *What happened.* On six test pages it found all 51 planted defects with no false alarms on the clean page. In a benchmark of 22 builds, pages made with it had no hard AI tells and no invented details, while most pages made without it did. It is honest about the limits too: in blind comparisons people still preferred the unaided page's looks more often, and it costs about 2.7× the tokens.
- *What I used.* Node.js, Playwright, axe-core, Claude Code plugins and subagents.
- Note line: Personal project.
- Buttons: **Live demo** → the "Before and after" section of the README (https://github.com/Horace-Maxwell/UI-Evaluator#before-and-after), since a plugin has no web page of its own; the button reads "See before / after" · **Code** → https://github.com/Horace-Maxwell/UI-Evaluator
- Illustration: a browser window with a magnifying glass over it.

### 3.4 About

> I'm a sophomore at Carnegie Mellon's Tepper School of Business. Outside of building things, I read philosophy and psychoanalysis.

### 3.5 Contact

- Email: maxwelldhx@gmail.com (a `mailto:` link)
- GitHub: https://github.com/Horace-Maxwell
- No LinkedIn, phone or address.

### 3.6 Footer

- "Built with Claude Code from a written spec. The spec and every prompt are in the repository." with a link to the repository.
- "© 2026 Horace Dong"

## 4. Visual style

- Light and minimal, in the spirit of Apple's pages: lots of white space, large clear headings, short lines of text.
- Font: the system font (San Francisco on Apple devices, Segoe UI on Windows).
- Colours: near-black text on white; grey for secondary text; one accent colour, Apple-style blue (`#0071e3` in light mode, `#2997ff` in dark mode), used only for links and buttons.
- Dark mode: near-white text on near-black. The first visit follows the device setting; after the visitor presses the toggle, the choice is remembered on that browser.
- Cards: white (dark grey in dark mode) with rounded corners and a very light shadow; on a wide screen the three cards sit in one column with the illustration beside the text; on a phone the illustration sits above the text.
- Illustrations: simple line drawings in SVG that use the same grey and blue, so they switch with dark mode.

## 5. Interactive features

1. Light/dark toggle, remembered in the browser.
2. Project cards fade in as they scroll into view. Anyone whose device asks for reduced motion sees them without the animation.
3. "Live demo" and "Code" buttons on every card; links that leave the site open in a new tab.

## 6. Must work

- Readable on a phone (checked at 375 px wide) with nothing running off the screen.
- Every link works, including the email link.
- Keyboard users can reach every link and button, and focus is visible.
- Text contrast meets WCAG AA in both modes.

## 7. Keep off the site

- No homework or quiz solutions from any course.
- No private repositories and nothing from NewsBot's content; it is mentioned in one sentence only.
- No phone number, home address or photos of other people.

## 8. Build notes (changes made while building, after approval)

- The three illustrations are drawn inside `index.html` instead of separate files in `images/`, so they can change colour when the visitor switches to dark mode.
- Links use a slightly darker blue (`#0066cc`) in light mode so they pass contrast on the grey cards; filled buttons keep `#0071e3`.
