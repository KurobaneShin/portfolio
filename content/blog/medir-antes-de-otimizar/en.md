---
title: Measure before optimizing: when I only have a count, not time
description: I swapped N queries for 1 in hiraishin, but the repo has no benchmark. Counting work proves the code does less, not that it got faster.
date: 2026-12-03
tag: web
---

I swapped one query per job for a single query. And I have no timing to show you.

In hiraishin, my open source project in Go, the watcher runs on every tick. For each active job it went to the database to fetch the last attempt. With N jobs that meant N queries per tick, the classic N+1. That is the commit I wanted to look at closely.

## What changed

Now a single query returns the last attempt of every job, and the code uses a map keyed by job. Where there were N trips to the database, there is one.

The scheduler had a similar pattern. Each provider went through a linear search over four lists: allowed, denied, excluded and preferred. The sort even repeated the search on every comparison. Today there are four sets, built once per decision.

One more adjustment. A job waiting for quota is only reevaluated when the ledger's last sequence number changes. If nothing changed, an idle tick does constant work for those jobs.

## The uncomfortable part

The repository has no benchmark for this commit, and I am not going to invent milliseconds.

What I have is a count, and you can check it without a stopwatch. N queries became 1. A test with 3 jobs guarantees the query returns one attempt per job, the most recent one (for job_a, attempt number 2, after a failover). Another assertion in the same test: the ledger's last sequence number goes up by 1 when 1 event comes in.

## What counting proves

Counting work proves the code does less. It does not prove the code got faster. Time is a different measurement, and I do not have it.

A guess of mine, and it is only a guess: with few jobs the difference probably does not show. I also do not know how many active jobs exist in real use, so I claim no practical gain. What the change does guarantee is different: the cost of the query stops growing with N.

## What I do now

- When I have measured time, I show the time.
- When I do not, I count the work the code does before and after.
- I write a test that pins the result, so the optimization does not break behavior.
- I say out loud that I did not measure.

And you, do you measure time or count work before touching a loop?

More techniques and cases on my [site](https://kurobane.com.br/?lng=en).
