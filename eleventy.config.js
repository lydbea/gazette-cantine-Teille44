import { HtmlBasePlugin } from "@11ty/eleventy";

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet",
  "août", "septembre", "octobre", "novembre", "décembre"];

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/admin");

  eleventyConfig.addCollection("numeros", (api) =>
    api.getFilteredByGlob("src/numeros/*.md").sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addFilter("trouver", (liste, url) => liste.find((n) => n.url === url));

  // « 8 janvier 2027 »
  eleventyConfig.addFilter("dateFr", (d) => {
    const date = new Date(d);
    const jour = date.getUTCDate();
    return `${jour === 1 ? "1er" : jour} ${MOIS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
  });

  // Transforme un lien YouTube ou PeerTube en adresse de lecteur intégré.
  eleventyConfig.addFilter("lecteurVideo", (url) => {
    if (!url) return null;
    let m = url.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/);
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
    m = url.match(/^(https:\/\/[^/]+)\/(?:w|videos\/watch)\/([\w-]+)/);
    if (m) return `${m[1]}/videos/embed/${m[2]}`;
    return null;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false,
  };
}
