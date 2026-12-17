// demo.ts — deterministic offline demo: 12 fictional heritage items in
// 4 fictional historic cities, fixed reference date.
import { curar } from "./curadoria.ts";
import type { Curadoria, ItemEntrada } from "./curadoria.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const ACERVO_DEMO: ItemEntrada[] = [
  { id: "F01", name: "Blue Stone Town Hall", city: "Pedra Azul", type: "civic-building", yearBuilt: 1784, significance: 92, condition: 78, documentation: 88, rarity: 70, themes: ["civic", "trade"], protected: true },
  { id: "F02", name: "Chapel of the Bell Tower", city: "Pedra Azul", type: "church", yearBuilt: 1692, significance: 88, condition: 54, documentation: 72, rarity: 76, themes: ["faith"], protected: true },
  { id: "F03", name: "Merchants' Row Facades", city: "Pedra Azul", type: "facade", yearBuilt: 1831, significance: 81, condition: 66, documentation: 64, rarity: 58, themes: ["trade", "dwelling"], protected: true },
  { id: "F04", name: "Old Customs House", city: "Vila do Rio", type: "civic-building", yearBuilt: 1749, significance: 85, condition: 41, documentation: 38, rarity: 82, themes: ["trade", "civic"] },
  { id: "F05", name: "Riverfront Warehouse", city: "Vila do Rio", type: "warehouse", yearBuilt: 1887, significance: 68, condition: 73, documentation: 57, rarity: 44, themes: ["trade", "craft"], protected: true },
  { id: "F06", name: "Stone Bridge Arch", city: "Vila do Rio", type: "bridge", yearBuilt: 1610, significance: 90, condition: 62, documentation: 80, rarity: 88, themes: ["civic"], protected: true },
  { id: "F07", name: "Tile Makers' Workshop", city: "Alto do Sino", type: "workshop", yearBuilt: 1903, significance: 72, condition: 84, documentation: 69, rarity: 61, themes: ["craft"], protected: true },
  { id: "F08", name: "Hilltop Manor House", city: "Alto do Sino", type: "house", yearBuilt: 1796, significance: 79, condition: 88, documentation: 91, rarity: 52, themes: ["dwelling"], protected: true },
  { id: "F09", name: "Market Square Arcade", city: "Alto do Sino", type: "square", yearBuilt: 1856, significance: 84, condition: 71, documentation: 77, rarity: 66, themes: ["trade", "civic"], protected: true },
  { id: "F10", name: "Fortress Gatehouse", city: "Porto das Pedras", type: "fortress", yearBuilt: 1587, significance: 95, condition: 47, documentation: 83, rarity: 93, themes: ["civic"], protected: true },
  { id: "F11", name: "Sailors' Chapel", city: "Porto das Pedras", type: "church", yearBuilt: 1723, significance: 76, condition: 69, documentation: 45, rarity: 57, themes: ["faith"] },
  { id: "F12", name: "Lighthouse Keeper's Cottage", city: "Porto das Pedras", type: "house", yearBuilt: 1911, significance: 64, condition: 92, documentation: 74, rarity: 49, themes: ["dwelling", "craft"], protected: true },
];

export const EXPOSICAO_DEMO = { slots: 6, theme: "trade", maxPerCity: 2, maxPerType: 2 };

export function executarDemo(): Curadoria {
  return curar({ items: ACERVO_DEMO, exhibition: EXPOSICAO_DEMO }, DATA_REFERENCIA);
}

export function relatorioDemo(c: Curadoria = executarDemo(), titulo = "demo (fictional collection)"): string {
  const s = c.summary;
  const lines = [
    `ARA 1385 Historic Cities Curator — ${titulo} (${s.referenceDate})`,
    `Collection: ${s.totalItems} items · eligible ${s.eligible} · selected ${s.selectedCount}/${s.slots} slots` +
      (s.capsRelaxed ? " (diversity caps relaxed)" : ""),
    `Coverage: ${s.citiesCovered} cities · ${s.centuriesCovered} centuries · ${s.typesCovered} types · span ${s.spanYears} years`,
    `Average score ${s.averageScore}/100 · average condition ${s.averageCondition}/100`,
    "",
    "Exhibition showcase (by score):",
    ...c.selected.map((it) =>
      `  ${it.id.padEnd(4)} ${it.name.padEnd(30)} ${it.city.padEnd(16)} ${it.yearBuilt}  score ${String(it.score).padStart(5)}  [${it.reasons.join(", ")}]`),
    "",
    "Chronological route: " + c.route.map((r) => `${r.itemId} (${r.yearBuilt})`).join(" → "),
    "Reserve bench: " + (c.reserve.map((r) => `${r.id} ${r.name} (${r.score})`).join("; ") || "—"),
    "",
    `Alerts: ${c.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium}, low ${s.alertCounts.low})`,
    ...c.alerts.map((a) => `  [${a.severity}] ${a.itemId} ${a.type} score=${a.score} ${a.detail}`),
    "",
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: items and indicators are supplied by you (fictional in the",
    "demo) — this does not replace heritage authorities, conservators",
    "or official listing records.",
  ];
  return lines.join("\n") + "\n";
}
