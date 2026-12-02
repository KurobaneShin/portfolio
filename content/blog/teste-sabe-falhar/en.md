---
title: My test passed on the first run, and that was the warning sign
description: An architecture test passed without failing, and its own debug line showed it should have failed. The cycle I use now to prove a test can fail.
date: 2026-12-02
tag: web
---

I wrote an architecture test that passed on the first run. Instead of celebrating, I looked at what it printed, and its own debug line said it should have failed.

## The test and the suspicious green

The test renders the infrastructure manifests and checks, field by field, whether each group of machines accepts the block it receives. I ran it and it came back green.

Before trusting it, I read the debug line it writes when it skips a case. It said the block existed, that nobody tolerated it, and that nothing had been rejected anyway. That does not add up. If the block is there and nobody tolerates it, the test has to fail. The clue was in the test's own output, and I only saw it because I went to read it instead of moving on with the green.

## The cause

A text comparison did not handle upper and lower case. The test skipped exactly the case it existed to catch. A test like that passes forever, and in CI an empty green looks the same as a real one.

## Making the test fail on purpose

I should have done this before trusting it. A green only means something when the test is able to turn red, and until then I had never seen that happen. I injected the defect the test hunts, with a marker so I could recognize it later, and ran it expecting a failure with the message of the right cause.

It passed. The emptiness was in the test, and the manifests had nothing to do with it. I fixed the comparison, injected the defect again and watched the test fail the right way. Only then did I undo everything and run the whole suite.

## What I do now

- I look at the skipped case before accepting the green.
- I inject the defect with a marker.
- I require the test to fail, and with the right cause.
- I remove the defect and check that nothing is left behind.
- I run the whole suite.

## What I learned

I prefer this cycle to any line coverage number. Coverage says the line ran. It does not say the test would complain if the line were wrong.

A test that has never failed has not proven anything yet. Now, when I write a new test, my first question is whether I have seen it fail.

And you: which of your tests has never failed, and have you ever tried to make it fail? More cases and techniques like this one are on the [home page](https://kurobane.com.br/?lng=en).
