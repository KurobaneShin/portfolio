---
title: A 50-minute job that failed on 6 of 17 days
description: I split a long nightly job into durable jobs that resume only what failed. My opinion on why failing less is a fragile goal and what you can actually control.
date: 2026-12-02
tag: web
---

A 50-minute nightly job failed on 6 of 17 days. That was the score when I picked up the case at J. Veiga, on a BigQuery data warehouse that integrates three of the company's systems.

The job was a single, long one. I split it into durable jobs, using DBOS, that resume only what failed.

## The number that matters

Six failures in seventeen days is a lot for a job that runs every night. The natural reaction is to try to make it fail less: fix what broke, reinforce what looks fragile, hope next week is better.
## Failing less is a fragile goal

My opinion: on a long job, chasing "fail less" is a fragile goal. One day it will go down. It can be for any reason, and the list of possible reasons never ends.

What you control is the price of the failure.

Think of a single, long job. If it fails early on, you lost little. If it fails near the end, you lost almost everything, because the common path is to start over from the beginning. The closer to the end it fails, the more work gets redone.

That holds for any monolithic job; it is not an account of each of the six failures.

## What I did

I split the job into durable jobs. Each one is recorded, and if one of them fails, only that one runs again. The ones that already finished don't repeat their work.

The effect is that recovery becomes automatic and resumes only what failed.

## How the case appears in the portfolio

The short line in the portfolio is: from 6 failures in 17 days to automatic recovery.

Notice that it doesn't promise zero failures. It can still go down. What changed is what happens afterwards.

## A question for you

When one of your long jobs fails, does it restart from zero or from where it stopped?

If the answer is "from zero", it is worth checking how much work you lose at the worst possible moment for it to fail. The full case is in my portfolio at [kurobane.com.br](https://kurobane.com.br/?lng=en).
