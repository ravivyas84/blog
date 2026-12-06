---
title: "The Economics of Personal Software"
date: "2026-12-06"
slug: "the-economics-of-personal-software"
tags:
  - artificial-intelligence
  - software-development
description: "Building software for one, and sharing the recipes that make it possible."
author: "Ravi Vyas"
---

I don't think I'll be paying for a lot of software going forward.

I've already cancelled Readwise and Bear. A while back, building my own [Daily Notes extension](/dailynotes/) for VS Code got me off NotePlan. Backblaze is next: after a drive died on me, I'm moving my backups to Google and Apple's cloud storage, where I already have the space.

I want to be clear: all of these are great products. I didn't just try them, I renewed them year after year. Nothing went wrong with them. What changed is the market around them, because the cost of building a tool that fits me exactly has dropped to almost nothing.

In 2014 I wrote a post called [Going Downhill from "Let's Build It In House"](/2014/12/06/going-downhill-from-lets-build-it-in-house/). The advice was simple: don't build your own tools, just buy them. For a company in 2014, I still think that was right. For one person in 2026, the maths looks very different. I'd already started walking that advice back earlier this year in [Dev Tools and Moats](/2026/03/01/dev-tools-and-moats/).

Over the last two weeks, I've built two macOS apps for myself, and I'm working on a third. It still feels odd to say "built" when I haven't looked at a single line of code.

## Folio Explorer

I went through [a lot of note apps](/2020/06/22/notes-on-note-taking/) before settling on VS Code. It had agents and good tooling, and I could build the missing pieces myself, like the Daily Notes extension that replaced NotePlan. That setup worked well for taking notes. When I clipped a blog post to Markdown to read later, though, I wanted to read it as prose, highlight passages, and leave annotations. Opening it in a code editor still felt like opening a file for work. That gap was what Readwise and Bear had been filling for me.

So I built Folio Explorer, a Markdown editor and viewer with highlights, annotations, PDF and diagram support, and a built-in local MCP server. The MCP server means my agents can read my highlights and notes directly, which is something I never got from the apps I was paying for.

![Folio Explorer showing a Markdown document with highlights and annotations](/assets/folio-explorer.jpeg)

## Disk Library

An 8 TB hard drive died. I'd forgotten to encrypt it, so I wasn't comfortable sending it in for recovery. Replacing it was expensive, and now I'm downloading my backup from Backblaze in batches. Backblaze did its job, the data is there. But getting terabytes back over the internet is slow, and it made me rethink where my backups should live. I already pay for plenty of space on Google and Apple's cloud storage, so that's where they're going.

As I went through the backups, I realized how many duplicate files I had. I also don't keep all my drives plugged in, so finding a file could mean reconnecting drives just to see what was on them. I wanted a catalog like the one you'd find in a library: somewhere to look up what I have and where it lives. Disk Library lets me search across drives even when they're disconnected, find duplicates I can review and remove, and see what's taking up space.

![Disk Library showing its file catalog and connected drives](/assets/disk-library.jpeg)

## Inbox Atlas

I'm building a third tool now, called Inbox Atlas. The idea is to take a Gmail export from Google Takeout and see which senders account for the most email noise. That gives me a place to start. I can go back to Gmail and clear things out one sender at a time. Why start from Takeout? It's simpler: no auth and no online connection required, and it forces me to back up my Gmail ;)

## An audience of one

I've made [web apps and a VS Code extension](/projects-and-tools/) before. Folio Explorer and Disk Library are my first native macOS apps. If I can find a file without plugging in several drives, or spend an evening reading and highlighting the things I've saved, that's enough to justify the time I put in. That's what changes the economics for me: **a tool can be worth making even if its audience is one.**

Building software has become very cheap. As I put it in [Something Big Is Indeed Happening](/2026/02/22/something-big-is-happening-notes-from-my-world/), code is cheap now. Between my annual subscriptions to Claude and ChatGPT, I get, in theory, an endless supply of software I can build for myself (usage limits permitting). That's on top of everything else I already use those tools for. Those two subscriptions are now doing the work of several others.

It isn't free, though. I'm the only one fixing bugs, and when macOS changes something, nobody is shipping me an update. I'm trading subscription fees for my own evenings. For now, that's a trade I'm happy to make.

## Recipes, not repos

I don't think I'll open-source the code. I'd rather open-source the recipes: the instructions and context someone could give their own AI agent to rebuild a tool tailored to their needs, with newer, more powerful models.

My code is shaped around my drives, my folders, and my habits. Your version of Disk Library probably needs to work differently. A recipe tells your agent what the tool is for, what decisions I made and why, and what I'd do differently. Your agent can take it from there.

Perhaps the recipe matters more than the source code now.
