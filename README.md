# ledvervanger.nl

Adviessite: vind in 1 minuut de LED die past in je oude lamp. Een initiatief van Gloeilampgoedkoop (Mercuriushub).

- Huisstijl en tokens: [DESIGN.md](DESIGN.md) (bron voor alle kleuren en fonts, `src/css/tokens.css`)
- Logo's: `src/assets/logo/`
- Gebouwd met Eleventy 3, fonts zelf gehost via @fontsource.

## Lokaal
```
npm install
npm start      # http://localhost:8080
npm run build  # output in _site/
```

## Structuur
- `src/_data/lampen.js`: data van de vervangwijzer (uit de productdata van Gloeilampgoedkoop, 14 dec 2026)
- `src/_includes/base.njk`, `article.njk`: layouts; `macros.njk`: fittingtekeningen, productkaart, veiligheid, bewijsplek
- Nieuw artikel: kopieer een pijlerpagina, pas front matter (`title`, `description`, `answer`, `toc`, `related`) aan.
- Shoplinks: filter `shop(path, campagne, blok)` voegt UTM toe; altijd `rel="sponsored noopener"`.
