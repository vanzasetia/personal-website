---
# Copyright (c) Vanza Setia
# SPDX-License-Identifier: CC-BY-ND-4.0
title: I do not like RSCode for 15 minutes
description: RSCode claims that it has copied 100% of Visual Studio Code. But I do not think so.
date: 2026-12-14
tags: "artificial intelligence"
copyright:
  year: 2026
---

## Cloning popular applications with Rust

There have been [numerous apps cloned with Rust](https://getartcraft.com/), and Visual Studio Code is one of them. The Rust version is called [RSCode](https://rscode.app/).

Speaking of Rust, it ranks 12th in Stack Overflow's 2026 Developer Survey, with 18% of respondents using it.

> Rust increased its standing by moving up to the 12th most used language.
>
> —[The results of the 2026 Developer Survey are here!](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)

Rust gains popularity, and I think that is because it produces fast and performant software. It is faster than Electron apps. It is blazingly fast. I agree.

There are even academic studies praising Rust; one of them is [Rust: The Programming Language for Safety and Performance (PDF 629KB)](https://arxiv.org/pdf/2206.05503).

> Performance-wise, Rust was also among the top, which makes it remarkable from the point of view of one language performing well in both safety and performance…
>
> —[Rust: The Programming Language for Safety and Performance (PDF 629KB)](https://arxiv.org/pdf/2206.05503)

Of course, the official website of Rust also mentions one of the best advantages of using it:

> Rust is blazingly fast
>
> —[Rust Programming Language](https://rust-lang.org/)

I am going to show you that although [AI agents](/category/artificial-intelligence/) can clone Visual Studio Code with Rust faster than a group of human programmers, RSCode is far from the expected results.

## Discovering bugs easily

I use [Linux Mint 22.3](https://linuxmint.com/). I use [VSCodium](https://vscodium.com/), and I like it much better than Visual Studio Code (VS Code). It does not have the proprietary code that VS Code has. However, VSCodium is not significantly faster than VS Code. So a faster version is what I want.

RSCode, before I tried it, I thought it was going to be the replacement for VSCodium. But I had a bad experience when I tried VectorCraft, a Rust-cloned app made by AI agents. That experience kept my expectations of RSCode in check.

I use RSCode  version 1.150.0.1.

```txt
Version: 1.150.0.1
Commit: b30fdfeec229f4e1709596fd346477e5a707685d
Date: 2026-12-12T19:17:35.661Z
OS: Darwin x64 7.0.0-38-generic
```

Here are some bugs that I found after just 15 minutes of using it:

- I can not zoom in. I can not use the keyboard shortcut. I also can not change it in the JSON settings file.
- When I use the **Command Palette**, I can not use [[Ctrl]] + [[Backspace ⌫]] to delete a word.
- The suggestion or code completion appears at a random place.
- When I try to switch to another tab using the keyboard shortcut, I get this message: `command 'workbend.action.quickOpenPreviousRecentlyUsedEditorInGroup' not found`. However, I can use my pointer to change tabs.
- The menu called `Preferences: Import from VS Code, Cursor or VS Codium` does not work at all.
- I am writing some parts of this article at RSCode in plain text format (`.txt`). Then I changed the file extension to `.md`. The bug was that the syntax highlighting does not change to Markdown immediately. I had to reopen the file for RSCode to notice the change.
- In Markdown, the code snippet inside a fenced code block that I write does not get syntax highlighting.

Anyway, I can keep going on and finding more bugs. But I have **enough**.

## Deleting RSCode for now

I use VSCodium, and everything works well. But RSCode does not even get the basic commands right.

I still feel impressed that AI agents can clone Visual Studio Code, although it barely works well. At least, I can type with it.

There are still lots of bugs. The application is still very young and is developed by very young AI agents. I can tolerate those for 15 minutes. But RSCode is not on my machine now.

I am now using VSCodium and will continue using it until RSCode becomes a mature project—if that ever happens.
