---
title: "Own your vertical: A playbook for building a domain-native LLM application"
description: "How to turn domain experts' insights into a better LLM product, using a system that took ours from 95% to 99% in eight weeks."
permalink: llm-native-expert-system
redirect_from:
public_date: 2025-05-13 00:00:00
categories: [Building AI products]
tags:
  - Machine Learning
  - Medicine
image:
type: article
status: complete
---

Here's a talk I gave for the [AI Engineer World Fair](https://www.ai.engineer/) (4th June 2025).

### Recording
{% include embed/youtube.html id="MRM7oA3JsFs" %}

### Summary

Today's models reason well. What they lack is the context of a particular industry, and of a particular customer's workflow. This is the last mile problem.

For example, at Anterior we used AI to help review whether treatments were medically necessary. One question might be: "Is there documentation of unsuccessful conservative therapy for at least six weeks?" It looks simple, but what counts as conservative for this patient? Is a partial improvement "unsuccessful"? If the notes say physiotherapy started eight weeks ago and never mention it again, is that enough?

More powerful models and more sophisticated pipelines don't solve this on their own. My bet is that, in vertical AI, the system you build for incorporating domain insights matters more. It has two halves.

**Measuring performance**
- Choose the one or two metrics your users care about most. For us, that was false approvals.
- Have domain experts map out the ways your AI fails. Ours fell into three groups: medical record extraction, clinical reasoning and rules interpretation.
- Have experts record both when they review outputs. You can then see which failures drive the metric you care about, and fix those first.

**Improving performance**
- Turn each failure mode into a test set of real production cases, which engineers can iterate against.
- Let domain experts suggest improvements directly, such as a missing piece of medical knowledge. If your evals show it helps, it can go live the same day.

A product manager with domain expertise sits in the middle, deciding what to fix next and what goes live.

Our baseline for approving care requests was about 95% (F1 score). Using this system with a specific customer, we got above 99% within eight weeks.

{% include embed/tweet.html user="ChrisLovejoy_" id="1950537356345303070" %}

### Slides

**_Downloadable as a PDF [here](/assets/pdfs/Domain-native LLM application.pdf)_**.
