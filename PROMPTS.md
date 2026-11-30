# Prompt log

Tool: Claude Code (Claude desktop app). Each entry is the prompt I gave, followed by one line on what came back and what I changed.

## 1. Starter prompt (from the 70-445 assignment page)

> I want to build a personal portfolio website that shows off projects I'm proud of, hosted for free on GitHub Pages.
>
> Before writing any code, interview me about what I want on my website. Ask about 10 questions to really dig deep and make sure it is what I want, and keep the whole interview to about 15 minutes. Ask one question at a time and wait for my answer before asking the next one. Cover who the site is for, which projects to feature and the story behind each one (what it was, why it mattered, what I used), what I want a visitor to remember about me, the look and feel I like, and how people should contact me. If one of my answers is vague, ask a follow-up.
>
> When the interview is done, write up a spec for the site: the sections, the text for each project, the visual style, and any interactive features. Show me the spec and check it with me. Do not start building until I tell you the spec is right.
>
> Once I approve the spec, build the site with plain HTML, CSS, and a small amount of JavaScript (no frameworks, no build step), split into index.html, style.css, and script.js. If I don't have a photo for a project, make a simple SVG illustration for it instead. Make sure it looks good on a phone, and add comments in the code explaining what each part does so a beginner can follow it. Save the approved spec in a file called SPEC.md.
>
> Then we can deploy the site to GitHub Pages. Walk me through it step by step, and if you can't do a step for me, tell me exactly what to click or type.

Result: the assistant started a one-question-at-a-time interview.

## 2. Interview (10 questions, about 15 minutes)

I answered one question at a time: audience (employers; AI product builder first, business analyst second), which projects (I asked the assistant to look through my public GitHub and suggest some; I picked Receipts, Horosa Skill and UI-Evaluator), the story behind each, the one line to remember ("I build AI products that show their work"), the About text, the look (light, minimal, Apple-like, with a dark-mode toggle), contact (email and GitHub, no LinkedIn) and extras (Live demo / Code buttons, fade-in cards, a footer line about how the site was built).

Result: the assistant drafted the three project descriptions from the repositories' READMEs. I corrected two things: Receipts should say only "Team project with Kevin Wang", and the "why I built it" lines should use my own reasons (NewsBot for Receipts; stopping AI from making things up for Horosa Skill; turning 05-391 methods into a production tool for UI-Evaluator).

## 3. "SPEC 没问题" (the spec is right; go ahead)

Result: the assistant built index.html, style.css, script.js and README.md from the approved spec, and added two build notes to SPEC.md (illustrations drawn inside index.html so they follow dark mode; a darker link blue for contrast).

## 4. "可以发布" (ready to publish)

I previewed the site in light mode, dark mode and at phone width and made no follow-up edits before publishing. Result: the assistant created the public repository Horace-Maxwell.github.io, pushed these files and turned on GitHub Pages.

## 5. Fix found while testing the live site

On a phone-width screen the first project card stayed invisible until I scrolled a little, because a tall card never had 12% of itself on screen at first. Result: the assistant lowered the fade-in trigger to 5% in script.js and pushed the fix.
