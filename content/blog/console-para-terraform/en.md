---
title: How I moved a console-built production to Terraform
description: At J. Veiga I put a production built in the console under Terraform: 18 imports, zero destroys, no downtime. The reasoning behind the choice.
date: 2026-12-04
tag: web
---
I put a production environment built in the console under Terraform: 18 imports, zero destroys, no downtime. The number I care about most in that list is the zero destroys.

At J. Veiga, production had been created by clicking in the console. That works, until someone needs to know what exists there, rebuild it in another environment, or find out why something changed.

## The clean path that destroys everything

Rewriting everything in Terraform and applying from scratch looks like the clean path. I think it is the most dangerous one.

The reason is how Terraform works. Whatever the code describes becomes a new resource, and whatever is already running gets destroyed. In production, that is called downtime.

## What I did instead

I did the opposite. The resource that already exists enters the state through an import, and the code starts describing what the resource already is. Nothing has to be recreated, because Terraform now sees as its own what was already standing.

The success criterion was a single number: destroys. Zero. There were 18 imports, and none of them cost a resource that was already running.

## You can check before it happens

What I like most about this approach is that the outcome can be checked before it happens. Terraform shows what is going to change before it changes. The console shows none of that: the click happens, and you find out the effect afterwards.

So for me the zero was not luck. It was the condition for moving forward, and the tool lets you verify it before applying. A criterion you can only confirm after the damage is worth little in a production that cannot stop.

## The gain that stays

The end result does not make a nice screenshot. What stays is that the next infrastructure change becomes a reviewed diff, instead of someone's click.

That answers the three questions from the start. You can know what exists, because it is in the code. You can rebuild it in another environment, because the code describes what runs. And you can understand why something changed, because the change went through review.

## A question for you

Which part of your production exists only because someone clicked in the console one day? If you cannot answer, that is a good place to start looking.

The cases I solved, with numbers, are on the [portfolio home](https://kurobane.com.br/?lng=en).
