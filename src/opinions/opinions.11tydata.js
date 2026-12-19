import path from "node:path";

// DOC: https://nodejs.org/api/path.html#pathbasenamepath-suffix
/**
 * path.basename('/foo/bar/baz/asdf/quux.html');
 * // Returns: 'quux.html'
 *
 * path.basename('/foo/bar/baz/asdf/quux.html', '.html');
 * // Returns: 'quux'
 */
export default {
  layout: "layouts/opinion.njk",
  title: "Opinion Details",
  eleventyComputed: {
    // You do not need to write any frontmatter in the Markdown file
    date: (data) => path.basename(data.page.inputPath, ".md").slice(0, 10)
    // Returns "2026-12-18"
  }
};
