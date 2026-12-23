# AGENTS.md, helmut.hoffer-von-ankershoffen.me

Operator guide for whoever edits this repository. Tone: terse, factual, no decoration.

## What this is

The personal page at `https://helmut.hoffer-von-ankershoffen.me`. One static page per language, complete without a script, no build step, GitHub Pages. A push to `main` is live within a minute, so show a preview first. `CNAME` stays as it is.

```
index.html  de/index.html  fr/index.html  zh/index.html   the page, four times
404.html                                                  leads home, all languages
assets/css/page.css                                       the stylesheet of imprint, privacy and 404; the four pages carry it inside themselves, for speed
assets/js/play.js                                         the player, about 3 KB, nothing else
assets/audio/  assets/video/                              90 seconds of a public album track, its film as a reflection
assets/fonts/                                             Bricolage Grotesque, cut down; licence in OFL.txt
assets/img/                                               portrait (cut out and whole), social card, teasers, paper
sitemap.xml  robots.txt  site.webmanifest  _config.yml    _config.yml keeps this file off the site
```

## Rules

- **Every edit lands in all four pages**, in natural language, including title, description, og tags and JSON-LD. The Q&A stands twice in each page: in the text and in the JSON-LD.
- **Facts**: only what the page or a source it links already says. No postal address, phone number or mail.
- **Role**: "manager at Snowflake", nothing about team or product. In JSON-LD: jobTitle `Manager`, worksFor `Snowflake`.
- **Name**: the h1 is "Helmut Hoffer von Ankershoffen" in one piece. The birth name stands small behind it: born / geb. / né / 本姓 Oertel. His full name is Helmut (Oertel) Hoffer von Ankershoffen.
- **One person**: `https://helmut.hoffer-von-ankershoffen.me/#person` is the same entity, word for word, in all four pages. A profile added to or taken from the grid changes `sameAs` too.
- **hreflang**: every page carries the full set (en, de, fr, zh-Hans, x-default). `lastmod` and `dateModified` change with the content.
- **Questions** are closed (`details`), nothing of an answer shows before a press.
- **Ironman**: he is a finisher ("Ironman finisher", "Ironman-Finisher"), never "races" or "tritt an"; the sentence names no race; the Vita names Erkner 2025 and Frankfurt 2026.
- **Languages** stand in the order EN, 中文, FR, DE, as on hard-felt.com and latent-heinzels.com.

## Design: on paper

The first screen is his face, cut out on paper, his whole head at every size, his name, one sentence, a small player at the lower right, the languages. Nothing else goes there. Below it four sections: Night shift (the art), Profiles, Vita, FAQs. When music plays, the film of the track runs in the lenses of his glasses, and only there. One typeface, Archivo, without joined letters. The Vita is short, in the manner of a CV, without "I"; the FAQs ask "you" and answer "I". No signature.

- **Music** plays on a press only and loads on that press. With reduced motion the lenses stay dark.
- **Icons**: 24 x 24, one colour, Simple Icons (CC0) where the brand has one, the others drawn to match.

Look at 1440, 1100 and 390 px, and at browser zoom 50 %, before a push.

## Delivery

GitHub Pages behind Cloudflare (zone hoffer-von-ankershoffen.me; the bare domain and www redirect here). Pages stay at Cloudflare's edge for a day: **after every push, once GitHub serves the new page, purge the cache of the host**. Pictures, fonts, music and film stay in the visitor's browser for 30 days: a changed file gets a new name or a new `?v=`.

## Commits

Authored as Helmut, with the identity of the earlier commits (`git log`), given per call with `-c`, not written to the config.
