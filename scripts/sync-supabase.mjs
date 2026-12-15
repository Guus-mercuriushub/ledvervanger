// Stuurt na elke productie-build alle pagina's naar Supabase (tabel public.pages) via de functie sync_pages.
// Draait alleen op Vercel production met SYNC_TOKEN in de omgeving. Een fout breekt de build niet.
import pages from "./export-pages.mjs";
import site from "../src/_data/site.js";

const token = process.env.SYNC_TOKEN;
if (process.env.VERCEL_ENV !== "production" || !token) {
  console.log("[sync] overgeslagen (geen productie-build of geen SYNC_TOKEN)");
  process.exit(0);
}
try {
  const r = await fetch(`${site.supabase.url}/rest/v1/rpc/sync_pages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: site.supabase.key, Authorization: `Bearer ${site.supabase.key}` },
    body: JSON.stringify({ payload: pages, token, sha: process.env.VERCEL_GIT_COMMIT_SHA || null })
  });
  console.log(`[sync] ${r.status} ${await r.text()}`);
} catch (e) {
  console.warn(`[sync] mislukt: ${e.message}`);
}
