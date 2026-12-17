---
layout: page
title: Publications
description: Manuscripts and journal articles from my research at HKUST.
permalink: /publications/
nav: true
nav_order: 1
---

<link rel="stylesheet" href="{{ '/assets/css/personal-home.css' | relative_url | bust_file_cache }}">
<script src="{{ '/assets/js/personal-raccoon.js' | relative_url | bust_file_cache }}" defer></script>

<div class="personal-publications">
{% assign groups = site.data.personal_publications | group_by: 'year' %}
{% for group in groups %}
<section class="personal-publication-year" aria-labelledby="year-{{ group.name }}">
<h2 id="year-{{ group.name }}">{{ group.name }}</h2>
<div>
{% for paper in group.items %}
<article class="personal-paper">
<h3>
{% if paper.authors.first == 'Daoyang Dong' %}
<canvas class="first-author-raccoon" width="25" height="21" role="img" aria-label="First author" title="First author"></canvas>
{%- elsif paper.authors contains 'Daoyang Dong' %}
<canvas class="coauthor-raccoon" width="25" height="21" role="img" aria-label="Co-author" title="Co-author"></canvas>
{%- endif -%}
{% if paper.url %}<a href="{{ paper.url }}">{{ paper.title | escape }}</a>{% else %}{{ paper.title | escape }}{% endif %}
</h3>
<p class="personal-authors">{% for author in paper.authors %}{% if author == 'Daoyang Dong' %}<strong>{{ author }}</strong>{% else %}<span>{{ author }}</span>{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
{% if paper.kind == 'submitted' %}
<p class="personal-venue"><em>Submitted manuscript</em> ({{ paper.year }}).</p>
{% else %}
<p class="personal-venue"><em>{{ paper.journal }}</em>{% if paper.volume != empty and paper.volume %}, {{ paper.volume }}{% endif %}{% if paper.pages != empty and paper.pages %}, {{ paper.pages }}{% endif %} ({{ paper.year }}).</p>
<p class="personal-paper-links"><a href="{{ paper.url }}">DOI ↗</a></p>
{% endif %}
</article>
{% endfor %}
</div>
</section>
{% endfor %}
</div>
