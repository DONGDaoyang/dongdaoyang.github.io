---
layout: page
title: Software
permalink: /projects/
nav: true
nav_order: 2
figures:
  - name: results-cover
    label: Axial stress after cutting
    alt: Axial stress in MPa from the 50-group calculation, mapped onto the undeformed geometry.
  - name: warpage
    label: Predicted and measured uplift
    alt: Vertical displacement in millimeters after cutting, comparing two Opt-IS runs with MIS, DIS and experiment.
---

<link rel="stylesheet" href="{{ '/assets/css/personal-home.css' | relative_url | bust_file_cache }}">
<script src="{{ '/assets/js/personal-raccoon.js' | relative_url | bust_file_cache }}" defer></script>

<article class="personal-project">
<div>
<h2><a href="https://github.com/CMSL-HKUST/Opt-IS" aria-label="Opt-IS on GitHub">Opt-IS <span aria-hidden="true">↗</span></a></h2>
<p>Predicts residual stress and distortion in 3D‑printed metal parts.</p>
</div>
<div class="case-figures" id="cantilever">
{% for fig in page.figures %}
<figure>
<img src="{{ '/assets/img/cases/cantilever/' | append: fig.name | append: '.png' | relative_url }}" alt="{{ fig.alt }}">
<figcaption>{{ fig.label }}</figcaption>
</figure>
{% endfor %}
</div>
</article>

<aside class="software-resource" aria-label="Related research resource">
<a href="https://rshub-am.github.io/" aria-label="RSHub — Residual Stress Hub">RSHub ↗</a>
<p>Open datasets and benchmarks for validating residual stress simulations.</p>
</aside>
