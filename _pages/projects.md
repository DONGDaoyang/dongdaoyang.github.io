---
layout: page
title: Software
permalink: /projects/
nav: true
nav_order: 2
figures:
  - name: geometry-overview
    label: Cantilever geometry
    alt: A 70 mm long IN625 cantilever on a 100 mm baseplate, with dimensions in millimeters.
  - name: thermal-history
    label: Local heating and cooling
    alt: Temperature and axial strain histories at a single cell during two laser passes and cooling.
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
<div markdown="1">

## Opt-IS

**Optimization-based inherent strain modeling for metal additive manufacturing.**

I use JAX-FEM and automatic differentiation to calibrate inherent strains from local thermal and mechanical simulations. Opt-IS then uses these strains to predict residual stress and distortion across the printed part.

[Source code on GitHub ↗](https://github.com/CMSL-HKUST/Opt-IS)
{: .personal-project-links}

### Cantilever benchmark

How far does the free end lift after cutting? At 0.5 mm from the left edge, Opt-IS predicts **1.25 mm** with 25 activation groups and **1.18 mm** with 50. These groups represent computational steps in the build.

[25-group CSV ↓]({{ '/assets/data/cases/cantilever/warpage-25-layer.csv' | relative_url }}) · [50-group CSV ↓]({{ '/assets/data/cases/cantilever/warpage-50-layer.csv' | relative_url }})

</div>
<section id="cantilever" aria-labelledby="case-title">
<h3 id="case-title" class="personal-kicker">AM-Bench 2018-1 · IN625 <span>·</span> Laser powder bed fusion</h3>
<div class="case-figures">
{% for fig in page.figures %}
<figure>
<a href="{{ '/assets/pdf/cases/cantilever/' | append: fig.name | append: '.pdf' | relative_url }}" aria-label="Open PDF for {{ fig.label | downcase }}">
<img src="{{ '/assets/img/cases/cantilever/' | append: fig.name | append: '.png' | relative_url }}" alt="{{ fig.alt }}">
</a>
<figcaption><span>0{{ forloop.index }}</span> {{ fig.label }} <a href="{{ '/assets/pdf/cases/cantilever/' | append: fig.name | append: '.pdf' | relative_url }}" aria-label="{{ fig.label }} PDF">PDF ↗</a></figcaption>
</figure>
{% endfor %}
</div>
</section>
</article>
