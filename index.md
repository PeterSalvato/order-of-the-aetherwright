---
layout: default
title: "Order of the Ætherwright"
description: "A practice for people who make things: eight glyphs name the domains of creative work, and the Codex records how each work was made."
---

{% assign romans = "I,II,III,IV,V,VI,VII,VIII,IX,X,XI,XII" | split: "," %}
{% assign ordered_doctrine = site.doctrine | sort: "order" %}
<div class="cover">
  <h1 class="visually-hidden">The Order of the Ætherwright</h1>
  <img class="cover-sigil" src="{{ '/assets/sigils/sigil.full.cropped.png' | relative_url }}" alt="The Order of the Ætherwright, MMXXV">
  <div class="cover-text">
    <p class="lede">The Order of the Ætherwright is a practice for people who make things.</p>
    <p>Its purpose is to keep a record of how each work was made.</p>
    <ol class="articles">
      <li>The Order names eight domains of creative work. Each has one glyph.</li>
      <li>The glyphs of a work are written in a line, in the order the domains were used. This line is the Codex.</li>
      <li>The whole system is drawn as one mark. This mark is the sigil.</li>
      <li>The Order admits no one. A person joins by using it.</li>
    </ol>
    <p>The doctrine is set out in five parts. It may be copied and passed on.</p>
  </div>
  <a class="turn" href="#contents">Contents &darr;</a>
</div>

<section class="contents" id="contents">
  <h2 class="bar">Contents</h2>
  <ol class="home-parts">
    {% for doc in ordered_doctrine %}
    <li><a href="{{ doc.url | relative_url }}"><span>{{ romans[forloop.index0] }}.</span>{{ doc.nav_title | default: doc.title }}</a></li>
    {% endfor %}
  </ol>
  <a class="next" href="{{ '/doctrine/manifesto/' | relative_url }}"><span>Begin &middot; Part I</span><b>Manifesto &rarr;</b></a>
</section>
