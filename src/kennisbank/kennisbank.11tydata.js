// Kruimelpad per begrippagina (gepagineerd): Home › Kennisbank › begrip. Op het overzicht blijft het kruimelpad uit de front matter.
export default {
  eleventyComputed: {
    crumbs: (d) => (d.b ? [{ name: "Kennisbank", href: "/kennisbank/" }, { name: d.b.term, href: `/kennisbank/${d.b.slug}/` }] : d.crumbs)
  }
};
