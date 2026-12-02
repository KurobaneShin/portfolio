---
title: What I look at first in a slow system
description: Before touching a single line, I find out where the time goes. Two cases: a bottleneck in the CMS and a cache that only existed in the header.
date: 2026-12-04
tag: web
---
When someone tells me a system is slow, the first thing I do is leave the code alone. Before that, I find out where the time really goes.

This is my opinion, and it comes from two cases.

## The bottleneck was in the CMS

On a healthcare platform, the e2e test suite became 20 times faster: 256 tests in about 115 seconds.

What decided the result was finding that the bottleneck was in the CMS, Strapi, and not in Next.js. Whoever optimized the front end would have done a fine job, and the suite would still be waiting on the same CMS.

That is why I do not start from a guess about which layer is to blame. I find out which layer the time goes to, and only then decide where to change things. Measuring first changed where I went to work.

Without that step, the effort goes to the part that looks slow, not to the part that actually weighs.

## The cache that only existed in the header

I learned the second case while preparing an app for Cloudflare.

A Worker response with a cache header does not enter the edge cache on its own. The Worker's own cache has to be turned on. The header says what the response allows, but the cache configuration decides what the edge keeps.

Whoever trusts the header thinks there is a cache. Whoever looks at what the edge actually serves sees there is none. That is the conclusion I take from the case: I look at what the edge actually serves instead of assuming.

## What I do now

Once I know where the time goes, I follow the same method I use to start a consulting engagement:

- I pick the metric that hurts;
- I write down the starting point;
- only then do I write the target.

The order matters. Without a number first, nobody knows whether things improved. A target written before the starting point cannot be checked afterwards.

## To close

If your system is slow and you want me to take a look, the contact is on [my site](https://kurobane.com.br/?lng=en).

And a question that applies to any team: which part of your system have you not measured yet?
