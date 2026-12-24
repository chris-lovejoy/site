---
layout: page
icon: fas fa-microphone-alt
order: 3
title: Speaking
description: "Talks and podcasts by Chris Lovejoy on building AI products with domain expertise, evals, and machine learning in healthcare."
permalink: speaking
redirect_from:
image: 
---

<!-- To add a talk or podcast, edit _data/talks.yml or _data/podcasts.yml -->

{% assign featured = site.data.talks | where: "featured", true %}
{% assign others = site.data.talks | where_exp: "talk", "talk.featured != true" %}
{% assign talks = featured | concat: others %}

<ul class="talks">
{% for talk in talks %}
<li>
<a href="https://www.youtube.com/watch?v={{ talk.video }}" data-video="{{ talk.video }}" aria-label="Play {{ talk.title | escape }}"><img src="{{ talk.image }}" alt="" width="640" height="360"></a>
<div>
<h2>{{ talk.title }}</h2>
<p>{{ talk.event }}, {{ talk.date }}{% if talk.with %}. With {{ talk.with }}{% endif %}</p>
{% if talk.article %}<a href="{{ talk.article }}">Article and slides</a>{% endif %}
</div>
</li>
{% endfor %}
</ul>

## Podcasts

<ul class="podcasts">
{% for podcast in site.data.podcasts %}
<li>
<div>{{ podcast.title }}<span>{{ podcast.show }}</span></div>
{% if podcast.url %}<a href="{{ podcast.url }}" aria-label="Listen to {{ podcast.show | escape }}">Listen</a>{% endif %}
</li>
{% endfor %}
</ul>

There's more on [my YouTube channel](https://www.youtube.com/@ChrisLovejoy/), including the [Machine Learning for Healthcare series](/ml-health).
