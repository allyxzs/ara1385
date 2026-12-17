// main.ts — CLI of ARA 1385 Historic Cities Curator.
//
//   bin/ara1385 demo [--json]
//   bin/ara1385 curate exemplo/acervo.json [--json]
//   bin/ara1385 grafico [file.svg]
//   bin/ara1385 serve [--porta 13850]
//   bin/ara1385 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { curar, ErroCuradoria } from "./curadoria.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1385 · Historic Cities Curator ${VERSAO}
A stone-blue showcase of facades — local and private.

Selects and contextualizes heritage collections of historic cities:
each item you describe (significance, condition, documentation,
rarity, themes, year built) gets a curation score; the exhibition
slots are filled respecting diversity caps per city and per type,
with rationale codes, a chronological route, a reserve bench and
conservation/documentation alerts. It knows no real collection and
replaces no heritage authority — it reasons over your indicators.

Usage:
  ./bin/ara1385 demo                          offline demo (fictional collection)
  ./bin/ara1385 demo --json                   the same demo as JSON
  ./bin/ara1385 curate exemplo/acervo.json    curate a collection from a JSON file
  ./bin/ara1385 curate file.json --json       full curation as JSON
  ./bin/ara1385 grafico                       print assets/grafico.svg
  ./bin/ara1385 grafico out.svg               write the chart to out.svg
  ./bin/ara1385 serve                         showcase at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1385 --version                     version
  ./bin/ara1385 help                          this help

Input JSON: an array of items, or {"items":[...],"exhibition":{...}}.
Each item: id, name, city, type, yearBuilt, significance (0-100),
condition (0-100), documentation (0-100), and optionally rarity,
themes (e.g. trade/faith/craft/civic/dwelling), protected.
Exhibition: slots, theme, eraFrom, eraTo, maxPerCity, maxPerType,
minCondition.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1385 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "curate" || cmd === "curar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroCuradoria("usage: ara1385 curate <collection.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroCuradoria(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const curadoria = curar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(curadoria, null, 2) : relatorioDemo(curadoria, `curation of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroCuradoria("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
