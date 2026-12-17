# ARA 1385 · Curador de Cidades Históricas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demonstração do ARA 1385](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1385" width="120" align="right">

**Uma vitrine de fachadas em azul pedra para o patrimônio das cidades
históricas.** O ARA 1385 seleciona e contextualiza acervos descritos por
você: cada peça (fachada, igreja, praça, ponte, casa…) recebe uma
pontuação de curadoria, os lugares da exposição são preenchidos
respeitando a diversidade por cidade e por tipo, e o resultado traz os
motivos de cada escolha, um roteiro cronológico de visita, um banco de
reserva e alertas de conservação — tudo na sua máquina, nada sai dela.

## O que ele faz

- **Pontuação de curadoria (0–100)** por item: relevância 45%, estado de
  conservação 25%, documentação 20%, raridade 10%, mais um bônus de 8
  pontos quando a peça combina com o tema preferido da exposição
  (comércio, fé, ofícios, vida cívica, moradia).
- **Seleção com diversidade**: preenchimento guloso dos lugares da vitrine
  com limites por cidade e por tipo (padrão 2 de cada). Se os limites
  deixarem lugares vazios, eles são relaxados — e o relatório avisa.
- **Contexto de cada peça selecionada**: século, época e códigos de motivo
  como `high-significance`, `rare-survivor`, `theme-match`, `sole-century`
  (a única voz do seu século na vitrine).
- **Roteiro cronológico** pelas peças selecionadas, com o intervalo de
  anos entre paradas, e um **banco de reserva** com as três próximas.
- **Alertas com severidade**: urgência de conservação (relevante mas
  frágil), lacunas de documentação (importante mas pouco pesquisado) e
  peças relevantes sem marca de proteção oficial.
- **Notas do curador**: conservação urgente, documentar antes de expor,
  ampliar os séculos, incluir outra cidade — ou pronta para abrir.

## Demonstração (acervo fictício, determinística)

12 peças fictícias em 4 cidades históricas fictícias, 6 lugares na
vitrine, tema preferido *comércio*, data de referência 2026-12-17:

```text
$ ./bin/ara1385 demo
ARA 1385 Historic Cities Curator — demo (fictional collection) (2026-12-17)
Collection: 12 items · eligible 12 · selected 6/6 slots
Coverage: 4 cities · 4 centuries · 6 types · span 269 years
Average score 83.5/100 · average condition 68.7/100

Exhibition showcase (by score):
  F01  Blue Stone Town Hall           Pedra Azul       1784  score  93.5  [high-significance, well-documented, theme-match, sole-type]
  F09  Market Square Arcade           Alto do Sino     1856  score  85.6  [theme-match, sole-type]
  F08  Hilltop Manor House            Alto do Sino     1796  score    81  [well-preserved, well-documented, sole-type]
  F06  Stone Bridge Arch              Vila do Rio      1610  score  80.8  [high-significance, well-documented, rare-survivor, sole-century, sole-city, sole-type]
  F10  Fortress Gatehouse             Porto das Pedras 1587  score  80.4  [high-significance, well-documented, rare-survivor, sole-century, sole-city, sole-type]
  F03  Merchants' Row Facades         Pedra Azul       1831  score  79.6  [theme-match, sole-type]

Chronological route: F10 (1587) → F06 (1610) → F01 (1784) → F08 (1796) → F03 (1831) → F09 (1856)
Alerts: 7 (critical 2, high 1, medium 3, low 1)
Recommendations: urgent-conservation
```

![Página da vitrine](assets/print.png)

![Gráfico das fachadas selecionadas](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero
dependências.

```bash
./bin/ara1385 demo                              # demonstração offline
./bin/ara1385 demo --json                       # demonstração em JSON
./bin/ara1385 curate exemplo/acervo.json        # curadoria do seu acervo
./bin/ara1385 curate exemplo/acervo.json --json # curadoria completa em JSON
./bin/ara1385 grafico                           # imprime assets/grafico.svg
./bin/ara1385 serve                             # vitrine em http://127.0.0.1:13850/
./bin/ara1385 --version
make check                                      # testes + diff do gráfico determinístico
```

O JSON de entrada é um array de itens ou
`{"items":[...],"exhibition":{...}}`. Cada item: `id`, `name`, `city`,
`type`, `yearBuilt`, `significance`, `condition`, `documentation` (todos
0–100) e, opcionalmente, `rarity`, `themes` e `protected`. Exposição:
`slots`, `theme`, `eraFrom`, `eraTo`, `maxPerCity`, `maxPerType`,
`minCondition`. Veja [`exemplo/acervo.json`](exemplo/acervo.json).

## API local

Servida só em `127.0.0.1:13850`:

| Rota | Descrição |
| --- | --- |
| `GET /` | Página-vitrine trilíngue (EN padrão, PT, ES; preferência salva) |
| `GET /api/health` | `{"ok":true,"agente":"ara1385","porta":13850}` |
| `GET /api/demo` | A curadoria fictícia de demonstração em JSON |
| `POST /api/curate` | Curadoria do acervo enviado no corpo da requisição |

## Testes

```bash
node --test tests/*.test.ts   # ou: make test
```

Núcleo de pontuação/seleção/alertas, contrato HTTP e cobertura trilíngue
(dicionários en/pt/es com as mesmas chaves, seletor, preferência salva e
os três READMEs linkados entre si).

## Privacidade e limites honestos

Local e privado: o servidor escuta só em `127.0.0.1`, sem rede externa,
sem CDN e sem telemetria; seu acervo nunca sai da sua máquina. O curador
não conhece nenhum acervo real — raciocina só sobre os indicadores que
você fornece, e as pontuações são um apoio ao planejamento, **não**
substituem órgãos de patrimônio, conservadores, arquitetos nem registros
oficiais de tombamento. Os números de estado e relevância são tão
honestos quanto o levantamento por trás deles.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (13xx · Cultura, Memória &
Futuro).
