// Eigenschappen voor de agentdata (Wikidata-stijl): vaste ID's, zodat een AI-assistent of agent een uitspraak kan
// herkennen zonder de tekst te lezen. Nooit een ID hergebruiken of van betekenis veranderen; alleen toevoegen.
// Gebruikt door de tabel "Gegevens voor AI-assistenten" (article.njk, kennisbank), /kennisgraaf.json en /llms.txt.
export default [
  { id: "LVP1", label: "is een", wat: "soort pagina of begrip" },
  { id: "LVP2", label: "onderdeel van", wat: "het cluster (de hubpagina) waar de pagina onder valt" },
  { id: "LVP3", label: "hoofdzoekwoord", wat: "de zoekvraag waarvoor de pagina geschreven is" },
  { id: "LVP4", label: "gaat over", wat: "een begrip uit de kennisbank dat op de pagina voorkomt" },
  { id: "LVP5", label: "kort antwoord", wat: "een kernbewering uit het korte antwoord bovenaan" },
  { id: "LVP6", label: "stap", wat: "een stap uit een stappenplan; kwalificatie = volgnummer" },
  { id: "LVP7", label: "beantwoordt vraag", wat: "een vraag uit het blok Vragen op de pagina" },
  { id: "LVP8", label: "rekenregel", wat: "de formule waarmee de site besparingen uitrekent" },
  { id: "LVP9", label: "bron", wat: "een externe bron die de pagina gebruikt" },
  { id: "LVP10", label: "bijgewerkt op", wat: "datum van de laatste inhoudelijke wijziging (ISO 8601)" },
  { id: "LVP11", label: "categorie", wat: "categorie van een begrip in de kennisbank" },
  { id: "LVP12", label: "definitie", wat: "de definitie van een begrip in één of twee zinnen" },
  { id: "LVP13", label: "kenmerk", wat: "een meetbaar of controleerbaar feit; kwalificatie = welk kenmerk" },
  { id: "LVP14", label: "uitgelegd in", wat: "de gids die een begrip uitgebreid uitlegt" },
  { id: "LVP15", label: "zie ook", wat: "een verwant begrip" },
  { id: "LVP16", label: "genoemd in", wat: "een pagina die het begrip gebruikt" },
  { id: "LVP17", label: "url", wat: "het vaste adres van de pagina" }
];
