// curadoria.ts — core of ARA 1385 Historic Cities Curator.
// Selects and contextualizes heritage collections of historic cities:
// every item you describe (facade, church, square, house...) receives a
// curation score (significance, condition, documentation, rarity, theme
// fit); a greedy selection fills the exhibition slots respecting
// diversity caps per city and per type; the result carries rationale
// codes, a chronological visiting route, conservation alerts and a
// reserve bench. It knows no real collection: it reasons only over the
// numbers and labels you give it, locally.

export class ErroCuradoria extends Error {}

export interface ItemEntrada {
  id: string;
  name: string;
  city: string;
  type: string;
  yearBuilt: number;
  significance: number;   // 0–100, historical/artistic weight
  condition: number;      // 0–100, physical state (100 = pristine)
  documentation: number;  // 0–100, how well researched/photographed
  rarity?: number;        // 0–100, default 50
  themes?: string[];      // e.g. ["trade", "faith", "craft", "civic", "dwelling"]
  protected?: boolean;    // officially listed/protected, if known
}

export interface ExposicaoEntrada {
  slots?: number;        // exhibition places, default 6
  theme?: string;        // preferred theme, boosts matching items
  eraFrom?: number;      // only items built in/after this year
  eraTo?: number;        // only items built in/before this year
  maxPerCity?: number;   // diversity cap, default 2
  maxPerType?: number;   // diversity cap, default 2
  minCondition?: number; // exclude items below this condition
}

export interface ItemCurado {
  id: string;
  name: string;
  city: string;
  type: string;
  yearBuilt: number;
  century: number;
  era: string;
  themes: string[];
  score: number;
  significance: number;
  condition: number;
  documentation: number;
  rarity: number;
  conservationUrgency: number;
  selected: boolean;
  reasons: string[];
}

export interface Alerta {
  itemId: string;
  type: "conservation" | "documentation-gap" | "unprotected";
  severity: "critical" | "high" | "medium" | "low";
  score: number;
  detail: string;
}

export interface Curadoria {
  summary: {
    referenceDate: string;
    totalItems: number;
    eligible: number;
    excluded: number;
    slots: number;
    selectedCount: number;
    capsRelaxed: boolean;
    citiesCovered: number;
    centuriesCovered: number;
    typesCovered: number;
    spanYears: number;
    averageScore: number;
    averageCondition: number;
    alertCounts: Record<string, number>;
    recommendations: string[];
  };
  exhibition: { theme: string | null; eraFrom: number | null; eraTo: number | null; maxPerCity: number; maxPerType: number };
  selected: ItemCurado[];
  route: { position: number; itemId: string; yearBuilt: number; century: number; gapToNextYears: number | null }[];
  reserve: ItemCurado[];
  alerts: Alerta[];
  items: ItemCurado[];
}

const round1 = (v: number) => Math.round(v * 10) / 10;
const clamp100 = (v: number) => Math.max(0, Math.min(100, v));

export function centuryOf(year: number): number {
  return Math.floor((year - 1) / 100) + 1;
}

export function eraOf(year: number): string {
  if (year < 1600) return "early";
  if (year < 1700) return "1600s";
  if (year < 1800) return "1700s";
  if (year < 1900) return "1800s";
  if (year < 2000) return "1900s";
  return "contemporary";
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function num(v: unknown, field: string, id: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroCuradoria(`item ${id}: ${field} must be a number ${min}..${max}`);
  return v;
}

function str(v: unknown, field: string, id: string): string {
  if (typeof v !== "string" || v.trim() === "")
    throw new ErroCuradoria(`item ${id}: ${field} must be a non-empty string`);
  return v.trim();
}

function parseItems(raw: unknown): ItemEntrada[] {
  if (!Array.isArray(raw) || raw.length === 0)
    throw new ErroCuradoria("input must contain a non-empty items array");
  if (raw.length > 500) throw new ErroCuradoria("at most 500 items per curation");
  const seen = new Set<string>();
  return raw.map((entry, i) => {
    if (!isRecord(entry)) throw new ErroCuradoria(`item at index ${i} must be an object`);
    const id = str(entry.id, "id", `#${i}`);
    if (seen.has(id)) throw new ErroCuradoria(`duplicate item id: ${id}`);
    seen.add(id);
    const themes = entry.themes === undefined ? [] : entry.themes;
    if (!Array.isArray(themes) || themes.some((t) => typeof t !== "string"))
      throw new ErroCuradoria(`item ${id}: themes must be an array of strings`);
    const yearBuilt = num(entry.yearBuilt, "yearBuilt", id, 800, 2026);
    if (!Number.isInteger(yearBuilt)) throw new ErroCuradoria(`item ${id}: yearBuilt must be an integer year`);
    return {
      id,
      name: str(entry.name, "name", id),
      city: str(entry.city, "city", id),
      type: str(entry.type, "type", id),
      yearBuilt,
      significance: num(entry.significance, "significance", id, 0, 100),
      condition: num(entry.condition, "condition", id, 0, 100),
      documentation: num(entry.documentation, "documentation", id, 0, 100),
      rarity: entry.rarity === undefined ? 50 : num(entry.rarity, "rarity", id, 0, 100),
      themes: themes.map((t) => (t as string).trim().toLowerCase()).filter(Boolean),
      protected: entry.protected === true,
    };
  });
}

function parseExhibition(raw: unknown): Required<Omit<ExposicaoEntrada, "theme" | "eraFrom" | "eraTo">> &
  { theme: string | null; eraFrom: number | null; eraTo: number | null } {
  const e = raw === undefined ? {} : raw;
  if (!isRecord(e)) throw new ErroCuradoria("exhibition must be an object");
  const intIn = (v: unknown, field: string, def: number, min: number, max: number) => {
    if (v === undefined) return def;
    if (typeof v !== "number" || !Number.isInteger(v) || v < min || v > max)
      throw new ErroCuradoria(`exhibition.${field} must be an integer ${min}..${max}`);
    return v;
  };
  const theme = e.theme === undefined || e.theme === null || e.theme === "" ? null : e.theme;
  if (theme !== null && typeof theme !== "string") throw new ErroCuradoria("exhibition.theme must be a string");
  const eraFrom = e.eraFrom === undefined || e.eraFrom === null ? null : intIn(e.eraFrom, "eraFrom", 0, 800, 2026);
  const eraTo = e.eraTo === undefined || e.eraTo === null ? null : intIn(e.eraTo, "eraTo", 0, 800, 2026);
  if (eraFrom !== null && eraTo !== null && eraFrom > eraTo)
    throw new ErroCuradoria("exhibition.eraFrom must be <= eraTo");
  return {
    slots: intIn(e.slots, "slots", 6, 1, 100),
    theme: theme === null ? null : (theme as string).trim().toLowerCase(),
    eraFrom,
    eraTo,
    maxPerCity: intIn(e.maxPerCity, "maxPerCity", 2, 1, 100),
    maxPerType: intIn(e.maxPerType, "maxPerType", 2, 1, 100),
    minCondition: intIn(e.minCondition, "minCondition", 0, 0, 100),
  };
}

export function scoreItem(item: ItemEntrada, theme: string | null): number {
  const base =
    0.45 * item.significance +
    0.25 * item.condition +
    0.2 * item.documentation +
    0.1 * (item.rarity ?? 50);
  const themeBonus = theme && (item.themes ?? []).includes(theme) ? 8 : 0;
  return round1(clamp100(base + themeBonus));
}

export function curar(input: unknown, referenceDate = "2026-12-17"): Curadoria {
  let rawItems: unknown;
  let rawExhibition: unknown;
  if (Array.isArray(input)) {
    rawItems = input;
  } else if (isRecord(input)) {
    rawItems = input.items ?? input.acervo;
    rawExhibition = input.exhibition ?? input.exposicao;
  } else {
    throw new ErroCuradoria("input must be an items array or {items, exhibition}");
  }
  const items = parseItems(rawItems);
  const ex = parseExhibition(rawExhibition);

  const eligible = items.filter((it) =>
    (ex.eraFrom === null || it.yearBuilt >= ex.eraFrom) &&
    (ex.eraTo === null || it.yearBuilt <= ex.eraTo) &&
    it.condition >= ex.minCondition);
  if (eligible.length === 0)
    throw new ErroCuradoria("no item matches the exhibition era/condition filters");

  const scored = eligible
    .map((it) => ({ it, score: scoreItem(it, ex.theme) }))
    .sort((a, b) => b.score - a.score || a.it.id.localeCompare(b.it.id));

  // Greedy selection under diversity caps; relax caps only if slots
  // would otherwise stay empty (reported honestly as capsRelaxed).
  const slots = Math.min(ex.slots, scored.length);
  const chosen = new Set<string>();
  const perCity = new Map<string, number>();
  const perType = new Map<string, number>();
  for (const { it } of scored) {
    if (chosen.size >= slots) break;
    if ((perCity.get(it.city) ?? 0) >= ex.maxPerCity) continue;
    if ((perType.get(it.type) ?? 0) >= ex.maxPerType) continue;
    chosen.add(it.id);
    perCity.set(it.city, (perCity.get(it.city) ?? 0) + 1);
    perType.set(it.type, (perType.get(it.type) ?? 0) + 1);
  }
  let capsRelaxed = false;
  if (chosen.size < slots) {
    capsRelaxed = true;
    for (const { it } of scored) {
      if (chosen.size >= slots) break;
      chosen.add(it.id);
    }
  }

  const selectedRaw = scored.filter((s) => chosen.has(s.it.id));
  const countBy = (fn: (it: ItemEntrada) => string | number) => {
    const m = new Map<string | number, number>();
    for (const { it } of selectedRaw) m.set(fn(it), (m.get(fn(it)) ?? 0) + 1);
    return m;
  };
  const selCenturies = countBy((it) => centuryOf(it.yearBuilt));
  const selCities = countBy((it) => it.city);
  const selTypes = countBy((it) => it.type);

  const toCurado = ({ it, score }: { it: ItemEntrada; score: number }): ItemCurado => {
    const selected = chosen.has(it.id);
    const reasons: string[] = [];
    if (selected) {
      if (it.significance >= 85) reasons.push("high-significance");
      if (it.condition >= 80) reasons.push("well-preserved");
      if (it.documentation >= 80) reasons.push("well-documented");
      if ((it.rarity ?? 50) >= 80) reasons.push("rare-survivor");
      if (ex.theme && (it.themes ?? []).includes(ex.theme)) reasons.push("theme-match");
      if (selCenturies.get(centuryOf(it.yearBuilt)) === 1) reasons.push("sole-century");
      if (selCities.get(it.city) === 1) reasons.push("sole-city");
      if (selTypes.get(it.type) === 1) reasons.push("sole-type");
      if (reasons.length === 0) reasons.push("balanced-score");
    }
    return {
      id: it.id, name: it.name, city: it.city, type: it.type,
      yearBuilt: it.yearBuilt, century: centuryOf(it.yearBuilt), era: eraOf(it.yearBuilt),
      themes: it.themes ?? [], score,
      significance: it.significance, condition: it.condition,
      documentation: it.documentation, rarity: it.rarity ?? 50,
      conservationUrgency: round1((it.significance * (100 - it.condition)) / 100),
      selected, reasons,
    };
  };

  const allCurados = scored.map(toCurado);
  const selected = allCurados.filter((c) => c.selected);
  const reserve = allCurados.filter((c) => !c.selected).slice(0, 3);

  const chronological = [...selected].sort((a, b) => a.yearBuilt - b.yearBuilt || a.id.localeCompare(b.id));
  const route = chronological.map((c, i) => ({
    position: i + 1,
    itemId: c.id,
    yearBuilt: c.yearBuilt,
    century: c.century,
    gapToNextYears: i + 1 < chronological.length ? chronological[i + 1].yearBuilt - c.yearBuilt : null,
  }));

  const alerts: Alerta[] = [];
  for (const { it } of scored) {
    const urgency = round1((it.significance * (100 - it.condition)) / 100);
    if (urgency >= 30) {
      alerts.push({
        itemId: it.id, type: "conservation",
        severity: urgency >= 45 ? "critical" : urgency >= 35 ? "high" : "medium",
        score: urgency,
        detail: `significance ${it.significance} with condition ${it.condition} — stabilize before display or loan`,
      });
    }
    if (it.significance >= 70 && it.documentation < 50) {
      alerts.push({
        itemId: it.id, type: "documentation-gap",
        severity: it.documentation < 30 ? "high" : "medium",
        score: round1(it.significance - it.documentation),
        detail: `significance ${it.significance} but documentation only ${it.documentation} — research and photograph first`,
      });
    }
    if (it.significance >= 80 && it.protected !== true) {
      alerts.push({
        itemId: it.id, type: "unprotected",
        severity: "low", score: it.significance,
        detail: `significance ${it.significance} and not flagged as protected — check official listing status`,
      });
    }
  }
  const sevRank = { critical: 0, high: 1, medium: 2, low: 3 } as const;
  alerts.sort((a, b) => sevRank[a.severity] - sevRank[b.severity] || b.score - a.score || a.itemId.localeCompare(b.itemId));
  const alertCounts: Record<string, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const a of alerts) alertCounts[a.severity]++;

  const years = selected.map((c) => c.yearBuilt);
  const recommendations: string[] = [];
  if (alerts.some((a) => a.type === "conservation" && (a.severity === "critical" || a.severity === "high")))
    recommendations.push("urgent-conservation");
  if (selected.some((c) => c.documentation < 50)) recommendations.push("document-before-display");
  if (slots >= 4 && selCenturies.size <= 2) recommendations.push("broaden-centuries");
  if (slots >= 4 && selCities.size === 1) recommendations.push("add-city-diversity");
  if (capsRelaxed) recommendations.push("diversity-caps-relaxed");
  if (recommendations.length === 0) recommendations.push("ready-to-open");

  return {
    summary: {
      referenceDate,
      totalItems: items.length,
      eligible: eligible.length,
      excluded: items.length - eligible.length,
      slots,
      selectedCount: selected.length,
      capsRelaxed,
      citiesCovered: selCities.size,
      centuriesCovered: selCenturies.size,
      typesCovered: selTypes.size,
      spanYears: years.length > 1 ? Math.max(...years) - Math.min(...years) : 0,
      averageScore: round1(selected.reduce((s, c) => s + c.score, 0) / selected.length),
      averageCondition: round1(selected.reduce((s, c) => s + c.condition, 0) / selected.length),
      alertCounts,
      recommendations,
    },
    exhibition: { theme: ex.theme, eraFrom: ex.eraFrom, eraTo: ex.eraTo, maxPerCity: ex.maxPerCity, maxPerType: ex.maxPerType },
    selected, route, reserve, alerts, items: allCurados,
  };
}
