---
layout: default
title: Research
permalink: /
nav: false
---

<link rel="stylesheet" href="{{ '/assets/css/personal-home.css' | relative_url | bust_file_cache }}">
<script src="{{ '/assets/js/personal-raccoon.js' | relative_url | bust_file_cache }}" defer></script>

<div class="personal-home" markdown="1">

<section class="research-opening" aria-labelledby="research-title">
<div class="research-lead">
<h1 id="research-title">Daoyang <span>Dong</span></h1>
<p class="research-role">PhD student at <a href="https://hkust.edu.hk/">HKUST<img src="{{ '/assets/img/personal/red-bird.svg' | relative_url }}" width="20" height="34" alt=""></a></p>
<p class="research-summary">I use <strong>computational mechanics</strong> to study and design materials and structures. My interests span mechanical metamaterials, thin-walled structures and additive manufacturing.</p>
<div class="personal-education">
<img src="{{ '/assets/img/personal/graduation-cap.svg' | relative_url }}" width="36" height="32" alt="">
<p><strong>Southeast University <span>(SEU)<img src="{{ '/assets/img/personal/seu-pond.svg' | relative_url }}" width="36" height="28" alt=""></span></strong>B.S. and M.S. in Civil Engineering</p>
</div>
<nav class="personal-links" aria-label="Contact and research profiles">
<a href="mailto:ddongac@connect.ust.hk"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 4h20v16H2z M2 5l10 8 10-8"/></svg>Email</a>
<a href="https://github.com/DONGDaoyang"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.25.8-.56v-2.2c-3.34.72-4.04-1.42-4.04-1.42-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.77.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.78.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.26c0 .31.22.67.82.56A12 12 0 0 0 12 0"/></svg>GitHub</a>
<a href="https://orcid.org/0009-0002-8854-9964"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path fill="none" stroke="var(--personal-paper)" stroke-width="1.8" d="M7 6v1.8M7 9v9M11 17V8h3a4.5 4.5 0 0 1 0 9z"/></svg>ORCID</a>
</nav>
</div>
<div class="printer" role="group" aria-label="Metal additive manufacturing demonstration" aria-describedby="print-status" hidden>
<div class="print-view">
<canvas width="480" height="336" role="img" aria-label="A flying raccoon uses its laser visor to build a metal lattice"></canvas>
<svg class="visor-beam" viewBox="0 0 160 112" aria-hidden="true" fill="none" stroke-linecap="round">
<defs><path id="beam-axis"/></defs>
<use href="#beam-axis" stroke="#ff2442" stroke-opacity=".2" stroke-width="8"/>
<use href="#beam-axis" stroke="#ff2431" stroke-width="3.6"/>
<use href="#beam-axis" stroke="#fff3cb" stroke-width=".65"/>
</svg>
</div>
<div class="print-settings">
<div class="setting-readout">
<label for="laser-power">Laser power</label>
<output for="laser-power" aria-live="off"></output>
<span id="power-guide"></span>
</div>
<div class="setting-track power-track">
<input type="range" id="laser-power" min="20" max="100" value="60" aria-describedby="power-guide">
</div>
<div class="setting-readout">
<label for="flight-speed">Flight speed</label>
<output for="flight-speed" aria-live="off"></output>
<span id="scan-duration"></span>
</div>
<div class="setting-track">
<input type="range" id="flight-speed" min="0.5" max="1.5" step="0.1" value="1" aria-describedby="scan-duration">
</div>
</div>
<div class="printer-controls">
<button type="button" class="print-action"><span>Start print</span></button>
<div class="stages" aria-label="Inspect each stage" role="group">
<button type="button">Melt</button>
<button type="button">Cool</button>
<button type="button">Release</button>
</div>
</div>
<div class="print-timeline" aria-hidden="true"></div>
</div>
<p id="print-status" class="printer-label" role="status"></p>
<script src="{{ '/assets/js/personal-printer.js' | relative_url | bust_file_cache }}" defer></script>
</section>

<section id="news" class="research-news" aria-labelledby="news-title">
<div class="section-label"><h2 id="news-title">News</h2></div>
<ol>
{% for item in site.data.personal_news %}
<li>
{% if item.month %}
<time datetime="{{ item.month }}">{{ item.month | append: '-01' | date: "%b %Y" }}</time>
{% else %}
<span>Now</span>
{% endif %}
{{ item.text | markdownify }}
</li>
{% endfor %}
</ol>
</section>

<section class="research-focus" aria-labelledby="research-focus-title">
<h2 id="research-focus-title">Research focus</h2>
<div class="research-questions">
<article><img src="{{ '/assets/img/personal/layers.svg' | relative_url }}" width="44" height="44" alt=""><h3>Computational mechanics</h3><p>How do geometry and imperfections affect the strength and stability of thin-walled structures?</p></article>
<article><img src="{{ '/assets/img/personal/chain.svg' | relative_url }}" width="44" height="44" alt=""><h3>Differentiable simulation</h3><p>How can simulation gradients help us infer material properties from experiments and optimize structural designs?</p></article>
<article><img src="{{ '/assets/img/personal/microscope.svg' | relative_url }}" width="44" height="44" alt=""><h3>Multiscale modeling</h3><p>How do cell shapes and connections influence the way a metamaterial stretches, bends or twists?</p></article>
</div>
</section>

<section class="research-publication" aria-labelledby="selected-publications">
<div class="section-label"><h2 id="selected-publications">Selected papers</h2><a href="{{ '/publications/' | relative_url }}">Publications →</a></div>
<div>
{% assign selected = site.data.personal_publications | where: 'selected', true %}
{% for paper in selected %}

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
<p class="personal-venue"><em>{{ paper.journal }}</em>, {{ paper.year }}.</p>
{% endif %}
</article>
{% endfor %}
</div>
</section>

<section id="awards" class="research-awards" aria-labelledby="awards-title">
<div class="section-label"><h2 id="awards-title">Awards <img src="{{ '/assets/img/personal/trophy.svg' | relative_url }}" width="40" height="40" alt=""></h2></div>
<div>
{% for award in site.data.personal_awards %}
{% for result in award.results %}

<article class="award-result">
<h3>
{% if award.team.first == 'Daoyang Dong' %}
<canvas class="first-author-raccoon" width="25" height="21" role="img" aria-label="First listed on the team" title="First listed on the team"></canvas>
{%- elsif award.team contains 'Daoyang Dong' %}
<canvas class="coauthor-raccoon" width="25" height="21" role="img" aria-label="Team member" title="Team member"></canvas>
{%- endif -%}
{{ result.place | escape }} · {{ result.category | escape }}
</h3>
<p class="personal-authors">{% for member in award.team %}{% if member == 'Daoyang Dong' %}<strong>{{ member }}</strong>{% else %}<span>{{ member | escape }}</span>{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
<p class="personal-venue"><em>{{ award.event | escape }}</em> <a href="{{ award.url }}">Results ↗</a></p>
<p class="award-description">{{ result.description | escape }}</p>
</article>
{% endfor %}
{% endfor %}
</div>
</section>

</div>
