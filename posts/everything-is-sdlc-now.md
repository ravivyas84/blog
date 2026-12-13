---
title: "Everything Is SDLC Now"
date: "2026-12-13"
slug: "everything-is-sdlc-now"
tags:
  - artificial-intelligence
  - product-management
  - Knowledge Work
description: "How AI brings the principles of software engineering to knowledge work: codify your artifacts, render views from one source, and let your roadmap fail a build."
author: "Ravi Vyas"
relatedPosts:
  - the-economics-of-personal-software
  - ide-as-thinking-harness
  - future-of-knowledge-work
---

I no longer author my product roadmap in PowerPoint. I write it in Markdown, link my features to Epics and prototypes, and run a local Astro site (with search built in) to render different versions of that roadmap from the same underlying files. From that same setup, I generate slide decks, publish to Confluence, and spin up custom HTML/CSS dashboards for specific meetings.

In a previous post, [The Economics of Personal Software](/2026/12/06/the-economics-of-personal-software/), I wrote about how AI has made it cheap enough to build custom software for an audience of one. At the end of the day, that is what this setup is: my own personal product management software.

I originally thought of this habit as **Codify Everything**. Not turning everything into executable code (a roadmap does not need to be a Python program), just storing your work in machine-readable formats that fit the job (Markdown, YAML, JSON, Mermaid, Draw.io, HTML/CSS, and code when you need a tool).

Doing this gives you Git history, diffs, and rollback. It separates the layer you edit from the presentation layer, lets you render multiple views from one source, makes everything searchable (through site search or global search in editors like VS Code), and keeps you independent of any single app or AI agent (which is an explicit goal for me).

More importantly, this setup lets me use AI in two different ways. For the repeatable stuff (rendering views, checking rules, cleaning data), I use AI to build small programs so plain software handles the work. For the messy thinking work, I use AI to build my artifacts with me, and then refine, question, and remix them across my entire body of work. And once your work lives like code, an interesting question opens up.

What if a product roadmap could fail a build?

## Why should software engineers have all the fun?

In software engineering, the Software Development Life Cycle (SDLC) is how teams take an idea through design, implementation, validation, delivery, and maintenance. Around it, engineers built an integrated everyday workflow: version control, branching, pull requests, automated tests, continuous integration, deployment, and rollback.

Other professions version and review work too (lawyers redline contracts, finance teams lock quarterly models), so engineers did not invent rigor. What they have is a cheap, connected system where all of these habits reinforce each other. Most product folks were locked out of that because the tooling required writing and thinking like a developer, so we settled for `Roadmap_Q3_Final_v4_ExecReview.pptx`. AI removes that syntax and tooling barrier.

Map those habits to product work and the parallel is immediate:

| Software practice | Product work equivalent |
|---|---|
| Requirements | Define the outcome, audience, constraints, and feature metadata |
| Design | Decide the underlying data model and view rules |
| Implementation | Use AI to author and update structured source and renderers |
| Source control | Track changes, decisions, and versions in Git |
| Branching | Try an alternate roadmap scenario without touching the main one |
| Review | Review proposed scope or priority changes before merging |
| Testing | Check for missing metadata, broken dependencies, and explicit rules |
| Deployment | Publish approved views to slides, Confluence, or a dashboard |
| Maintenance | Update the source, regenerate views, and revert cleanly if needed |

You do not need a ten-step pipeline for every quick note. The point is simpler: now that AI has lowered the cost, why should software engineers be the only ones who work this way?

## Own the artifact, not just access to it

Software itself is codified. An engineer can open a repo in any editor, point any AI agent at it, run a script across it, and inspect its history without asking a vendor for permission. Yet the artifacts software manages (roadmaps, specs, feature definitions) are usually trapped inside the applications used to create them.

When you or an AI agent try to work on those artifacts, you go through a UI, an API, or an export button. Very quickly you run into pagination, rate limits, missing fields, and no bulk operations. An agent makes twenty API calls just to reconstruct one feature. Often, you are fighting the limits of the access channel, not the complexity of the work itself.

A product feature is also more than its current description. It has dependencies, an Epic or strategic objective, research links, scope changes, and a history of why decisions were made. In most tools, that context is scattered across separate objects, comment threads, and vendor changelogs. Export the page and you lose the context.

APIs still do real work (permissions, confidentiality, concurrent edits, collaboration), and direct access does not mean unrestricted access. Still, the relationship between tools and work is backwards. Applications should serve your artifacts, not imprison them. When your files, links, and history live in a portable repo, you can point any AI at the whole context to question assumptions, spot gaps, and remix the material without waiting on a vendor's roadmap. The app can be temporary; the artifact persists.

## Stop authoring in PowerPoint

Once the source is separate from the tool used to view it, a familiar PM habit starts to look backwards.

**Stop authoring in PowerPoint. Start rendering to PowerPoint.**

Most product teams maintain one roadmap deck for executives, another for engineering, another for business stakeholders, and a Confluence page for everyone else. Every time a date slips or a priority changes, you update one deck, forget another, and spend the next meeting arguing about which slide is current. In my setup, each feature lives as a structured Markdown file with simple metadata.

From that single collection of files, my local Astro site renders different roadmap views (with search built in), and I generate executive decks, Confluence updates, and throwaway HTML/CSS dashboards for specific meetings. PowerPoint and Confluence stop being where you author truth; they become presentation layers.

Different audiences also carry different levels of commitment, not just different levels of detail. What you commit internally to engineering is not always what you promise externally. Do not let AI guess at those distinctions; model them explicitly in the metadata and view rules.

Visual editing still has a place, because dragging boxes around or sketching a layout helps folks think. Just keep the boundary clean: either generated outputs are disposable and read-only, or edits flow back into the canonical source. Two uncontrolled copies put you right back in sync hell.

The same approach extends to the rest of my PM artifacts:

- PRDs and prototypes: in my workflow, I build functional prototypes from PRDs, go the other way around by deriving PRDs from prototypes, and often do a mix of both (even though a prototype alone still cannot capture every business rule or edge case). Because both live next to the feature definitions, AI can keep them aligned and challenge mismatches between what the spec says and what the prototype actually does.
- Diagrams: I am a heavy Draw.io user, and generating or updating Draw.io and Mermaid definitions directly with AI saves a ton of time while keeping diagrams easy to inspect and refine visually.

## When your roadmap can fail a build

Rendering slides from Markdown is convenient. Making your product work computable is where the SDLC idea actually pays off.

When an engineer opens a pull request, continuous integration runs automatically. Linters flag missing syntax, unit tests check individual pieces, integration tests catch conflicts, and a broken change fails the build before it ever ships.

Apply that same mindset to a codified roadmap and spec repo, and your roadmap can literally fail a build:

- Linting: a commit fails if a feature marked `committed` is missing an owner, a target quarter, or a linked Epic.
- Dependency checks: a commit fails if `feat-checkout-retry` is scheduled for Q3, but depends on `cap-billing-webhooks` which just slipped to Q4.
- Consistency checks: a scope change in one feature flags a conflict with a requirement or commitment in another product area.
- Build and publish: once checks pass and a human approves the PR, the pipeline regenerates the Astro views, updates the slides, tags the quarterly release, and publishes to Confluence (with clean rollback if leadership reverses a call).

This gets much more powerful when artifacts are connected. If strategy links to Epics, Epics link to features, and features link to PRDs, prototypes, implementation, and tests, a change at the top stops being guesswork. You can run impact analysis and see exactly which downstream specs, prototypes, or tests need another look. Plain text alone does not give you traceability (you need stable IDs and maintained links), but once those links exist, documents stop being dead ends.

Version control also has a blind spot: Git shows *what* changed between Tuesday and Friday, not *why*. Storing the original problem statement, rejected alternatives, assumptions, and decision records alongside the artifacts fixes that. Versioning preserves what you changed; context preserves why you changed it.

Ironically, the more I use AI to build these systems, the less I need AI to actually run the work. A lot of folks right now are throwing agents at repeatable tasks that a 50-line script can handle faster and more reliably. I do not need an LLM every Monday to tell me two features have conflicting dependency dates, or to dedupe a fresh CSV. I need AI to help me write the program that checks it every single time.

That keeps AI focused on the work that actually needs it: refining a PRD, questioning unstated assumptions, spotting contradictions across Epics, and remixing the same underlying context into a customer brief or an engineering deep dive. Treat AI's judgments as input for a human reviewer, not automated truth, and you get deterministic reliability for the rules plus a sharp thinking partner for the ambiguity.

## Beyond product management

None of this is specific to product managers. Any field that runs on recurring documents, spreadsheets, or manual reports can work this way.

Take data and analysis. I no longer use Excel for most of my recurring data work. Instead, I hand the raw data to AI to build me custom dashboards. The code behind those dashboards handles new data automatically whenever I dump in a fresh CSV, including deduping records and refreshing the views.

I am not asking AI to make a one-off chart every week. The CSVs are the raw inputs, the ingestion and deduping logic is reusable code I can inspect and improve, and the dashboard is a presentation layer. Every time new data lands, the pipeline runs cleanly without me wrestling with VLOOKUPs, broken pivot tables, or copy-paste errors.

The exact same pattern works across finance and ops (reconciling monthly exports and flagging anomalies), marketing (pulling campaign CSVs into repeatable attribution views), research (structuring interview transcripts so AI can question themes and trace claims back to quotes), and legal or compliance (versioning policy clauses and checking downstream templates when a rule changes). Anywhere folks are manually wrangling static files every week, there is a small SDLC waiting to replace it.

## From knowledge work to knowledge factories

Put codified artifacts, direct access, explicit links, validation, and repeatable transforms together, and automation starts growing naturally out of everyday work.

Most folks use AI one chat prompt at a time ("review this roadmap" or "turn this PRD into a mock"), and the prompt vanishes into chat history. When your work lives in a repo, the progression is gradual: first you ask AI to review your roadmap for dependency gaps; next time you save those criteria in a file; after that you turn the objective checks into a small script that runs on every change. A one-off prompt quietly becomes a reusable pipeline.

Do that across your recurring workflows and you end up with small production lines: a roadmap pipeline turning feature definitions into validated audience views, a prototype pipeline pairing PRDs with a design system, or a doc pipeline generating release notes and Confluence pages from approved product artifacts.

The payoff is compounding improvement. Spend an hour polishing a roadmap deck by hand and you improve one deck. Spend an hour improving your roadmap pipeline (encoding a hard-won lesson from a mistake that burned you last quarter into a validation rule or review prompt) and you improve every roadmap you produce after that. Your expertise stops living only in your head and starts accumulating inside the system that produces your work.

### Am I advocating for a feature factory?

In product management, the phrase "feature factory" carries well-earned baggage: teams measured on shipping output instead of solving customer problems. That is not what I am arguing for.

Knowledge work is not stamping out identical widgets. Discovery, customer empathy, negotiation, strategy, and tough trade-offs are messy and human. You cannot automate judgment, and you should not try to measure a PM by how many PRDs or prototypes they crank out.

The line is between *making decisions* and *carrying them out cleanly*. Deciding which customer problem is worth betting on is human work. Turning that bet into consistent specs, aligned roadmap views, verified dependencies, updated prototypes, and accurate docs is operational plumbing. Industrialize the production and consistency of artifacts, not the exercise of judgment.

There is a second, subtler risk here too. When generating PRDs, prototypes, and test cases becomes nearly free, teams will inevitably start generating far more material than anyone can meaningfully read. The bottleneck stops being *producing* artifacts and shifts to *reviewing them, understanding them, and making decisions*. A factory that floods your team with polished AI output nobody has time to scrutinize is worse than no factory at all.

## Inheriting the bad along with the good

Borrowing software engineering's strengths means inheriting its headaches too:

- Review overload: cheap generation makes it easy to drown stakeholders and engineers in 15-page PRDs and endless prototype variations. Discipline around keeping outputs concise matters more, not less.
- Organizational adoption: running this as a solo PM building your own personal product management software is straightforward. Getting a 200-person org with shared permissions, compliance rules, and entrenched Confluence/Jira habits to work out of repos is a much harder change-management problem.
- Technical debt and upkeep: a PM maintaining twenty brittle AI-generated scripts and custom dashboards can easily lose more time to maintenance than they save. For genuine one-offs, just make the slide or write the doc.
- AI agent lock-in: escaping SaaS silos only to trap your context, decisions, and prompts inside one AI vendor's chat history is just trading one lock-in for another. Keep durable files, schemas, and instructions portable so you can swap models and agents without starting over.
- False confidence: a roadmap can pass every lint check, satisfy every dependency rule, and render into four spotless views, and still be a terrible roadmap. Automated checks verify consistency, not whether you are building the right thing.

## Where I am with this today

I am not running all of this end to end yet. Here is where my own setup actually stands right now:

| Practice | Status | My current setup |
|---|---|---|
| Codified roadmap & views | Already doing | Markdown editing layer + local Astro site (with search), plus generated decks and Confluence publishing |
| Disposable dashboards | Already doing | Custom HTML/CSS views spun up for specific meetings |
| Diagrams with AI | Already doing | Heavy Draw.io user (plus Mermaid), generating and iterating on diagrams with AI |
| PRDs & prototypes | Already doing | Building prototypes from PRDs, PRDs from prototypes, and a mix of both |
| Non-Excel data pipelines | Already doing | Dumping fresh CSVs into AI-built dashboard code that handles deduping automatically |
| Connected artifacts | Partly there | Features are linked to Epics and prototypes; full end-to-end traceability is still a work in progress |
| Git branching & PR reviews | In the pipeline | Moving beyond basic versioning toward branching and PR-style reviews |
| Decision records | In the pipeline | Capturing explicit rationale and rejected options alongside artifacts |
| Spec-driven tests | Not there yet | Haven't wired test generation directly alongside specs yet |
| Linting & CI builds | Not there yet | Not running automated build checks on roadmaps yet |
| Knowledge factories | Not there yet | Not at a repeatable factory level yet, though that is where I want to get to |

## End note

For most of my career in product management, if I wanted to get better at creating roadmaps, I would spend time improving how I created roadmaps (the process).

Today, I find myself spending time improving the system that creates them (the product).

When I find a mistake in a roadmap, I can fix it. I can also add a check that catches the same mistake in every subsequent roadmap. When someone asks a particularly insightful question during a review, I can make it part of every future review. When I discover a better way to communicate something, I can incorporate it into the renderer.

Over time, some of my experience and expertise start accumulating in the systems I build.

The unit of productivity shifts from the artifact to the system that produces it.

Software engineers have been working this way for decades. They build their own tools, automate repetitive tasks, write tests for bugs they have encountered, and continuously improve their development environments.

What has changed is that I can now justify doing all of this for my work as a product manager.

And I suspect I am going to see a lot more people outside software engineering doing the same.

Everything is SDLC now.