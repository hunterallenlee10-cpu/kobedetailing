// npm run schema: checks every JSON-LD block in the last build against the official schema.org vocabulary.
// Pass a downloaded copy of schemaorg-current-https.jsonld as the first argument to run offline.
import { readFileSync } from "node:fs";
import * as cheerio from "cheerio";

const SOURCE = "https://schema.org/version/latest/schemaorg-current-https.jsonld";
const file = process.argv[2];
const vocab = file ? JSON.parse(readFileSync(file, "utf8")) : await (await fetch(SOURCE)).json();

const list = (v) => (v === undefined ? [] : [v].flat());
const short = (id) => id.replace("schema:", "");
const refs = (v) => list(v).map((x) => short(x["@id"]));
const types = new Map();
const props = new Map();
for (const node of vocab["@graph"]) {
  const id = short(node["@id"]);
  if (list(node["@type"]).includes("rdfs:Class")) types.set(id, refs(node["rdfs:subClassOf"]));
  if (list(node["@type"]).includes("rdf:Property"))
    props.set(id, { domain: refs(node["schema:domainIncludes"]), range: refs(node["schema:rangeIncludes"]) });
}
const lineage = (type) => [type, ...(types.get(type) ?? []).flatMap(lineage)];
const isA = (type, allowed) => lineage(type).some((t) => allowed.includes(t));

const text = ["Text", "URL", "Date", "DateTime"];
const problems = [];
let nodes = 0;
function check(node, where, ids) {
  const type = node["@type"];
  if (!type) return node["@id"] && ids.has(node["@id"]) ? undefined : problems.push(`${where}: reference to nothing`);
  nodes++;
  if (!types.has(type)) return problems.push(`${where}: unknown type ${type}`);
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("@")) continue;
    const prop = props.get(key);
    if (!prop) problems.push(`${where}: unknown property ${key}`);
    else if (!isA(type, prop.domain)) problems.push(`${where}: ${key} does not belong on ${type}`);
    else
      for (const v of list(value)) {
        const at = `${where} > ${key}`;
        if (typeof v === "object") {
          check(v, at, ids);
          if (v["@type"] && !isA(v["@type"], prop.range)) problems.push(`${at}: ${v["@type"]} is not an expected type`);
        } else if (typeof v === "number") {
          if (!prop.range.some((r) => ["Number", "Integer"].includes(r))) problems.push(`${at}: number not expected`);
        } else if (prop.range.includes("URL") && !prop.range.includes("Text") && !URL.canParse(v)) problems.push(`${at}: not a full link`);
        else if (!prop.range.some((r) => text.includes(r) || r === "Thing" || lineage(r).includes("Intangible") || lineage(r).includes("CreativeWork") || r === "Country"))
          problems.push(`${at}: text not expected`);
      }
  }
}

const routes = [...readFileSync("lib/site.ts", "utf8").matchAll(/path: "([^"]+)"/g)].map((m) => m[1]);
for (const route of routes) {
  const $ = cheerio.load(readFileSync(`.next/server/app/${route === "/" ? "index" : route.slice(1)}.html`, "utf8"));
  const blocks = $('script[type="application/ld+json"]').map((_, el) => $(el).text()).get().map((t) => JSON.parse(t));
  const graph = blocks.flatMap((b) => b["@graph"]);
  const ids = new Set(graph.map((n) => n["@id"]));
  graph.forEach((n) => check(n, `${route} ${n["@type"]}`, ids));
  console.log(`${route}: ${graph.map((n) => n["@type"]).join(", ")}`);
}
console.log(problems.length ? `\nProblems:\n${problems.join("\n")}` : `\n${nodes} items valid against schema.org (${types.size} types, ${props.size} properties)`);
process.exit(problems.length ? 1 : 0);
