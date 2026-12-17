# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1385 Historic Cities Curator (Curador de Cidades
  Históricas), family 13xx Cultura, Memória & Futuro.
- Curation score per heritage item (significance, condition,
  documentation, rarity, theme fit), diversity-aware greedy selection
  with per-city/per-type caps (relaxation reported), rationale codes,
  chronological route, reserve bench and conservation/documentation/
  protection alerts with severity.
- CLI: `demo`, `curate <collection.json>`, `grafico`, `serve`,
  `--version`.
- Local API on 127.0.0.1:13850 (`/api/health`, `/api/demo`,
  `POST /api/curate`) and a trilingual stone-blue facade-vitrine page
  (EN default, PT, ES) with a saved language preference.
- Deterministic demo (12 fictional items, 4 fictional cities,
  2026-12-17) and chart.
