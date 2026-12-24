---
layout: page
icon: fas fa-hammer
order: 2.5 # between Writing and Speaking
title: Projects
---

<!-- To add a project, edit _data/projects.yml -->

Things I've built, with the write-up and code where I've shared them.

{% for section in site.data.projects %}

## {{ section.group }}

<ul class="projects">
{% for project in section.projects %}
<li>
<h3>{{ project.title }} <span>{{ project.year }}</span></h3>
<p>{{ project.summary }}</p>
<div>{% for link in project.links %}<a href="{{ link[1] }}" aria-label="{{ link[0] }}: {{ project.title | escape }}">{{ link[0] }}</a>{% endfor %}</div>
</li>
{% endfor %}
</ul>
{% endfor %}
