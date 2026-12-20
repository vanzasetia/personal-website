/**
 * MIT License
 *
 * Copyright (c) 2024, 2025, 2026 Vanza Setia
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import pluginRss from "@11ty/eleventy-plugin-rss";
import eleventyAutoCacheBuster from "eleventy-auto-cache-buster";

import latest from "./src/collections/latest.js";
import opinions from "./src/collections/opinion.js";
import smartWebsite from "./src/collections/smart-website.js";
import sort from "./src/collections/sort.js";
import arraySliceFilter from "./src/filters/array-slice.js";
import blogDateFilter from "./src/filters/blog-date.js";
import collectionStatsFilter from "./src/filters/collection-stats.js";
import filteredTagFilter from "./src/filters/filtered-tag.js";
import getKeysFilter from "./src/filters/get-keys.js";
import htmlDateFilter from "./src/filters/html-date.js";
import schemaDateFilter from "./src/filters/schema-date.js";
import shuffleFilter from "./src/filters/shuffle.js";
import timeToReadFilter from "./src/filters/time-to-read.js";
import titleCaseFilter from "./src/filters/title-case.js";
import markdownLibrary from "./src/libraries/markdown.js";
import { CSSConfig } from "./src/plugins/css.js";
import markdown from "./src/shortcodes/markdown.js";
import minifyHTML from "./src/transformers/minify-html.js";

export default async function (config) {
  config.addPassthroughCopy("./src/favicons");
  config.addPassthroughCopy("./src/manifest.json");
  config.addPassthroughCopy("./src/vanzasetia-public-key.txt");
  config.addPassthroughCopy("./src/images/");
  config.addPassthroughCopy("./src/fonts/");

  config.setServerPassthroughCopyBehavior("passthrough");

  config.addBundle("css");

  config.addPlugin(pluginRss);
  config.addPlugin(EleventyHtmlBasePlugin);
  config.addPlugin(CSSConfig);
  config.addPlugin(eleventyNavigationPlugin);

  config.setLibrary("md", markdownLibrary);

  config.addFilter("titleCaseFilter", titleCaseFilter);
  config.addFilter("blogDateFilter", blogDateFilter);
  config.addFilter("htmlDateFilter", htmlDateFilter);
  config.addFilter("schemaDateFilter", schemaDateFilter);
  config.addFilter("arraySliceFilter", arraySliceFilter);
  config.addFilter("filteredTagFilter", filteredTagFilter);
  config.addFilter("getKeysFilter", getKeysFilter);
  config.addFilter("shuffleFilter", shuffleFilter);
  config.addFilter("timeToReadFilter", timeToReadFilter);
  config.addFilter("collectionStatsFilter", collectionStatsFilter);

  config.addPairedShortcode("markdown", markdown);

  config.addCollection("sort", sort);
  config.addCollection("latest", latest);
  config.addCollection("smart-website", smartWebsite);
  config.addCollection("opinions", opinions);

  config.setQuietMode(true);

  if (process.env.ELEVENTY_RUN_MODE === "build") {
    config.addPlugin(eleventyAutoCacheBuster);
    config.addTransform("minifyHTML", minifyHTML);
  }
}

export const config = {
  templateFormats: ["md", "njk", "html"],
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
  dir: {
    input: "./src",
    includes: "_includes",
    data: "_data",
    output: "_site"
  }
};
