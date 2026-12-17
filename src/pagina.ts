// pagina.ts — trilingual showcase page (EN default / PT / ES), stone-blue
// facade vitrine. All strings come from DICIONARIOS; preference persists
// in localStorage; no external resources.
import { ACERVO_DEMO } from "./demo.ts";

export const DICIONARIOS = {
  en: {
    title: "Historic Cities Curator",
    subtitle: "A stone-blue showcase of facades: pick the pieces, respect diversity, walk the centuries in order.",
    badge: "ARA 1385 · local & private · 127.0.0.1:13850",
    slots: "Showcase places",
    theme: "Preferred theme",
    theme_all: "No preference",
    theme_trade: "Trade",
    theme_faith: "Faith",
    theme_craft: "Craft",
    theme_civic: "Civic life",
    theme_dwelling: "Dwelling",
    era: "Era window",
    era_all: "All centuries",
    era_before1800: "Built before 1800",
    era_from1800: "Built from 1800 on",
    max_city: "Max per city",
    curate: "Curate the showcase",
    showcase: "The showcase",
    reserve: "Reserve bench",
    alerts: "Conservation & documentation alerts",
    route: "Chronological route",
    score: "score",
    condition: "condition",
    significance: "significance",
    documentation: "documentation",
    century: "century",
    items: "items",
    cities: "cities",
    centuries: "centuries",
    span: "years of span",
    avg_score: "average score",
    recommendations: "Curator's notes",
    reason_high_significance: "high significance",
    reason_well_preserved: "well preserved",
    reason_well_documented: "well documented",
    reason_rare_survivor: "rare survivor",
    reason_theme_match: "theme match",
    reason_sole_century: "only voice of its century",
    reason_sole_city: "only piece from its city",
    reason_sole_type: "only piece of its type",
    reason_balanced_score: "balanced score",
    alert_conservation: "conservation",
    alert_documentation_gap: "documentation gap",
    alert_unprotected: "check protection",
    sev_critical: "critical",
    sev_high: "high",
    sev_medium: "medium",
    sev_low: "low",
    rec_urgent_conservation: "Stabilize urgent pieces before display or loan.",
    rec_document_before_display: "Document selected pieces with thin records before opening.",
    rec_broaden_centuries: "The showcase leans on few centuries — consider widening the era window.",
    rec_add_city_diversity: "All pieces come from one city — consider adding another historic city.",
    rec_diversity_caps_relaxed: "Diversity caps were relaxed to fill every place.",
    rec_ready_to_open: "Balanced showcase — ready to open.",
    loading: "Curating…",
    error: "Could not curate: ",
    footer: "Fictional demo collection, curated on your machine only. Scores reason over the indicators you supply — they do not replace heritage authorities, conservators or official listing records.",
  },
  pt: {
    title: "Curador de Cidades Históricas",
    subtitle: "Uma vitrine de fachadas em azul pedra: escolha as peças, respeite a diversidade e caminhe pelos séculos em ordem.",
    badge: "ARA 1385 · local e privado · 127.0.0.1:13850",
    slots: "Lugares na vitrine",
    theme: "Tema preferido",
    theme_all: "Sem preferência",
    theme_trade: "Comércio",
    theme_faith: "Fé",
    theme_craft: "Ofícios",
    theme_civic: "Vida cívica",
    theme_dwelling: "Moradia",
    era: "Janela de época",
    era_all: "Todos os séculos",
    era_before1800: "Construído antes de 1800",
    era_from1800: "Construído a partir de 1800",
    max_city: "Máx. por cidade",
    curate: "Montar a vitrine",
    showcase: "A vitrine",
    reserve: "Banco de reserva",
    alerts: "Alertas de conservação e documentação",
    route: "Roteiro cronológico",
    score: "pontuação",
    condition: "estado",
    significance: "relevância",
    documentation: "documentação",
    century: "século",
    items: "itens",
    cities: "cidades",
    centuries: "séculos",
    span: "anos de amplitude",
    avg_score: "pontuação média",
    recommendations: "Notas do curador",
    reason_high_significance: "alta relevância",
    reason_well_preserved: "bem preservado",
    reason_well_documented: "bem documentado",
    reason_rare_survivor: "sobrevivente raro",
    reason_theme_match: "combina com o tema",
    reason_sole_century: "única voz do seu século",
    reason_sole_city: "única peça da sua cidade",
    reason_sole_type: "única peça do seu tipo",
    reason_balanced_score: "pontuação equilibrada",
    alert_conservation: "conservação",
    alert_documentation_gap: "lacuna de documentação",
    alert_unprotected: "verificar tombamento",
    sev_critical: "crítico",
    sev_high: "alto",
    sev_medium: "médio",
    sev_low: "baixo",
    rec_urgent_conservation: "Estabilize as peças urgentes antes de expor ou emprestar.",
    rec_document_before_display: "Documente as peças selecionadas com registro fraco antes de abrir.",
    rec_broaden_centuries: "A vitrine apoia-se em poucos séculos — considere ampliar a janela de época.",
    rec_add_city_diversity: "Todas as peças vêm de uma cidade — considere incluir outra cidade histórica.",
    rec_diversity_caps_relaxed: "Os limites de diversidade foram relaxados para preencher todos os lugares.",
    rec_ready_to_open: "Vitrine equilibrada — pronta para abrir.",
    loading: "Montando a curadoria…",
    error: "Não foi possível montar: ",
    footer: "Acervo fictício de demonstração, curado só na sua máquina. As pontuações raciocinam sobre os indicadores que você fornece — não substituem órgãos de patrimônio, conservadores nem registros oficiais de tombamento.",
  },
  es: {
    title: "Curador de Ciudades Históricas",
    subtitle: "Una vitrina de fachadas en azul piedra: elige las piezas, respeta la diversidad y recorre los siglos en orden.",
    badge: "ARA 1385 · local y privado · 127.0.0.1:13850",
    slots: "Lugares en la vitrina",
    theme: "Tema preferido",
    theme_all: "Sin preferencia",
    theme_trade: "Comercio",
    theme_faith: "Fe",
    theme_craft: "Oficios",
    theme_civic: "Vida cívica",
    theme_dwelling: "Vivienda",
    era: "Ventana de época",
    era_all: "Todos los siglos",
    era_before1800: "Construido antes de 1800",
    era_from1800: "Construido desde 1800",
    max_city: "Máx. por ciudad",
    curate: "Montar la vitrina",
    showcase: "La vitrina",
    reserve: "Banco de reserva",
    alerts: "Alertas de conservación y documentación",
    route: "Ruta cronológica",
    score: "puntuación",
    condition: "estado",
    significance: "relevancia",
    documentation: "documentación",
    century: "siglo",
    items: "piezas",
    cities: "ciudades",
    centuries: "siglos",
    span: "años de amplitud",
    avg_score: "puntuación media",
    recommendations: "Notas del curador",
    reason_high_significance: "alta relevancia",
    reason_well_preserved: "bien conservado",
    reason_well_documented: "bien documentado",
    reason_rare_survivor: "superviviente raro",
    reason_theme_match: "coincide con el tema",
    reason_sole_century: "única voz de su siglo",
    reason_sole_city: "única pieza de su ciudad",
    reason_sole_type: "única pieza de su tipo",
    reason_balanced_score: "puntuación equilibrada",
    alert_conservation: "conservación",
    alert_documentation_gap: "vacío de documentación",
    alert_unprotected: "verificar protección",
    sev_critical: "crítico",
    sev_high: "alto",
    sev_medium: "medio",
    sev_low: "bajo",
    rec_urgent_conservation: "Estabiliza las piezas urgentes antes de exponerlas o prestarlas.",
    rec_document_before_display: "Documenta las piezas seleccionadas con registro débil antes de abrir.",
    rec_broaden_centuries: "La vitrina se apoya en pocos siglos: considera ampliar la ventana de época.",
    rec_add_city_diversity: "Todas las piezas vienen de una ciudad: considera incluir otra ciudad histórica.",
    rec_diversity_caps_relaxed: "Los límites de diversidad se relajaron para llenar todos los lugares.",
    rec_ready_to_open: "Vitrina equilibrada: lista para abrir.",
    loading: "Montando la curaduría…",
    error: "No se pudo montar: ",
    footer: "Colección ficticia de demostración, curada solo en tu máquina. Las puntuaciones razonan sobre los indicadores que aportas: no sustituyen a las autoridades de patrimonio, conservadores ni registros oficiales de protección.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  const acervo = JSON.stringify(ACERVO_DEMO);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1385 · Historic Cities Curator</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color:#e8f2fb;
    background: radial-gradient(1100px 520px at 85% -10%, #1d4066 0%, transparent 60%),
                radial-gradient(800px 420px at -10% 30%, #14304e 0%, transparent 55%), #08131f; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 28px 18px 48px; }
  header { display:flex; flex-wrap:wrap; gap:16px; align-items:flex-start; justify-content:space-between; }
  .badge { display:inline-block; padding:5px 12px; border:1px solid #2c4f73; border-radius:999px;
    color:#9fc4e4; font-size:12.5px; letter-spacing:.04em; background:rgba(20,44,70,.55); }
  h1 { font-size: clamp(30px, 5vw, 46px); margin:12px 0 8px; line-height:1.05;
    background: linear-gradient(92deg,#eaf4fd,#8fb8d8 55%,#5b8ab5); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .sub { color:#a9c6de; max-width:640px; margin:0; font-size:16px; line-height:1.5; }
  .langs { display:flex; gap:6px; flex-wrap:wrap; }
  .langs button { background:rgba(20,44,70,.6); color:#cfe4f5; border:1px solid #2c4f73; border-radius:999px;
    padding:7px 14px; cursor:pointer; font-weight:600; }
  .langs button.on { background:#6f9fc7; color:#08131f; border-color:#6f9fc7; }
  .skyline { display:flex; align-items:flex-end; gap:6px; height:118px; margin:26px 0 6px; overflow:hidden;
    border-bottom:3px solid #2c4f73; }
  .skyline div { flex:1 1 0; min-width:26px; border:1px solid #33587c; border-bottom:none; border-radius:5px 5px 0 0;
    background:
      repeating-linear-gradient(0deg, transparent 0 13px, rgba(8,19,31,.85) 13px 17px),
      repeating-linear-gradient(90deg, transparent 0 11px, rgba(8,19,31,.85) 11px 15px),
      linear-gradient(180deg,#33587c,#1a3550); }
  .skyline div.lit { background:
      repeating-linear-gradient(0deg, transparent 0 13px, rgba(8,19,31,.85) 13px 17px),
      repeating-linear-gradient(90deg, transparent 0 11px, rgba(8,19,31,.85) 11px 15px),
      linear-gradient(180deg,#7fb0d6,#2c5578); }
  .controls { display:flex; flex-wrap:wrap; gap:14px; align-items:end; margin:20px 0;
    background:rgba(16,36,56,.62); border:1px solid #24455f; border-radius:18px; padding:16px 18px;
    backdrop-filter: blur(8px); }
  label { display:flex; flex-direction:column; gap:6px; font-size:13px; color:#9fc4e4; flex:1 1 150px; min-width:0; }
  select, input[type=range] { width:100%; }
  select { background:#0d2136; color:#e8f2fb; border:1px solid #2c4f73; border-radius:10px; padding:9px; }
  .slotsval { font-size:26px; font-weight:800; color:#eaf4fd; }
  #curate { background:linear-gradient(92deg,#8fb8d8,#5b8ab5); color:#08131f; border:none; border-radius:999px;
    padding:12px 24px; font-weight:800; font-size:15px; cursor:pointer; flex:0 1 auto; }
  .pills { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0 4px; }
  .pill { background:rgba(20,44,70,.65); border:1px solid #2c4f73; border-radius:999px; padding:6px 14px; font-size:13.5px; color:#cfe4f5; }
  .pill b { color:#fff; font-size:16px; }
  h2 { margin:30px 0 14px; font-size:21px; color:#dcecf8; }
  .vitrine { display:grid; grid-template-columns:repeat(auto-fill,minmax(215px,1fr)); gap:16px; }
  .facade { background:linear-gradient(180deg,rgba(39,75,107,.75),rgba(16,36,56,.85)); border:1px solid #33587c;
    border-radius:14px; padding:0 16px 16px; overflow:hidden; }
  .roof { height:26px; margin:0 -16px 12px; background:linear-gradient(180deg,#4a759c,#33587c);
    clip-path: polygon(0 100%, 50% 0, 100% 100%); }
  .windows { display:grid; grid-template-columns:repeat(5,1fr); gap:5px; margin-bottom:12px; }
  .windows i { display:block; height:17px; border-radius:3px 3px 1px 1px; background:#10253c; border:1px solid #24455f; }
  .windows i.on { background:linear-gradient(180deg,#cfe7fa,#8fb8d8); border-color:#8fb8d8; }
  .facade .big { font-size:38px; font-weight:850; line-height:1; color:#fff; }
  .facade .big small { font-size:13px; color:#9fc4e4; font-weight:600; }
  .facade h3 { margin:8px 0 2px; font-size:16.5px; line-height:1.25; }
  .facade .meta { color:#9fc4e4; font-size:13px; }
  .facade .nums { color:#cfe4f5; font-size:12.5px; margin-top:8px; line-height:1.55; }
  .reasons { display:flex; flex-wrap:wrap; gap:5px; margin-top:10px; }
  .reasons span { font-size:11.5px; border:1px solid #4a759c; color:#bcd9f2; border-radius:999px; padding:2px 9px; }
  .route { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
  .route .stop { background:rgba(20,44,70,.7); border:1px solid #33587c; border-radius:12px; padding:8px 13px; font-size:13.5px; }
  .route .arrow { color:#6f9fc7; font-weight:700; }
  .list { display:grid; gap:9px; }
  .row { display:flex; flex-wrap:wrap; gap:8px 14px; align-items:baseline; background:rgba(16,36,56,.6);
    border:1px solid #24455f; border-radius:13px; padding:11px 15px; font-size:14px; }
  .sev { font-size:11.5px; font-weight:800; letter-spacing:.05em; text-transform:uppercase; border-radius:999px; padding:2px 10px; }
  .sev-critical { background:#7c2d12; color:#fed7aa; } .sev-high { background:#713f12; color:#fde68a; }
  .sev-medium { background:#1e3a5f; color:#bfdbfe; } .sev-low { background:#16324a; color:#9fc4e4; }
  .notes { color:#cfe4f5; line-height:1.65; }
  footer { margin-top:38px; color:#7fa3c0; font-size:13px; line-height:1.6; max-width:760px; }
  @media (max-width:560px){ .vitrine{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));} }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="badge" data-i18n="badge"></span>
      <h1 data-i18n="title"></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
    </nav>
  </header>

  <div class="skyline" aria-hidden="true">
    <div style="height:52%"></div><div class="lit" style="height:78%"></div><div style="height:64%"></div>
    <div style="height:96%"></div><div class="lit" style="height:58%"></div><div style="height:84%"></div>
    <div style="height:46%"></div><div class="lit" style="height:90%"></div><div style="height:70%"></div>
    <div style="height:100%"></div><div class="lit" style="height:62%"></div><div style="height:80%"></div>
  </div>

  <section class="controls">
    <label><span data-i18n="slots"></span>
      <span class="slotsval" id="slotsval">6</span>
      <input type="range" id="slots" min="3" max="10" value="6">
    </label>
    <label><span data-i18n="theme"></span>
      <select id="theme">
        <option value="" data-i18n="theme_all"></option>
        <option value="trade" selected data-i18n="theme_trade"></option>
        <option value="faith" data-i18n="theme_faith"></option>
        <option value="craft" data-i18n="theme_craft"></option>
        <option value="civic" data-i18n="theme_civic"></option>
        <option value="dwelling" data-i18n="theme_dwelling"></option>
      </select>
    </label>
    <label><span data-i18n="era"></span>
      <select id="era">
        <option value="all" selected data-i18n="era_all"></option>
        <option value="before1800" data-i18n="era_before1800"></option>
        <option value="from1800" data-i18n="era_from1800"></option>
      </select>
    </label>
    <label><span data-i18n="max_city"></span>
      <select id="maxcity">
        <option value="1">1</option><option value="2" selected>2</option>
        <option value="3">3</option><option value="4">4</option>
      </select>
    </label>
    <button id="curate" data-i18n="curate"></button>
  </section>

  <div class="pills" id="pills"></div>
  <h2 data-i18n="showcase"></h2>
  <section class="vitrine" id="vitrine"></section>
  <h2 data-i18n="route"></h2>
  <section class="route" id="route"></section>
  <h2 data-i18n="reserve"></h2>
  <section class="list" id="reserve"></section>
  <h2 data-i18n="alerts"></h2>
  <section class="list" id="alerts"></section>
  <h2 data-i18n="recommendations"></h2>
  <section class="notes" id="notes"></section>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script id="acervo-data" type="application/json">${acervo}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var ACERVO = JSON.parse(document.getElementById("acervo-data").textContent);
var lang = localStorage.getItem("ara1385-lang") || "en";
if (!I18N[lang]) lang = "en";
var last = null;
function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function code(prefix, c) { return t(prefix + "_" + String(c).replace(/-/g, "_")); }
function applyLang() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1385 · " + t("title");
  var nodes = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
  var btns = document.querySelectorAll("[data-lang]");
  for (var j = 0; j < btns.length; j++) btns[j].className = btns[j].getAttribute("data-lang") === lang ? "on" : "";
  if (last) render(last);
}
function windows(condition) {
  var lit = Math.round(condition / 100 * 15), out = "";
  for (var i = 0; i < 15; i++) out += '<i class="' + (i < lit ? "on" : "") + '"></i>';
  return out;
}
function render(c) {
  last = c;
  var s = c.summary;
  document.getElementById("pills").innerHTML =
    '<span class="pill"><b>' + s.selectedCount + "/" + s.slots + "</b> " + t("items") + "</span>" +
    '<span class="pill"><b>' + s.citiesCovered + "</b> " + t("cities") + "</span>" +
    '<span class="pill"><b>' + s.centuriesCovered + "</b> " + t("centuries") + "</span>" +
    '<span class="pill"><b>' + s.spanYears + "</b> " + t("span") + "</span>" +
    '<span class="pill"><b>' + s.averageScore + "</b> " + t("avg_score") + "</span>";
  document.getElementById("vitrine").innerHTML = c.selected.map(function (it) {
    return '<article class="facade"><div class="roof"></div><div class="windows">' + windows(it.condition) + "</div>" +
      '<div class="big">' + it.score + " <small>" + t("score") + "</small></div>" +
      "<h3>" + esc(it.name) + "</h3>" +
      '<div class="meta">' + esc(it.city) + " · " + it.yearBuilt + " · " + it.century + " " + t("century") + "</div>" +
      '<div class="nums">' + t("significance") + " " + it.significance + " · " + t("condition") + " " + it.condition +
      " · " + t("documentation") + " " + it.documentation + "</div>" +
      '<div class="reasons">' + it.reasons.map(function (r) { return "<span>" + esc(code("reason", r)) + "</span>"; }).join("") + "</div></article>";
  }).join("");
  var byId = {};
  c.items.forEach(function (it) { byId[it.id] = it; });
  document.getElementById("route").innerHTML = c.route.map(function (r, i) {
    var it = byId[r.itemId];
    return (i ? '<span class="arrow">→</span>' : "") +
      '<span class="stop"><b>' + r.yearBuilt + "</b> " + esc(it ? it.name : r.itemId) + "</span>";
  }).join("");
  document.getElementById("reserve").innerHTML = c.reserve.map(function (it) {
    return '<div class="row"><b>' + it.score + "</b><span>" + esc(it.name) + "</span>" +
      '<span class="meta">' + esc(it.city) + " · " + it.yearBuilt + "</span></div>";
  }).join("");
  document.getElementById("alerts").innerHTML = c.alerts.map(function (a) {
    var it = byId[a.itemId];
    return '<div class="row"><span class="sev sev-' + a.severity + '">' + esc(code("sev", a.severity)) + "</span>" +
      "<b>" + esc(it ? it.name : a.itemId) + "</b><span>" + esc(code("alert", a.type)) + " · " + a.score + "</span></div>";
  }).join("");
  document.getElementById("notes").innerHTML = s.recommendations.map(function (r) {
    return "<div>· " + esc(code("rec", r)) + "</div>";
  }).join("");
}
function curate() {
  var era = document.getElementById("era").value;
  var exhibition = {
    slots: Number(document.getElementById("slots").value),
    theme: document.getElementById("theme").value || null,
    maxPerCity: Number(document.getElementById("maxcity").value),
    maxPerType: 2
  };
  if (era === "before1800") exhibition.eraTo = 1799;
  if (era === "from1800") exhibition.eraFrom = 1800;
  fetch("/api/curate", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ items: ACERVO, exhibition: exhibition }) })
    .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || r.status); return d; }); })
    .then(render)
    .catch(function (e) { document.getElementById("notes").textContent = t("error") + e.message; });
}
document.getElementById("slots").addEventListener("input", function (e) {
  document.getElementById("slotsval").textContent = e.target.value;
});
document.getElementById("curate").addEventListener("click", curate);
var langBtns = document.querySelectorAll("[data-lang]");
for (var i = 0; i < langBtns.length; i++) {
  langBtns[i].addEventListener("click", function (e) {
    lang = e.target.getAttribute("data-lang");
    localStorage.setItem("ara1385-lang", lang);
    applyLang();
  });
}
applyLang();
curate();
</script>
</body>
</html>
`;
}
