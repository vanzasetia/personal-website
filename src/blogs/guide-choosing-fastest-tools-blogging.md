---
# Copyright (c) Vanza Setia
# SPDX-License-Identifier: CC-BY-ND-4.0
title: The ultimate guide to choosing the fastest tools for blogging
description: I have done my research, and I share with you the fastest tools for developing a static blog so that you have a great developer experience and a blazingly fast blog.
date: 2026-12-22
tags:
  - guide
  - html
  - css
copyright:
  year: 2026
---

Despite the abundance of information about blogging, none of it gives you specific tools on how to develop a fast blog for your developer experience and your users. This guide gives you a solid set of tools to develop a fast static blog.

## Choosing a static site generator

If you do a quick search with your favorite search engine, you will find developers suggest using [Astro](https://astro.build/), [Hugo](https://gohugo.io/), [Jekyll](https://jekyllrb.com/), and [Eleventy](https://www.11ty.dev/). Some also recommend using a blogging platform such as [Hashnode](https://hashnode.com/), [Mataroa Blog](https://mataroa.blog/), [Bear Blog](https://bearblog.dev/), or [Neocities](https://neocities.org/).

Using a blogging platform may not be a good idea because you have no freedom to change the look and feel of your blog exactly the way you want. You are also going to be tempted to upgrade if the blogging platform has a pricing system.

Although a blogging platform may allow you to get readers quicker than starting on your own domain, it offers no freedom except what it allows you to do. By the way, the platform's branding will always win against yours.

The best way to blog is to build your own website.

The fastest static site generator is Hugo. However, for this guide, I am encouraging you to use Eleventy.

I am not saying that Eleventy is better than Hugo. I do not have much experience with Hugo. So I am not qualified to compare both, besides surely knowing that Hugo is a lot faster than Eleventy. But Eleventy is fast enough, and I have used it to develop this website for more than two years on a Lenovo ThinkPad T470 with Intel© Core™ i5-6300U CPU @ 2.40GHz × 2, which is a very old laptop.

Eleventy is easy to start compared to Hugo. Although Hugo can generate HTML files in the blink of an eye, to generate just one `index.html`, you need to

- create two HTML files (`layouts/baseof.html` and `layouts/home.html`); and
- one Markdown file (`content/_index.md`); and
- a config file (`hugo.json`); and
- set up a local Git repository to get started.

I do not like those. Additionally, you need to follow a specific folder structure and learn different kinds of pages. Really annoying.

In the case of Eleventy, you can have whatever folder structures you like. [Eleventy](https://www.11ty.dev/) will work according to your preference.

Most importantly, it is reasonably fast.

By the way, if you want to have a clean `start` script (without `npx`) in `package.json`, write `eleventy --serve`. If you write `@11ty/eleventy --serve`, it will not work.

## On choosing a formatter

I was using [Prettier](https://prettier.io/) as my formatter. But I recently switched to [Oxfmt](https://oxc.rs/docs/guide/usage/formatter). It claims that it is even faster than [Biome](https://biomejs.dev/), another alternative to Prettier but with more features. Oxfmt's documentation is easy to follow. It really is very fast. I recommend [`oxfmt`](https://npmx.dev/package/oxfmt).

But the developers of Oxfmt do not even consider developing a formatter for Nunjucks. That is okay, though, because it is still new, and I am fine with that.

## On choosing linters

As you write your code more, keeping the quality of your codebase high becomes very hard. But we do not need to manually read every line of code. Just use Chat… I mean, just install linters.

For the generated HTML in your `public/` or `_site` or whatever, I recommend two `npm` packages:

- [`check-html-links`](https://npmx.dev/package/check-html-links) to check all your links inside all the generated HTML files, ensuring that none of them link to a broken or non-existing page.
- [`html-validate`](https://npmx.dev/package/html-validate) to validate your HTML for web accessibility and follow the HTML standard easily.

For the stylesheet in the production stage, I recommend using [Stylelint](https://stylelint.io/). The documentation is easy to follow. I used it recently, and it was easy to read and understand its documentation.

For JavaScript, I recommend using [Oxlint](https://oxc.rs/docs/guide/usage/linter). It is the fastest JavaScript and TypeScript linter as far as I know. I do not use it, however, because I do not need it yet. But if I ever need it, I will use Oxlint to lint my JavaScript or TypeScript files.

## On choosing minifiers

For the generated HTML in your `public/` or `_site` or whatever, I recommend using [`@minify-html/node`](https://npmx.dev/package/@minify-html/node). It is really fast, and it works well. The documentation is pretty straightforward. I really do recommend it.

To minify your stylesheet, I recommend [Lightning CSS](https://lightningcss.dev/). It really is super fast. I like it, and I use it.

For JavaScript, I used [Terser](https://terser.org/) a long time ago. Because I am developing this website only, which does not have JavaScript sent to the client at the moment, I can not recommend anything. You can try Terser. It is fast.

But this guide is about the fastest, right? I found that [`oxc-minify`](https://npmx.dev/package/oxc-minify) is very fast. You may want to try that.

## On developing a fast blog with the fastest tools

In summary, here is what I recommend:

- [`@11ty/eleventy`](https://npmx.dev/package/@11ty/eleventy) for your static site generator;
- [`oxfmt`](https://npmx.dev/package/oxfmt) to format your code;
- [`check-html-links`](https://npmx.dev/package/check-html-links) and [`html-validate`](https://npmx.dev/package/html-validate) to validate your HTML files in the `build` folder;
- [`stylelint`](https://npmx.dev/package/stylelint) to validate your CSS in the development stage;
- [`@minify-html/node`](https://npmx.dev/package/@minify-html/node) to minify your generated HTML files; and
- [`lightningcss`](https://npmx.dev/package/lightningcss) to minify your stylesheet.

However, if you want to learn [Hugo](https://gohugo.io/) because Hugo is faster than Eleventy, you can do that.

I heard about [csskit](https://csskit.rs/). But it is still in an alpha version. It is worth checking it from time to time.

Notice that [tools made with Rust](/blog/do-not-like-rscode/) are gaining popularity because of their performance. We can not blame the [Rust](https://rust-lang.org/) developers for developing a blazingly fast programming language.

Lastly, keep in mind that those tools help you develop [a fast website](/blog/tips-web-performance/) if you want. You can develop unnecessarily slow and heavy websites for your users too. But you will not do that, right?
