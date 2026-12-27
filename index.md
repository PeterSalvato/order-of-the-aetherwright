---
layout: default
title: "Order of the Ætherwright"
description: "A practice for people who make things: eight glyphs name the domains of creative work, and the Codex records how each work was made."
---
{% assign parts = site.doctrine | sort: "order" %}
<main>
<header class="cover">
  <h1 class="visually-hidden">The Order of the Ætherwright</h1>
  <img src="{{ '/assets/art/lockup.png' | relative_url }}" width="1320" height="1674" alt="The sigil of the Order of the Ætherwright, MMXXV">
  <p>A practice for people who make things.</p>
</header>
<nav id="contents" aria-label="Contents">
<ol class="toc">
{% for doc in parts %}<li><a href="{{ doc.url | relative_url }}"><span class="line" aria-hidden="true">{{ doc.mark | escape }}</span><span class="t">{{ doc.nav_title }}</span><span class="d">{{ doc.summary }}</span></a></li>
{% endfor %}</ol>
</nav>
</main>
