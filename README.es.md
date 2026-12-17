# ARA 1385 · Curador de Ciudades Históricas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demostración de ARA 1385](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1385" width="120" align="right">

**Una vitrina de fachadas en azul piedra para el patrimonio de las
ciudades históricas.** ARA 1385 selecciona y contextualiza las
colecciones que describes: cada pieza (fachada, iglesia, plaza, puente,
casa…) recibe una puntuación de curaduría, los lugares de la exposición
se llenan respetando la diversidad por ciudad y por tipo, y el resultado
trae los motivos de cada elección, una ruta cronológica de visita, un
banco de reserva y alertas de conservación — todo en tu máquina, nada
sale de ella.

## Qué hace

- **Puntuación de curaduría (0–100)** por pieza: relevancia 45%, estado
  de conservación 25%, documentación 20%, rareza 10%, más un bono de 8
  puntos cuando la pieza coincide con el tema preferido de la exposición
  (comercio, fe, oficios, vida cívica, vivienda).
- **Selección con diversidad**: llenado voraz de los lugares de la
  vitrina con límites por ciudad y por tipo (2 de cada por defecto). Si
  los límites dejaran lugares vacíos, se relajan — y el informe lo dice.
- **Contexto de cada pieza seleccionada**: siglo, época y códigos de
  motivo como `high-significance`, `rare-survivor`, `theme-match`,
  `sole-century` (la única voz de su siglo en la vitrina).
- **Ruta cronológica** por las piezas seleccionadas, con el intervalo de
  años entre paradas, y un **banco de reserva** con las tres siguientes.
- **Alertas con severidad**: urgencia de conservación (relevante pero
  frágil), vacíos de documentación (importante pero poco investigado) y
  piezas relevantes sin marca de protección oficial.
- **Notas del curador**: conservación urgente, documentar antes de
  exponer, ampliar los siglos, incluir otra ciudad — o lista para abrir.

## Demostración (colección ficticia, determinística)

12 piezas ficticias en 4 ciudades históricas ficticias, 6 lugares en la
vitrina, tema preferido *comercio*, fecha de referencia 2026-12-17:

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

![Página de la vitrina](assets/print.png)

![Gráfico de las fachadas seleccionadas](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero
dependencias.

```bash
./bin/ara1385 demo                              # demostración sin conexión
./bin/ara1385 demo --json                       # demostración en JSON
./bin/ara1385 curate exemplo/acervo.json        # curaduría de tu colección
./bin/ara1385 curate exemplo/acervo.json --json # curaduría completa en JSON
./bin/ara1385 grafico                           # imprime assets/grafico.svg
./bin/ara1385 serve                             # vitrina en http://127.0.0.1:13850/
./bin/ara1385 --version
make check                                      # pruebas + diff del gráfico determinístico
```

El JSON de entrada es un arreglo de piezas o
`{"items":[...],"exhibition":{...}}`. Cada pieza: `id`, `name`, `city`,
`type`, `yearBuilt`, `significance`, `condition`, `documentation` (todos
0–100) y, opcionalmente, `rarity`, `themes` y `protected`. Exposición:
`slots`, `theme`, `eraFrom`, `eraTo`, `maxPerCity`, `maxPerType`,
`minCondition`. Consulta [`exemplo/acervo.json`](exemplo/acervo.json).

## API local

Servida solo en `127.0.0.1:13850`:

| Ruta | Descripción |
| --- | --- |
| `GET /` | Página-vitrina trilingüe (EN por defecto, PT, ES; preferencia guardada) |
| `GET /api/health` | `{"ok":true,"agente":"ara1385","porta":13850}` |
| `GET /api/demo` | La curaduría ficticia de demostración en JSON |
| `POST /api/curate` | Curaduría de la colección enviada en el cuerpo |

## Pruebas

```bash
node --test tests/*.test.ts   # o: make test
```

Núcleo de puntuación/selección/alertas, contrato HTTP y cobertura
trilingüe (diccionarios en/pt/es con las mismas claves, selector,
preferencia guardada y los tres README enlazados entre sí).

## Privacidad y límites honestos

Local y privado: el servidor escucha solo en `127.0.0.1`, sin red
externa, sin CDN y sin telemetría; tu colección nunca sale de tu
máquina. El curador no conoce ninguna colección real: razona solo sobre
los indicadores que aportas, y las puntuaciones son un apoyo a la
planificación, **no** sustituyen a las autoridades de patrimonio,
conservadores, arquitectos ni registros oficiales de protección. Los
números de estado y relevancia son tan honestos como el relevamiento que
los respalda.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (13xx · Cultura, Memória &
Futuro).
