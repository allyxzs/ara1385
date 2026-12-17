import { test } from "node:test";
import assert from "node:assert/strict";
import { curar, scoreItem, centuryOf, eraOf, ErroCuradoria } from "../src/curadoria.ts";
import { executarDemo, ACERVO_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const item = (over: Record<string, unknown> = {}) => ({
  id: "X1", name: "Piece", city: "Pedra Azul", type: "facade", yearBuilt: 1800,
  significance: 80, condition: 80, documentation: 80, rarity: 80, themes: ["trade"], protected: true, ...over,
});

test("score weights significance most and adds a capped theme bonus", () => {
  assert.equal(scoreItem(item() as never, null), 80);
  assert.equal(scoreItem(item() as never, "trade"), 88);
  assert.equal(scoreItem(item({ significance: 100, condition: 100, documentation: 100, rarity: 100 }) as never, "trade"), 100);
  assert.ok(scoreItem(item({ significance: 100 }) as never, null) > scoreItem(item({ condition: 100 }) as never, null));
});

test("century and era boundaries", () => {
  assert.equal(centuryOf(1587), 16);
  assert.equal(centuryOf(1700), 17);
  assert.equal(centuryOf(1701), 18);
  assert.equal(eraOf(1587), "early");
  assert.equal(eraOf(1856), "1800s");
  assert.equal(eraOf(1911), "1900s");
});

test("demo is deterministic and fills the showcase with diversity", () => {
  const a = executarDemo();
  assert.deepEqual(a, executarDemo());
  assert.equal(a.summary.totalItems, 12);
  assert.equal(a.summary.selectedCount, 6);
  assert.equal(a.summary.capsRelaxed, false);
  assert.ok(a.summary.citiesCovered >= 3);
  assert.ok(a.summary.centuriesCovered >= 3);
  const perCity = new Map<string, number>();
  for (const s of a.selected) perCity.set(s.city, (perCity.get(s.city) ?? 0) + 1);
  assert.ok([...perCity.values()].every((n) => n <= 2));
  assert.ok(a.selected.every((s) => s.reasons.length > 0));
  assert.equal(a.reserve.length, 3);
});

test("route is chronological with gaps to the next stop", () => {
  const a = executarDemo();
  const years = a.route.map((r) => r.yearBuilt);
  assert.deepEqual(years, [...years].sort((x, y) => x - y));
  assert.equal(a.route[a.route.length - 1].gapToNextYears, null);
  assert.equal(a.route[0].gapToNextYears, years[1] - years[0]);
});

test("diversity caps skip a dominant city; relaxation is reported", () => {
  const items = [
    item({ id: "A", significance: 100 }), item({ id: "B", significance: 99 }),
    item({ id: "C", significance: 98 }), item({ id: "D", city: "Vila do Rio", significance: 60 }),
  ];
  const capped = curar({ items, exhibition: { slots: 3, maxPerCity: 2, maxPerType: 9 } });
  assert.ok(capped.selected.some((s) => s.id === "D"));
  assert.equal(capped.summary.capsRelaxed, false);
  const relaxed = curar({ items: items.slice(0, 3), exhibition: { slots: 3, maxPerCity: 1, maxPerType: 9 } });
  assert.equal(relaxed.summary.selectedCount, 3);
  assert.equal(relaxed.summary.capsRelaxed, true);
  assert.ok(relaxed.summary.recommendations.includes("diversity-caps-relaxed"));
});

test("era and condition filters exclude items and can empty the pool", () => {
  const old = curar({ items: ACERVO_DEMO, exhibition: { slots: 3, eraTo: 1799 } });
  assert.ok(old.selected.every((s) => s.yearBuilt <= 1799));
  assert.ok(old.summary.excluded > 0);
  assert.throws(() => curar({ items: ACERVO_DEMO, exhibition: { minCondition: 99 } }), ErroCuradoria);
});

test("alerts flag conservation, documentation gaps and unprotected pieces", () => {
  const a = curar([item({ significance: 95, condition: 40, documentation: 20, protected: false })]);
  const types = a.alerts.map((x) => x.type);
  assert.ok(types.includes("conservation"));
  assert.ok(types.includes("documentation-gap"));
  assert.ok(types.includes("unprotected"));
  assert.equal(a.alerts[0].severity, "critical");
  assert.ok(a.summary.recommendations.includes("urgent-conservation"));
});

test("invalid inputs are rejected with clear errors", () => {
  assert.throws(() => curar([]), ErroCuradoria);
  assert.throws(() => curar([item(), item()]), /duplicate/);
  assert.throws(() => curar([item({ significance: 101 })]), ErroCuradoria);
  assert.throws(() => curar([item({ yearBuilt: 300 })]), ErroCuradoria);
  assert.throws(() => curar({ items: [item()], exhibition: { eraFrom: 1900, eraTo: 1800 } }), ErroCuradoria);
  assert.throws(() => curar({ items: [item()], exhibition: { slots: 0 } }), ErroCuradoria);
  assert.throws(() => curar("nope"), ErroCuradoria);
});

test("chart is deterministic SVG with the selected facades", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("ARA 1385"));
  for (const s of executarDemo().selected) assert.ok(svg.includes(s.id));
});
