---
title: Disk Library
slug: disk-library
description: "Disk Library is a work-in-progress macOS app that catalogs your drives so you can search them while disconnected, find duplicate files, and see what's taking up space."
---

<div class="wip-callout">
  <span class="wip-callout__badge">Work in progress</span>
  <p>Disk Library is still being built and isn't available yet. <a href="#stay-updated">Sign up for my newsletter</a> to hear when it's ready.</p>
</div>

Disk Library is a native macOS app that catalogs your drives, like the catalog in a library: one place to look up what you have and where it lives. Search across your drives even when they're disconnected, find duplicates to review and remove, and see what's taking up space.

![Disk Library showing its file catalog and connected drives](/assets/disk-library.jpeg)

---

## Why I Built It

An 8 TB hard drive died on me. While I went through my backups, I realized how many duplicate files I had. I also don't keep all my drives plugged in, so finding a file could mean reconnecting several drives just to see what was on them.

I wanted to look things up without plugging anything in. You can read the longer story in [The Economics of Personal Software](/2026/12/06/the-economics-of-personal-software/).

---

## Features

### Search Disconnected Drives

Disk Library keeps a catalog of each drive, so you can search for a file even when the drive isn't connected. Plug in only the drive you need.

### Find Duplicates

See which files exist in more than one place, then review them and remove the copies you don't need.

### See What's Taking Up Space

Find out where your storage is going across your drives.

---

<section class="product-subscribe" id="stay-updated" aria-labelledby="product-subscribe-title">
  <h2 class="product-subscribe__title" id="product-subscribe-title">Stay updated on Disk Library</h2>
  <p class="product-subscribe__copy">Disk Library is a work in progress. Sign up for my newsletter and I'll let you know when it's ready, along with new essays and experiments. No spam.</p>
  <form class="product-subscribe__form" action="https://ravivyas.substack.com/subscribe" method="get" target="_blank">
    <label class="sr-only" for="product-subscribe-email">Email address</label>
    <input class="product-subscribe__input" id="product-subscribe-email" name="email" type="email" placeholder="you@example.com" required>
    <button class="product-subscribe__button" type="submit" data-umami-event="Newsletter subscribe" data-umami-event-placement="product-disk-library">Subscribe</button>
  </form>
</section>

<div class="dn-cta-bar">
  <span class="dn-cta-label">Disk Library &mdash; work in progress</span>
  <a class="dn-cta-button" href="#stay-updated">Get updates &rarr;</a>
</div>
