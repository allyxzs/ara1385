import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1385", porta: 13850 });
});

test("GET /api/demo returns the fictional curation", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.totalItems, 12);
  assert.equal(d.summary.selectedCount, 6);
  assert.ok(d.alerts.length > 0);
});

test("POST /api/curate curates a user collection", async () => {
  const r = await fetch(`${baseUrl}/api/curate`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ items: [
      { id: "Z1", name: "Fragile Chapel", city: "Pedra Azul", type: "church", yearBuilt: 1690, significance: 94, condition: 38, documentation: 30, themes: ["faith"] },
      { id: "Z2", name: "Sturdy Hall", city: "Vila do Rio", type: "civic-building", yearBuilt: 1880, significance: 70, condition: 90, documentation: 88, protected: true },
    ], exhibition: { slots: 2 } }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.summary.selectedCount, 2);
  assert.ok(d.alerts.some((a: { type: string }) => a.type === "conservation"));
});

test("POST /api/curate rejects invalid JSON and invalid items", async () => {
  const bad = await fetch(`${baseUrl}/api/curate`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/curate`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ items: [{ id: "Z", significance: 900 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1385"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
