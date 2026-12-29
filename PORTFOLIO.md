# Maintain the portfolio

Copy the contents of this folder into the publishing source of the Tutorials repository. If Pages publishes from the repository root, copy these files into the root and merge the assets folder with the one already there. Keep the existing README, assets and Jekyll configuration. Use the existing GitHub Pages settings and publish from the configured branch. The new index.html is the portfolio homepage.

Check **Settings → Pages** for the source branch and folder. If Pages uses a custom workflow, make sure its artifact includes the new index.html, assets/portfolio, and any rendered Markdown articles. The live address is https://jaysiddhapura-eng.github.io/Tutorials/.

## Add a repository link

Open assets/portfolio/catalog.js and add an entry in the appropriate collection. Use the title of your choice and the repository URL ending in #readme. For an archive entry, use the tutorials list and an existing topic, or add a new topic to tutorialTopics.

## Add images to a tutorial accordion

Copy the image from the tutorial repository into assets/portfolio, or use a direct public HTTPS image URL. The URL must address the image itself. Add an images list to that tutorial in assets/portfolio/catalog.js. Each image appears below the introduction when the accordion is expanded.

```js
images: [
  {
    src: "assets/portfolio/tutorial-screenshot.png",
    alt: "The tutorial app displaying a list of recipes.",
    caption: "The finished recipe list.",
  },
],
```

Omit images for tutorials without images, and omit caption if you only need the image.

## Add an article or AI note to the homepage

The sample article and AI note are in assets/portfolio/catalog.js. Copy an entry into the relevant collection and replace the title, description, tag, and body. Each item in body can contain a heading, text, and an image. Set readLabel to "Read article" or "Read note" when you publish your own content. Readers expand the entry on the homepage.

Set the optional date to a quoted publication date in YYYY-MM-DD format, for example `date: "2026-12-29"`. It appears on the card before readers expand the article.

Copy screenshots, diagrams, or GIFs into assets/portfolio. Add an image to a body item using a path relative to index.html, so it works under /Tutorials/ and in the local preview. The caption is optional.

```js
{
  image: {
    src: "assets/portfolio/validation-demo.gif",
    alt: "An invalid registration request returns a 400 response.",
    caption: "Testing request validation in Spring.",
  },
},
```

## Optional separate article pages

On a Jekyll-based Pages source, add a Markdown file such as articles/first-note.md with this front matter.

```yaml
---
layout: portfolio-article
title: My first note
date: "2026-12-29"
section: articles
permalink: /articles/first-note.html
---
```

Write the body below the front matter. Add an entry like the following to the articles collection in assets/portfolio/catalog.js.

```js
{
  title: "My first note",
  description: "A short summary for the portfolio.",
  tag: "Tutorial",
  date: "2026-12-29",
  url: "articles/first-note.html",
  linkLabel: "Read the article",
},
```

Use section: ai for AI notes and register them in the AI Learning collection. Jekyll renders the Markdown on Pages. The homepage itself also opens locally by double-clicking index.html.

On a separate Markdown page under articles/, an image or GIF uses standard Markdown, for example `![An invalid request returns a 400 response.](../assets/portfolio/validation-demo.gif)`.

## Add a future collection

Add an object to collections in assets/portfolio/catalog.js with an id, title, description and entries. It will appear on the homepage when you add it. Add a link to the header navigation in index.html if you want it in the main menu.
