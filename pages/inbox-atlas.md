---
title: Inbox Atlas
slug: inbox-atlas
description: "Inbox Atlas is a work-in-progress tool that reads a Gmail export from Google Takeout and shows which senders account for the most email noise."
---

<div class="wip-callout">
  <span class="wip-callout__badge">Work in progress</span>
  <p>Inbox Atlas is still being built and isn't available yet. <a href="#stay-updated">Sign up for my newsletter</a> to hear when it's ready.</p>
</div>

Inbox Atlas is a tool for working out where your email noise comes from. It reads a Gmail export from Google Takeout and shows which senders account for the most email. That gives you a place to start: go back to Gmail and clear things out one sender at a time.

---

## Why I'm Building It

Clearing out an inbox is hard when you don't know where to begin. A list of the senders who fill it the most turns a vague chore into a short to-do list.

This is the newest of my personal tools, and it's the earliest in development. You can read where it came from in [The Economics of Personal Software](/2026/12/06/the-economics-of-personal-software/).

---

## How It Works

1. Export your Gmail with [Google Takeout](https://takeout.google.com/).
2. Open the export in Inbox Atlas.
3. See which senders send you the most email.
4. Go back to Gmail and clear things out, one sender at a time.

---

## Why Google Takeout?

It's simpler: no sign-in, no permissions to grant, and no online connection required. Your email stays on your machine. And it makes you back up your Gmail ;)

---

<section class="product-subscribe" id="stay-updated" aria-labelledby="product-subscribe-title">
  <h2 class="product-subscribe__title" id="product-subscribe-title">Stay updated on Inbox Atlas</h2>
  <p class="product-subscribe__copy">Inbox Atlas is a work in progress. Sign up for my newsletter and I'll let you know when it's ready, along with new essays and experiments. No spam.</p>
  <form class="product-subscribe__form" action="https://ravivyas.substack.com/subscribe" method="get" target="_blank">
    <label class="sr-only" for="product-subscribe-email">Email address</label>
    <input class="product-subscribe__input" id="product-subscribe-email" name="email" type="email" placeholder="you@example.com" required>
    <button class="product-subscribe__button" type="submit" data-umami-event="Newsletter subscribe" data-umami-event-placement="product-inbox-atlas">Subscribe</button>
  </form>
</section>

<div class="dn-cta-bar">
  <span class="dn-cta-label">Inbox Atlas &mdash; work in progress</span>
  <a class="dn-cta-button" href="#stay-updated">Get updates &rarr;</a>
</div>
