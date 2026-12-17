# AUDITORÍA INTEGRAL DE PLATAFORMA EDUCATIVA — DIPLOMADO EN DISEÑO ESTRUCTURAL DE CONCRETO REFORZADO (NSR-10 / ACI 318)

**Fecha de auditoría:** 29 de noviembre de 2026  
**Equipo auditor (roles integrados):**
1. **Arquitectura Frontend y UX/UI** (Sistemas de Diseño, Accesibilidad, Interacción y Rendimiento).
2. **Diseño Instruccional de Posgrado/Diplomado** (Secuenciación algorítmica, carga cognitiva y andamiaje teórico-práctico).
3. **Ingeniería Estructural — Concreto Reforzado** (Verificación matemática, mecánica seccional y cumplimiento estricto NSR-10 Título C / ACI 318).

**Alcance inspeccionado (100 % del código fuente sin modificar archivos existentes):**
- Portal principal: [index.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/index.html) (510 líneas)
- Sistema de estilos global: [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css) (6 675 líneas)
- Núcleo interactivo compartido: [core.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/core.js) (1 381 líneas)
- 9 módulos curriculares (`modulos/modulo-01-*.html` a `modulo-09-*.html`, **39 368 líneas de HTML** totales)
- 9 motores de simulación (`assets/js/sim-modulo-01.js` a `sim-modulo-09.js`, **10 513 líneas de JS** totales)

---

## 1. RESUMEN EJECUTIVO: LOS 5 PROBLEMAS MÁS CRÍTICOS

La plataforma posee un **altísimo valor académico potencial** (riqueza gráfica en Canvas/SVG, diccionarios de variables, modo dual Estudio/Clase Magistral y cobertura integral de la NSR-10). Sin embargo, el crecimiento iterativo módulo a módulo dejó **cinco fracturas estructurales críticas** que explican con exactitud por qué los estudiantes perciben los temas "revueltos", pierden el hilo del "paso a paso" y sufren fallos de interacción:

### 1.1. Ausencia o entierro del "Algoritmo Maestro de Diseño" y mezcla de capas cognitivas ("Temas Revueltos")
En una cátedra de nivel Diplomado, el estudiante necesita distinguir visual y secuencialmente cuatro capas: **(A) Fundamento físico**, **(B) Requisitos normativos NSR-10**, **(C) Receta/Algoritmo secuencial de diseño paso a paso** y **(D) Aplicación en simulador y ejemplos**. Actualmente:
- En **Módulos 01, 02 y 09** no existe ningún bloque formal de algoritmo paso a paso numerado antes de pasar a la práctica.
- En **Módulos 04, 05, 06, 07 y 08**, los algoritmos generales fueron incrustados como sub-`<div>` tardíos al final de secciones secundarias (p. ej., en M07 el algoritmo de zapatas aisladas y combinadas está escondido como subsección `5.3` dentro de *Vigas de Amarre*; en M05 el algoritmo global está al final de *Requisitos Sísmicos*; en M06 se mezclan en una sola sección *Método Directo 2D*, *Deflexiones 1D de Branson* y *Punzonamiento con Stud Rails*).
- En **Módulo 02**, el orden de los capítulos (*1. Vigas → 2. Viguetas → 3. Losas*) contradice la ruta física real de bajada de cargas enseñada en su propia portada (*1. Loseta → 2. Viguetas → 3. Vigas → 4. Columnas → 5. Zapatas*), exigiendo usar variables ($t$, $h_t$) aún no definidas.
- En **Módulos 01 a 08**, la sección de **Bibliografía** ocupa el primer lugar del módulo (justo debajo del Hero), empujando los objetivos de aprendizaje y el mapa metodológico fuera de la primera pantalla.

### 1.2. Errores matemáticos, normativos y ejercicios truncados/contradictorios en los Ejemplos Resueltos
La revisión línea por línea de los **60 ejemplos del curso** reveló discrepancias severas que destruyen la confianza del estudiante cuando intenta replicar los cálculos por su cuenta o contrastarlos con el simulador del propio módulo:
- **Módulo 09 (Crítico):** En **6 de los 7 ejemplos** (`sec-ejemplo-01` a `06`), **el cuerpo del desarrollo paso a paso está completamente vacío** (`<!-- Desarrollo Paso a Paso -->` sin contenido), todos están mal numerados como `EJEMPLO 8.1`–`8.7`, tienen el mismo SVG duplicado en `Figura Xa` y `Figura Xb`, y sus encabezados resumen contradicen los datos del enunciado.
- **Módulo 03 (Flexión):** El **Ejemplo 7.8** suma mal $335.53 + 115.22 = 499.74\text{ kN}\cdot\text{m}$ (el valor real es $450.75\text{ kN}\cdot\text{m} \implies \phi M_n = 405.68 < M_u = 430\text{ kN}\cdot\text{m}$: **la viga falla**, y el Simulador 3.1 reporta `NO CUMPLE` mientras el texto dice `CUMPLE ✓`). El **Ejemplo 7.9 (Escenario B)** diseña una sección **ilegal sobre-reforzada** ($\varepsilon_s = 0.00161 < \varepsilon_y$, prohibida por `NSR-10 C.10.3.5`). El **Ejemplo 7.10** resuelve como Viga T Caso 2 ($a > h_f$) una viga que en realidad es **Caso 1** ($a = 96.35\text{ mm} \le h_f = 100\text{ mm}$).
- **Módulo 02 (Predimensionamiento):** El **Ejemplo 7.5** (integrador) usa el divisor de losas macizas ($L/16$) para viguetas (debía ser $L/12$ según `Tabla CR.9.5`), usa `0.80` en vez de `0.75` (`Ec. C.10-2`) en columnas con estribos, escribe dos fórmulas algebraicamente erróneas para $d_{\text{1D}}$ y $d_{\text{punz}}$, y contradice sus dimensiones ($B=2.50\text{ m}$ en texto vs. $B=2.40\text{ m}$ en SVG).
- **Módulo 04, 06 y 07:** En M04, **6 de 9 ejemplos** tienen cabeceras con datos distintos al desarrollo y el **Ejemplo 7.6** aplica límites de columnas ($6d_b, 150\text{ mm}$) a vigas DES; en M06 el **Ejemplo 7.5** olvida actualizar el peso propio al subir $h$ de $500$ a $650\text{ mm}$ (con el peso real **no cumple deflexión**), el **Ejemplo 7.6** adopta $h=13\text{ cm} < h_{\min}=14\text{ cm}$ (`Ec. C.9-13`) y el **Ejemplo 7.7** olvida la `Ec. C.11-32` fuera del ábaco sobrestimando $\phi V_c$ en $+855\text{ kN}$; en M07 el **Ejemplo 7.4** sobreestima en $+33.2\%$ el momento de la viga de enlace ($R_{u1}\cdot e$) y el **Ejemplo 7.7** ($h=60\text{ cm}$) **falla por punzonamiento** ($\text{D/C}=1.43$) mientras el texto dice `OK` (en `sim-modulo-07.js` fue cambiado silenciosamente a $h=80\text{ cm}$).
- **Módulo 01:** Carece por completo de ejemplos resueltos (**0 ejercicios**), pese a enseñar fórmulas cuantitativas de confiabilidad $\beta$, periodo de retorno $T_R$, ASD y LRFD.

### 1.3. Tres arquitecturas Frontend distintas coexistiendo y clases/variables CSS huérfanas
El repositorio refleja tres generaciones distintas de maquetación sin consolidar:
1. **Generación A (M01–M02):** Usa `.workspace-layout` + `.lesson-section` (tarjetas blancas delimitadas) + `.simulator-box`.
2. **Generación B (M03–M08):** Mezcla `.lesson-section` (solo en bibliografía) con `.content-section` (sin fondo ni borde en [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L3699)), e introduce en **M07 y M08** clases que **no existen en `styles.css`**: `.cards-grid-2`, `.cards-grid-3` (haciendo que las grillas de 2 y 3 columnas colapsen a 1 sola columna vertical), `.math-card.normative-amber`, `var(--text-body)`, `.sim-box` y `.chapter-title-box`.
3. **Generación C / Antigua (M09):** Usa `.main-layout` + `.content-area` + `data-slide`, carece de portada `.hero-banner`, carece de modal de Variables, carece de barra `quick-jump`, y su botón de Modo Oscuro (`#theme-toggle`) está **100 % inoperante**.

### 1.4. Colisiones JavaScript, controles rotos y desconexión entre Simuladores y Teoría
- **Botones rotos en producción:** Menú hamburguesa móvil `#btn-sidebar-toggle` muerto en **M04 y M05**; los **9 botones Quick-Jump** de ejemplos muertos en **M04** (`ej-4-X` vs `ej-7-X`); botón `"Revelar Todos los Pasos"` muerto en los **5 ejemplos de M02**; botón `"Desplegar Todos"` truncado a 7 de 10 ejemplos en **M03**; botón de **Modo Oscuro** muerto en **M09**; enlaces del TOC muertos en **Modo Presentación** en **M01, M02 y M03**.
- **Sobrescritura de `core.js`:** `sim-modulo-02.js` y `sim-modulo-03.js` redefinen `window.toggleExampleStep` y `window.toggleAllExamples`, pisando las funciones centralizadas de [core.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/core.js#L777-L1065).
- **Bugs normativos en simuladores:** En `sim-modulo-09.js` (`L173`), la condición $V_c = 0$ de la **viga** DES se evalúa erróneamente con la carga axial de la **columna** (`Pu_col`), activando falsamente $V_c > 0$ en la rótula plástica; en `sim-modulo-06.js` (`L282, L315`) el tacómetro marca **FALLA (ROJO)** mientras el badge principal dice **`✅ LOSA CUMPLE`**; en `sim-modulo-05.js` el modo columna circular sigue calculando área y acero de sección rectangular; y `sim-modulo-05..09.js` carecen de escalado HiDPI (`devicePixelRatio`) y `resize`.

### 1.5. Corrupción tipográfica en ecuaciones KaTeX y ruptura visual en Modo Oscuro / Sticky / Impresión
- **31 líneas con fórmulas KaTeX corrompidas por caracteres de control ASCII** en **M01, M02 y M04** (`\alpha` → `0x07 + lpha`, `\beta` → `0x08 + eta`, `\rho` → salto de línea `\r + ho_`, `\text` y `\times` → `TAB + ext` / `imes`), mostrando símbolos rotos en el Diccionario de Variables y pies de figura.
- **Barra `.quick-jump-container` tapada por la Topbar en escritorio:** En [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L5633-L5635) tiene `position: sticky; top: 12px; z-index: 40` debajo de `.topbar` (`height: 60px; z-index: 1000`), quedando 48 px oculta detrás del encabezado al hacer scroll en desktop.
- **Modo Oscuro e Impresión PDF rotos:** Más de 2 500 atributos `style="..."` inline con colores claros fijos (`#FFFFFF`, `#F8FAFC`, `#0F172A`), franjas blancas en `.rebar-table` y `.pm-point-card` en modo oscuro, y **0 reglas `@media print`** pese a ofrecer botones `"🖨️ PDF / Imprimir"` en M06, M07 y M08.

---

## 2. AUDITORÍA TRANSVERSAL (UX/UI, SISTEMA DE DISEÑO Y COMPORTAMIENTO)

### 2.1. Matriz Comparativa de Consistencia Técnica entre Páginas

| Archivo | Líneas | Layout Raíz | Clase Sección | Patrón Ejemplos | Topbar Controles | Quick-Jump | Footer Nav | `redrawAllSimulators` | HiDPI + Resize |
|---|---:|---|---|---|---|---|---|---|---|
| [index.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/index.html) | 510 | `.hub-container` | `.lesson-section` (2) | N/A | Iniciar M1, Láser, Clase, Tema (SVGs) | No | Sí (institucional) | N/A | N/A |
| [modulo-01](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-01-introduccion.html) | 2 155 | `.workspace-layout` | `.lesson-section` (14) | **0 ejemplos** | Portal, Láser, Clase, Vars, Tema | No | Solo link a M02 | Sí | Sí |
| [modulo-02](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-02-predimensionamiento.html) | 4 520 | `.workspace-layout` | `.lesson-section` (11) | `sol-box` + `calc-step` (sin macro) | Portal, Láser, Clase, Vars, Tema | No | Solo link M01/M03 | Sí *(pisa `core.js`)* | Sí |
| [modulo-03](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-03-flexion-vigas.html) | 7 369 | `.workspace-layout` | 1 `lesson` + 9 `content` | `macro` + `sol-box` + `calc-step` (10) | Portal, Láser, Clase, Vars, Tema | Sí | Tarjeta nav | **NO** *(pisa `core.js`)* | Sí |
| [modulo-04](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-04-cortante-vigas.html) | 5 671 | `.workspace-layout` | 1 `lesson` + 8 `content` | `macro` + `sol-box` + `calc-step` (9) | Portal, Láser, Clase, Vars, Tema *(menú móvil roto)* | **Sí (9 rotos)** | Tarjeta nav | Sí | Sí |
| [modulo-05](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-05-columnas.html) | 5 423 | `.workspace-layout` | 1 `lesson` + 9 `content` | `macro` + `sol-box` + `calc-step` (7) | Portal, Láser, Clase, Vars, Tema *(menú móvil roto)* | Sí | Tarjeta nav | Sí | **NO** |
| [modulo-06](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-06-losas.html) | 3 814 | `.workspace-layout` | 1 `lesson` + 8 `content` | `macro` + `sol-box` + `calc-step` (7) | + Botón `🖨️ PDF` | Sí | Tarjeta nav | Sí | **NO** |
| [modulo-07](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-07-cimentaciones.html) | 4 500 | `.workspace-layout` | 1 `lesson` + 8 `content` | `macro` + `sol-box` + `calc-step` (8) | + Botón `🖨️ Imprimir` | Sí | Tarjeta nav | Sí | **NO** |
| [modulo-08](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-08-despiece.html) | 3 683 | `.workspace-layout` | 1 `lesson` + 10 `content` | `macro` + `sol-box` + `calc-step` (7) | + Botón `🖨️ Imprimir` | Sí | Tarjeta nav | Sí | **NO** |
| [modulo-09](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-09-sismico.html) | 2 233 | **`.main-layout`** | 8 `content` (`data-slide`) | `macro` (6 vacíos!) + `ex-step` (1) | Orden distinto, **Tema roto**, **sin Vars** | **NO** | `.module-nav-footer` | **NO** | **NO** |

### 2.2. Auditoría de `assets/css/styles.css` (Deuda Técnica y Sistema de Diseño)
1. **Variables CSS indefinidas (usadas en reglas o HTML pero inexistentes en `:root`):**
   - `--transition`: invocada en [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L2597), `L4054`, `L4071`, `L5956`, `L5997`, `L6101`, `L6176` (anula las transiciones declaradas).
   - `--primary-hover`: invocada en `.btn-accent:hover` ([styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L3931)), dejando el botón sin color de fondo en hover.
   - `--bg-base`: invocada en `.diagram-modal-body` ([styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L6116)), dejando el fondo transparente.
   - `--border-subtle`: invocada en [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L6139), `L6235`, `L6317`, `L6326`.
   - `--text-body` y `--accent`: invocadas decenas de veces en `style="..."` inline de **M07, M08 y M09**, sin existir en `:root`.
2. **Clases huérfanas en HTML sin definición en `styles.css`:**
   - `.cards-grid-2` y `.cards-grid-3` (usadas extensivamente en M07 y M08 en lugar de `.grid-2` y `.grid-3`), provocando que decenas de bloques comparativos se apilen en una sola columna estrecha o ancha al 100 %.
   - `.math-card.normative-amber` (15 ocurrencias en M07; `styles.css` define `.normative-orange` en `L1277`).
   - `.chapter-num`, `.chapter-title-box`, `.chapter-kicker`, `.chapter-title`, `.sim-box`, `.sim-box-header`, `.norm-pill`, `.status-pill`, `.control-value` en M07–M08.
3. **Duplicación de componentes y guerra de especificidad (`> 160` declaraciones `!important`):**
   - Coexisten pares duplicados para el mismo propósito: `.workspace-layout` vs `.main-layout`; `.main-content` vs `.content-area`; `.lesson-section` vs `.content-section`; `.tech-card` vs `.card-tech` vs `.concept-card`; `.math-card` vs `.math-box`; `.tech-table` vs `.data-table` vs `.table-bordered`; `.simulator-box` vs `.simulator-card`; `.kpi-card` vs `.sim-metric-card` vs `.metric-box` vs `.res-card`; `.presentation-HUD` (`L2296`) vs `.presentation-hud` (`L4266`).
   - `.book-card` y `.book-cover-wrap` están definidos dos veces con estilos contradictorios ([styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L1467-L1631)), donde la segunda definición pisa el fondo claro con un gradiente oscuro `#0F172A -> #1E293B`.
   - `.tech-table th` ([styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L1980-L1985)) declara `background: var(--bg-header); color: #FFFFFF;` mientras en `:root` (`L16`) `--bg-header` es `#FFFFFF` (**texto blanco sobre fondo blanco en Modo Claro**).
4. **Colisión Sticky de `.quick-jump-container` en Desktop:**
   - En [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css#L5633-L5635), `.quick-jump-container` fija `position: sticky; top: 12px; z-index: 40;`, quedando oculta detrás de `.topbar` (`height: 60px; z-index: 1000`). Solo en `@media (max-width: 768px)` (`L2974`) se corrigió a `top: 66px`. Debe ser `top: calc(var(--topbar-height) + 8px)`.
5. **Fallos de Modo Oscuro en reglas globales:**
   - `.rebar-table tr:nth-child(even) td` (`L6336`) aplica `background: rgba(248, 250, 252, 0.6)` sin variante `[data-theme="dark"]`, dejando texto claro sobre fondo blanco en M03.
   - `.pm-point-card`, `.pm-point-card-header` y `.pm-point-card-footer` (`L6600–6663`) fijan `#FFFFFF` y `#F8FAFC` sin variante oscura para fondo/texto en el Atlas de 8 puntos de M05.
6. **Ausencia total de `@media print`:**
   - Pese a incluir botón de impresión/PDF en M06, M07 y M08, `styles.css` tiene **0 reglas `@media print`**. Al imprimir, aparecen cortados el sidebar fijo, la topbar, los botones interactivos, los canvas oscuros y los ejercicios cerrados con `display: none`.

### 2.3. Auditoría de `assets/js/core.js` y Arquitectura de Interacción
1. **Acoplamiento rígido de Modales por Módulo (`L415–456`, `L1080–1347`):**
   - `core.js` codifica manualmente 7 funciones casi idénticas (`openLoadPathModal`, `openFlexureModal`, `openShearModal`, `openColumnsModal`, `openSlabsModal`, `openFoundationsModal`, `openDetailingModal`) y 7 `if` en el manejador de `Escape` y backdrop, dejando por fuera a M01 y M09. Todo esto debe reemplazarse por una única función genérica `openDiagramModal(modalId)` / `closeActiveModal()`.
2. **Bug del Botón Hamburguesa `#btn-sidebar-toggle` (`L93–112`):**
   - `core.js` solo enlaza el evento `click` si `#btn-sidebar-toggle` **no** existe previamente en el HTML (`if (brand && !document.getElementById('btn-sidebar-toggle'))`). En **M04 y M05**, el `<button id="btn-sidebar-toggle">` fue puesto en el HTML estático sin `onclick="toggleSidebar()"`, quedando completamente muerto en tablets y móviles (`<= 1120px`).
3. **Bug de Topbar en Móvil al activar/salir de Modo Clase Magistral (`L215–217`):**
   - `togglePresentationMode()` sobrescribe `btn.innerHTML` con `'<span>🖥️</span> Modo Clase Magistral (P)'` sin envolver el texto en `<span class="btn-label">`. En pantallas `<= 768px`, la regla CSS `.btn-control .btn-label { display: none; }` (`L2891`) deja de ocultar el texto y desborda la barra superior.
4. **Cuatro sistemas incompatibles de Acordeones de Ejemplos y Fricción de 3 Clics:**
   - En M03–M08 el estudiante enfrenta **triple anidación cerrada**: (1) abrir `.example-macro-card` → (2) abrir `.example-solution-box` (`Mostrar Solución Detallada`) → (3) abrir uno por uno cada `.calc-step-card` (`Paso 1` a `Paso 5`). En M03, M04 y M05 ni siquiera existe el botón interno `toggleAllExampleSteps` para abrir los 5 pasos de golpe.
   - Además, `sim-modulo-02.js` (`L1184–1198`) y `sim-modulo-03.js` (`L1070–1084, L1176–1181`) sobrescriben las funciones globales de `core.js`, rompiendo `"Revelar Todos los Pasos"` en M02 y dejando inoperante `"Desplegar Todos"` para los Ejemplos 7.8, 7.9 y 7.10 en M03.
5. **Fragilidad del Modo Presentación (`initSlidesList`, `L189–203`):**
   - `slides` agrupa `.lesson-section` y `.content-section` completas. En M03–M09, secciones de **900 a 3 500 líneas** (p. ej. los 10 ejemplos completos o los 2 simuladores juntos) se convierten en una sola "lámina", desvirtuando el formato 16:9 de clase magistral.
   - En M01 y M02, los enlaces del TOC apuntan a `<div class="chapter-divider" id="...">` o a sub-`<div>` internos que no pertenecen a `slides[]`, por lo que hacer clic en el TOC en Modo Presentación falla silenciosamente (`idx === -1`).
6. **Duplicación de IDs en `<defs>` de SVG y pérdida de flechas/gradientes:**
   - En **M02, M03, M04 y M05**, el SVG de portada fue copiado dentro del modal docente manteniendo exactamente los mismos `id="..."` en `<linearGradient>`, `<filter>` y `<marker>`. En **M06**, las Figuras 6.1 y 6.4 referencian `url(#m6-arrow-*)` definidos únicamente en `#portada-mod06`. Cuando `#portada-mod06` pasa a `display: none` en Modo Presentación o cuando una figura se clona en el Lightbox (`core.js` `L646`), **desaparecen las puntas de flecha y sombras**.
7. **Inconsistencia de Versionado de Caché (`?v=`):**
   - `index.html`, M01–M04 usan `?v=20261112` (y `sim` con `?v=20261107`); M05–M08 usan `?v=20261120`; M09 no usa parámetro `?v=`.

---

## 3. DIAGNÓSTICO MÓDULO POR MÓDULO

### Portal Principal — `index.html`
- **Estado actual:** Limpio, sin estilos/scripts inline complejos, buena presentación curricular de los 9 módulos y bibliografía base.
- **Hallazgos puntuales:**
  1. `core.js` (`L762`) inicializa un buscador `#module-search` (`initModuleFilter`), pero en [index.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/index.html) no se incluyó el `<input id="module-search">`.
  2. El contador estático del HUD (`L502`) dice `Lámina 1 / 5`, cuando `index.html` tiene solo **3** láminas (`hero-banner`, `modulos-curso`, `bibliografia-oficial`).
  3. En la grilla de bibliografía `.grid-4` (`L381–436`) hay **5 libros** en una grilla de 4 columnas, dejando 1 libro huérfano en la segunda fila, y el estilo duplicado `.book-cover-wrap` en `styles.css` fuerza un fondo oscuro en modo claro.
  4. No muestra ruta visual sugerida de prelación entre módulos ni progreso de lectura guardado en `localStorage`.

---

### Módulo 01 — Introducción, Normatividad y Filosofías de Diseño
**Archivos:** [modulo-01-introduccion.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-01-introduccion.html) (2 155 líneas) | [sim-modulo-01.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-01.js) (747 líneas)

#### A. Organización interna y "temas revueltos"
- **Mapa de secciones:** Portada (`L147`), Bibliografía (`L194`, fuera del TOC), Cap. 01 Conceptos (`1.1` Generalidades `L319`, `1.2` Cinco Consideraciones `L402–842` con 5 sub-`div`, `1.3` Restricciones `L845`, `1.4` Dos Milagros `L899`), Cap. 02 Normatividad (`2.1` Evolución `L976`, `2.2` Procedimiento/Memorias `L1056`), Cap. 03 Filosofías (`3.1` Probabilidad `L1155`, `3.2` ASD `L1216`, `3.3` LRFD/Whitney `L1292`, `3.4` Estados Límites `L1396`, `3.5` Desempeño + Simulador Vision 2000 incrustado `L1444–1625`), Cap. 04 Simuladores (`Sim 1` Probabilidad `L1639`, `Sim 2` ASD vs LRFD `L1761`, ambos fuera del TOC).
- **Dónde se revuelven los temas:**
  - En `1.2.3` (`L673–685`) introduce una ecuación especializada de fatiga en puentes con badge erróneo **`NSR-10 C.10.6`** (en NSR-10 `C.10.6` regula separación de barras por fisuración, **no fatiga**).
  - En `3.2` y `3.3` descarga las fórmulas algebraicas completas de sección transformada ($k, j$) y bloque de Whitney ($\beta_1, \phi(\varepsilon_t), M_n$) propias del Módulo 03 sin contexto de equilibrio seccional.
  - El Simulador 3 (Matriz SEAOC Vision 2000, `L1526–1597`) está incrustado dentro de la teoría `3.5`, mientras que los Simuladores 1 y 2 están en el Cap. 04 sin enlaces individuales en el TOC.
- **Bugs técnicos y KaTeX:**
  - **10 líneas con KaTeX roto por secuencias `\a`, `\b`, `\t`:** `L215` (`lpha_c pprox lpha_s`), `L949` (`TAB + ext{pH}`), y en `#modal-variables` `L2020–2021`, `L2057–2058`, `L2064`, `L2070`, `L2107`, `L2124–2125` (`eta`, `eta_1`, `pprox`).
  - **Modo Oscuro roto:** SVG Ciclo de Vida (`L554, L596`) con título `#0F172A` y leyenda blanca fija; Matriz Vision 2000 con celdas claras fijas y borde activo `#0F172A` invisible en dark mode (`sim-modulo-01.js` `L743`).
  - **Modo Presentación:** HUD inicia en `1 / 16` (real: 15); ítems TOC `1.2.1`–`1.2.5` y `4.0` fallan en Modo Presentación; botón HUD `📝 Ejercicios` (`L1867`) no hace nada porque no existen ejercicios.

#### B. Claridad del procedimiento "Paso a Paso"
- Presenta una lista conceptual de 8 etapas de un proyecto (`L1072–1089`), pero **carece de un procedimiento operativo paso a paso para evaluar combinaciones de carga (`NSR-10 B.2.4.2`) y contrastar verificación ASD vs. LRFD**.
- En `B.2.4.2` (`L1316–1321`) omite cargas de viento ($W$), empuje de tierras ($H$) y la reducción permitida de $1.0L$ a $0.5L$ en combos sísmicos cuando $L \le 4.80\text{ kN/m}^2$.
- En el estudio de caso *"Escultura Homenaje al Congo"* (`L769–812`, $W=27\text{ tonf}, H=5.40\text{ m}$), da todos los datos geométricos pero pierde la oportunidad pedagógica de cerrar con el equilibrio de volcamiento.

#### C. Revisión de ejemplos y simuladores
- **Ejemplos resueltos:** **0 ejemplos.** Brecha instruccional crítica: se deben añadir **3 ejemplos cortos resueltos** (1: Combinaciones mayoradas `B.2.4.2` vs servicio ASD; 2: Índice $\beta$, $P_f$ y retorno $T_R = 475\text{ años}$; 3: Comparación ASD vs LRFD en una viga).
- **Simulador 1 (`drawProbSimulator`, `sim-modulo-01.js` `L59–266`):**
  - **Error conceptual en área sombreada (`L180–190` vs `L1735`):** Sombrea la intersección visual $\int \min(f_Q, f_S)\,dx$ identificándola con `Región S - Q < 0` ($P_f$). Matemáticamente $P_f = \Phi(-\beta)$ no es el área de traslape de las dos campanas.
  - **Mezcla de medias ($\mu_Q, \mu_S$) con nominales ($Q_n, S_n$) en `L88–89`:** Evalúa $\gamma \mu_Q$ vs $\phi \mu_S$ ignorando factores de sesgo ($\lambda_Q, \lambda_S$), permitiendo estados contradictorios donde $\beta = 4.2$ aparece como `NO CUMPLE LRFD` o $\beta = 1.2$ como `CUMPLE LRFD`.
- **Simulador 2 (`drawWhitneyComparator`, `L313–706`):** Ecuaciones exactas, pero el HTML (`L1338`) usa $\varepsilon_y = 0.0020$ fijo mientras el JS (`L345`) usa $\varepsilon_{ty} = f_y/E_s$ (`0.0021`), y los KPIs estáticos iniciales del HTML (`L1828–1839`) no coinciden con el cálculo inicial del JS.

---

### Módulo 02 — Predimensionamiento de Elementos Estructurales
**Archivos:** [modulo-02-predimensionamiento.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-02-predimensionamiento.html) (4 520 líneas) | [sim-modulo-02.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-02.js) (1 209 líneas)

#### A. Organización interna y "temas revueltos"
- **Secuencia invertida respecto a la física:** La portada (`L380`) enseña la ruta gravitacional *Loseta → Viguetas → Vigas → Columnas → Zapatas*, pero las secciones están ordenadas *1. Vigas (`L520`) → 2. Viguetas (`L732`) → 3. Losas (`L911`) → 4. Columnas (`L1053`) → 5. Zapatas (`L1305`)*, obligando a usar $t$ y $h_t$ antes de definirlos.
- **Tres contradicciones normativas internas en el mismo archivo:**
  1. **Esbeltez de nervios (`C.8.13.2`):** En `L886` escribe correctamente $h_w \le 5 b_w$; en `#modal-variables` (`L3914`) escribe `$h_t \le 5 b_w$`; y en `#modal-diagrama-transferencia` (`L4458`) escribe **`$h_t \le 3.5 b_w$`** (norma antigua derogada).
  2. **Área mínima de columnas `DMI`:** La tabla (`L1274`) y el JS (`L811`) exigen $A_g \ge 600\text{ cm}^2$, mientras el `<select>` del Simulador 6.2 (`L1651`) dice `DMI (b ≥ 20 cm, Ag ≥ 400 cm²)`.
  3. **Fórmulas de zapata:** La Sección 5.1 (`L1428, L1444`) enseña unas ecuaciones para $d_{\text{1D}}$ y $d_{\text{punz}}$ y el Ejemplo 7.5 (`L3528–3529`) usa otras distintas y erróneas.
- **Bugs técnicos y KaTeX:**
  - **Botón `"Revelar Todos los Pasos"` ROTO en los 5 ejemplos:** Invoca `toggleAllSteps` (`sim-modulo-02.js` `L1190`), que quita `.step-collapsed` pero **no abre `.solution-body` (`display: none`)**.
  - **TOC muerto en Modo Presentación:** Todos los `id` de secciones `1.0` a `6.0` fueron puestos en `<div class="chapter-divider">` en vez de `<section class="lesson-section">`.
  - **KaTeX roto (9 líneas):** `#modal-variables` `L3968–3975`, `L4018–4023` (`eta`, `lpha`), **`L4035–4038`** (`\rho_g` partido con salto de línea literal en `ho_g`), y `L4437` (`TAB + ext`).
  - **IDs SVG duplicados** entre portada y `#modal-diagrama-transferencia` (`3d-columnas`, `grad-col-front`, `card-shadow`, etc.).

#### B. Claridad del procedimiento "Paso a Paso"
- Ninguno de los 5 elementos cierra con una tarjeta de **"Algoritmo Secuencial de Predimensionamiento"**.
- **Brechas instruccionales:** (1) No explica con esquema en planta cómo trazar mediatrices de **áreas aferentes** (central, borde, esquina) antes de exigirlas en columnas; (2) no diferencia capacidad portante **neta vs. bruta** del suelo (por eso Ej. 7.3 usa $0\%$ de peso propio de zapata y Ej. 7.5 suma $+8\%$ sin justificar el cambio); (3) en punzonamiento (`L1444`) omite las ecuaciones `C.11-31` ($\beta_c$) y `C.11-32` ($\alpha_s d / b_0$) de `NSR-10 C.11.11.2.1` y no advierte que la cuadrática directa desprecia la reacción del suelo bajo el cono crítico.

#### C. Revisión de ejemplos y simuladores
- **Ejemplo 7.1 (`#ex1-container`, `L1759–2032`, Viga Continua 3 Luces DES):** Cálculos de alturas correctos, pero en Paso 4 (`L1937`) inventa como requisito normativo `h / bw <= 2.0` (en `NSR-10 C.21.5.1.3` el límite real es $b_w \ge \min(0.3h, 250\text{ mm}) \implies h/b_w \le 3.33$).
- **Ejemplo 7.2 (`#sec-ejemplo-02`, `L2035–2224`, Entrepiso 2 Pisos):** Correcto; debe recalcar que al adoptar $h=0.40\text{ m} < 7.00/12 = 0.583\text{ m}$ bajo muros frágiles queda obligado a verificar deflexiones explícitas por Branson (`C.9.5.2`).
- **Ejemplo 7.3 (`#ex3-container`, `L2227–2774`, Columna y Zapata 5 Pisos):** En Paso 4 (`L2587`) calcula `d_punz >= 46.7 cm` e inmediatamente escribe `\implies Adoptamos d = 46.0 cm` (contradicción directa; cumple en Paso 5 solo al descontar el suelo bajo el cono, lo cual no fue explicado).
- **Ejemplo 7.4 (`#ex4-container`, `L2776–3132`, Columnas 8 Pisos DES):** Excelente rigor técnico y didáctico.
- **Ejemplo 7.5 (`#ex5-container`, `L3136–3805`, Edificio Integrador 4 Pisos) — 🚨 4 ERRORES GRAVES:**
  1. **Paso 1 (`L3389`):** Usa $L/16$ (divisor de losa maciza) para predimensionar **viguetas** con muros frágiles ($4.50/16 = 0.281 \to 0.30\text{ m}$), cuando `Tabla CR.9.5` exige **$L/12 = 0.375 \to 0.40\text{ m}$**.
  2. **Paso 4 (`L3495`):** Escribe factor `0.80` (espirales) en vez de `0.75` (`Ec. C.10-2` estribos), imprime `1183 cm²` (calculado con `0.75` pese a escribir `0.80`, que daría `1109 cm²`) y el SVG (`L3715`) dice `1000 cm²`.
  3. **Paso 5 (`L3528–3531`):** Fórmulas erróneas en $d_{\text{1D}}$ (falta factor `2` en $2q_u$ del denominador), en $d_{\text{punz}}$ (reemplaza $b_0 = 4(c+d)$ por $4c$, expresión cuya evaluación real da $0.704\text{ m}$ y no `0.358 m`) y en $h_z = d + r$ (olvida sumar diámetro de barras).
  4. **Contradicción Texto vs. SVG (`L3526/L3795` vs `L3646–3718`):** Texto y tabla dicen zapata de $2.50\times 2.50\text{ m}$ ($q = 177.3\text{ kPa}$), mientras la Figura 7.5b dibuja $B = 2.40\text{ m}$ ($q = 163.7\text{ kPa}$ mal calculado; con $2.40\text{ m}$ real daría $192.4 > 180\text{ kPa}$ y fallaría).
- **Simulador 6.1 (`sim-modulo-02.js` `L77–762`):** En modo `losa2d` (`L339–366`) usa heurísticos $L_n/33$ y $L_n/28$ en lugar de las ecuaciones normativas `C.9-12` y `C.9-13` enseñadas en el texto, pese a disponer ya del slider `sim1-ly`.
- **Simulador 6.2 (`L770–1176`):** Evalúa punzonamiento solo con `0.33√f'c` ignorando `Ec. C.11-32` ($\alpha_s = 40, 30, 20$) y el perímetro reducido de borde/esquina pese a tener el selector `sim2-ubicacion`.

---

### Módulo 03 — Diseño a Flexión de Vigas (Simple, Doble y Sección T)
**Archivos:** [modulo-03-flexion-vigas.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-03-flexion-vigas.html) (7 369 líneas) | [sim-modulo-03.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-03.js) (1 189 líneas)

#### A. Organización interna y "temas revueltos"
- **Desbalance severo de profundidad:** Flexión simple rectangular (`Secciones 1.0 a 3.1`) ocupa **2 530 líneas** exhaustivas, mientras **Vigas Doblemente Reforzadas (`Sec. 4.0`, `L3118–3237`: 120 líneas)** y **Vigas T (`Sec. 5.0`, `L3248–3346`: 99 líneas)** están comprimidas al extremo sin esquemas SVG propios de superposición ni algoritmos paso a paso.
- **Mezcla de clases contenedoras:** `sec-bibliografia-mod3` usa `.lesson-section` y el resto usa `.content-section`.
- **Bugs visuales y técnicos:**
  - **Error físico en SVG Suposición 2 (`L758–763`):** Dibuja $\varepsilon_{cu} = 0.003$ a `24 px` por debajo de la fibra extrema comprimida (`y=66` en vez de `y=42`).
  - **Tabla de barras `.rebar-table` (`L1035–1140`) ilegible en Modo Oscuro** por franjas blancas fijas en `styles.css` `L6336`.
  - **`toggleAllExamples` en `sim-modulo-03.js` (`L1176–1181`)** tiene un bucle `i <= 7`, dejando rotos los Ejemplos **7.8, 7.9 y 7.10** al pulsar `"Desplegar Todos"`.
  - **Falta `window.redrawAllSimulators`** en `sim-modulo-03.js`: al cambiar tema Claro/Oscuro los 2 canvas no se redibujan.

#### B. Claridad del procedimiento "Paso a Paso"
- **Fortaleza modelo en `Sec. 3.1` (`L2936–3106`):** Excelente par de algoritmos de 5 pasos (Diseño vs. Revisión) para viga simplemente reforzada, diferenciando con nitidez $d$ vs. $d_t$.
- **Inconsistencias y faltantes:**
  1. **Contradicción en TMN del agregado para $b_{\min}$:** `L1160` dice TMN $19\text{ mm}$ ($3/4''$), la nota `L1348` y los valores de la tabla usan TMN $25.4\text{ mm}$ ($1''$, p. ej. $4\#8 \to 31\text{ cm}$), y luego los ejemplos calculan manualmente con TMN $19\text{ mm}$ ($4\#8 \to 27.7\text{ cm}$).
  2. **Tres constantes distintas para $\rho_{0.005}/\rho_b$:** `0.6375` en `L2187` (exacta para $f_y=420$), `0.625` en `L3069` y `0.63` en `L4862`; además en `L2318` escribe `0.8167 ≈ 0.814`.
  3. **Faltan algoritmos paso a paso para Vigas Dobles (`Sec. 4.0`) y Vigas T/L (`Sec. 5.0`):** Falta deducir la ecuación cuadrática cuando $A'_s$ es elástico, el descuento de concreto desplazado $(f'_s - 0.85f'_c)A'_s$, los estribos antipandeo `NSR-10 C.7.10.5.6`, las **Vigas L de borde (`C.8.12.3`)**, el acero mínimo con patín en tracción (`C.10.5.2`) y los topes sísmicos DMO/DES ($\rho \le 0.025$, $M_n^+ \ge \frac{1}{2}M_n^-$ en `C.21.5.2`).

#### C. Revisión de ejemplos y simuladores
- **Ejemplos 7.1 a 7.6 (`L3827–5450`):** Matemáticamente correctos y con excelente progresión (1 capa diseño/revisión, avalúo de cargas, 2 capas con $d \ne d_t$, y zona de transición $\phi = 0.868$).
- **Ejemplo 7.7 (`#sec-ejemplo-07`, `L5455–5711`, Diseño Doble Refuerzo) — ⚠️ Omisión en Paso 5:** Diseña para $\varepsilon_t = 0.005$ ($\phi = 0.90$), coloca $8\text{ No. 9} + 3\text{ No. 8}$, pero en Paso 5 (`L5642`) **no recalcula $c$, $\varepsilon_t$ ni $\phi$ con el acero real**. Con el acero colocado, $c$ baja a $215.3\text{ mm}$, $\varepsilon_t = 0.00447 < 0.005$ (**entra en transición con $\phi \approx 0.855$**) y $\rho = 0.0289 > 0.025$ (viola límite sísmico).
- **Ejemplo 7.8 (`#sec-ejemplo-08`, `L5716–5962`, Revisión Doble Refuerzo Elástico) — 🚨 ERROR ARITMÉTICO QUE INVIERTE EL DICTAMEN:** En `L5901` escribe $335.53 + 115.22 \approx \mathbf{499.74\text{ kN}\cdot\text{m}} \implies \phi M_n = 449.77 \ge 430\text{ kN}\cdot\text{m}$ (`CUMPLE ✓`). La suma real es **$450.75\text{ kN}\cdot\text{m} \implies \phi M_n = \mathbf{405.68\text{ kN}\cdot\text{m} < 430\text{ kN}\cdot\text{m}}$ (`¡NO CUMPLE!`)**, razón por la cual contradice al Simulador 3.1 (`403.7 kN·m`).
- **Ejemplo 7.9 (`#sec-ejemplo-09`, `L5967–6205`, Viga T Caso 1 vs Caso 2) — 🚨 SECCIÓN ILEGAL SOBRE-REFORZADA:** Cambia $b_{\text{ef}}$ a mitad del problema (`1500 → 750 mm`, `L6078`) y en Escenario B obtiene $a_w = 259.9\text{ mm}$ ($c = 305.8\text{ mm}$) sin verificar deformaciones: **$\varepsilon_s = 0.00161 < \varepsilon_y = 0.0021 < 0.004$** (falla frágil prohibida por `NSR-10 C.10.3.5`).
- **Ejemplo 7.10 (`#sec-ejemplo-10`, `L6210–6459`, Viga T "Caso 2") — 🚨 ERROR CONCEPTUAL:** Evalúa en Paso 2 solo las aletas $(b - b_w = 600\text{ mm})$ en vez del patín completo ($b = 900\text{ mm}$, cuyo $\phi M_{nf} = 1060.3 > 980\text{ kN}\cdot\text{m}$). La viga es **Caso 1** ($a = 96.35\text{ mm} \le h_f = 100\text{ mm}$), pero la resuelve como Caso 2 con un bloque de Whitney físicamente imposible en escalón ($100\text{ mm}$ en alas y $89.1\text{ mm}$ en el alma).
- **Simulador 3.1 (`sim-modulo-03.js` `L103–780`):** Motor numérico biseccional excelente, pero en `drawSim31Canvas` (`L664`) fija `const axisStrainX = 375;`, solapándose con la Columna 3 en pantallas estrechas; `BAR_CATALOG[11]` (`L22`) usa `10.07 cm²` vs `10.06 cm²` oficial.
- **Simulador 3.2 (`L784–1063`):** Anuncia "Vigas T y L" en comentarios, pero fija `const type = 'T'` (`L792`) sin selector para Viga L.

---

### Módulo 04 — Diseño a Cortante y Tensión Diagonal en Vigas
**Archivos:** [modulo-04-cortante-vigas.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-04-cortante-vigas.html) (5 671 líneas) | [sim-modulo-04.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-04.js) (1 689 líneas)

#### A. Organización interna y "temas revueltos"
- **Vacío teórico crítico en Cortante Sísmico $V_e$:** El TOC (`L86`) promete `"5. Ganchos 135°, Cortante Ve y CFRP"`, pero la Sección 5 (`#sec-detallamiento-sismo`, `L1560–1598`, apenas 38 líneas) **no contiene ni una sola ecuación ni explicación de cortante por capacidad $V_e$, momentos probables $M_{pr}$, zona de confinamiento $2h$ ni condición $V_c = 0$**, temas que luego exige de sorpresa en el Simulador 4.2 y en los Ejemplos 7.5 y 7.6. En cambio, mete notas superficiales de CFRP (`L1582`) y 7 variables de **Torsión** (`C.11.5`, `L5589–5653`) en el modal de variables.
- **Contradicciones conceptuales/normativas:** En portada (`L344`) y modal (`L5241`) iguala el esfuerzo principal de fisuración diagonal al módulo de rotura a flexión $f_r = 0.62\sqrt{f'_c}$ contradiciendo la Sección 1.0 (`L624`, $f'_t \approx 0.29\text{–}0.33\sqrt{f'_c}$); en `#modal-variables` (`L5623`) afirma erróneamente que la zona de confinamiento en vigas DMO es `2d` (en `NSR-10 C.21.3.3.1` es **`2h`**).
- **Bugs técnicos y KaTeX:**
  - **Botón menú móvil `#btn-sidebar-toggle` (`L31`) muerto** (sin `onclick`).
  - **Los 9 botones Quick-Jump (`L2216–2224`) están 100 % rotos:** llaman `openAndJumpToExample('ej-4-1'..'ej-4-9')` mientras los IDs reales son `ej-7-1`..`ej-7-9`.
  - **11 `<figcaption>` con KaTeX roto por `TAB` literal (`\text`, `\times`) y `\a` (`\alpha`):** `L2623`, `L2814`, `L2909`, `L3091`, `L3196`, `L3409`, `L3510`, `L3845`, `L4194`, `L4505`, `L4814` y `L5023`.
  - Figuras 4.1 (`L532`) y 4.2 (`L780`) no usan `.diagram-figure` (no reciben botón de lupa zoom).

#### B. Claridad del procedimiento "Paso a Paso"
- `#sec-algoritmos-cortante` (`L1424–1548`) presenta bien Ruta A (Diseño) y Ruta B (Revisión) para cortante gravitacional, pero **carece de Ruta C (Diseño por Capacidad Sísmica DMO/DES)**, carece de chequeo preliminar de congestión del alma ($V_s \le 0.33\sqrt{f'_c}b_w d$) y no enfatiza la regla obligatoria de **redondear espaciamientos siempre hacia abajo**.

#### C. Revisión de ejemplos y simuladores
- **Defecto transversal en 6 de los 9 ejemplos (`7.1, 7.2, 7.4, 7.5, 7.7, 7.8`):** Las cabeceras `.example-macro-header` muestran cargas, secciones y estribos de versiones anteriores que **no coinciden** con el desarrollo interno.
- **Ejemplo 7.1 (`#ej-7-1`, `L2231–2537`):** Redondea $s_{\text{req}} = 16.97\text{ cm}$ **hacia arriba** a $17\text{ cm}$ (`L2400`), quedando $\phi V_n = 133.62 < V_{u,d} = 133.72\text{ kN}$, y su despiece (`1@5 + 10@17 + 6@20 = 2.95 m`) excede la semiluz $2.94\text{ m}$.
- **Ejemplo 7.4 (`#ej-7-4`, `L3106–3417`):** En Paso 5 (`L3327`) evalúa el tramo central con $V_u(2.0^-) = 98.33\text{ kN}$ (antes del salto de la carga puntual) en vez del máximo real dentro del tramo ($|-71.67|\text{ kN}$ en $x=4.0\text{ m}$).
- **Ejemplo 7.5 (`#ej-7-5`, `L3424–3752`, DMO):** Adopta $V_e = 146.27\text{ kN} < V_{u,\text{análisis}} = 148.0\text{ kN}$ sin dejar claro desde el enunciado que $148.0\text{ kN}$ provenía del combo especial con $2E$ (`C.21.3.4.2`) y no del combo básico `C.9.2`.
- **Ejemplo 7.6 (`#ej-7-6`, `L3759–4084`, DES) — 🚨 2 ERRORES NORMATIVOS:** (1) Pretende ilustrar $V_c = 0$, pero en sus datos $V_{\text{sismo}} = 65.0 < 0.5 V_e = 80.5\text{ kN}$ (no activa `C.21.5.4.2`); (2) En `L3951` usa $s_{\max} = \min(d/4, \mathbf{6d_b}, \mathbf{150\text{ mm}})$ (fórmula de **columnas** `C.21.6.4.3`), cuando para **vigas DES** `C.21.5.3.2` es $\min(d/4, \mathbf{8d_b}, 24d_e, \mathbf{300\text{ mm}})$.
- **Ejemplo 7.7 (`L4091`) y Ejemplo 7.8 (`L4402`):** En `7.7` el SVG dice `+24.9% Vc` siendo `+17.8%`; en `7.8` el header/Fig. 7.8a dicen $f'_c=28\text{ MPa}$ mientras el cálculo usa $f'_c=24\text{ MPa}$ y escribe $N_u/(3.5A_g)$ en vez de $0.29 N_u/A_g$ (`Ec. C.11-8`).
- **Simulador 4.1 (`sim-modulo-04.js` `L339, L494`):** En modo de entrada directa (`Vu_apoyo` y `Lv0`), resta indebidamente `cApoyo` modificando los valores directos ingresados por el estudiante.
- **Simulador 4.2 (`L1392, L1470`):** Permite configurar $d > h$ (`h=40 cm, d=72 cm`) y clava `s = 5.0 cm` sin verificar $V_s \le V_{s,\max}$ ni alertar si `@ 5 cm` es insuficiente para resistir $V_e$.

---

### Módulo 05 — Diseño de Columnas (Flexocompresión Uniaxial, Biaxial y Esbeltez)
**Archivos:** [modulo-05-columnas.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-05-columnas.html) (5 423 líneas) | [sim-modulo-05.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-05.js) (1 072 líneas)

#### A. Organización interna y "temas revueltos"
- **Doble criterio contradictorio en $\phi P_{n,\max}$:** Bajo `NSR-10 C.10.3.6.1/2` (y ACI 318), el factor por excentricidad accidental es **obligatoriamente `0.85` (espirales) y `0.80` (estribos)**. Sin embargo, el módulo introduce en paralelo `0.75 / 0.80` como *"guía clásica"* (`L713, L1148, L1490`), lo deja **seleccionado por defecto** en el Simulador 5.1 (`L2464`) y resuelve la tabla principal del Ejemplo 8.2 (`L3265`) con `0.75 P0` mientras los Ejemplos 8.1 y 8.5 usan `0.80 / 0.85 P0`.
- **Mezcla de sistemas de unidades y fórmulas de $E_c$:** El Ejemplo 8.1 resuelve las Partes A y B en **MKS (`kgf/cm²`, `tonf`)** y la Parte C en **SI (`MPa`, `kN`)** con $E_c = 3900\sqrt{f'_c}$ (`L2924`), mientras el Ejemplo 8.4 (`L3975`) y el Simulador 5.2 (`L786`) usan $E_c = 4700\sqrt{f'_c}$ sin explicar `NSR-10 C.8.5.1`.
- **Algoritmos escondidos:** La subsección `6.3` (`#sec-algoritmos-columnas`, `L2222–2331`) está incrustada al final de *Requisitos Sísmicos*, lejos de las secciones de diseño uniaxial y biaxial (`Sec. 3` y `Sec. 4`).
- **Bugs técnicos y UI:**
  - **Botón hamburguesa móvil `#btn-sidebar-toggle` (`L31`) muerto** (sin `onclick`).
  - **Atlas `.pm-point-card` (`L1400–1605`, `styles.css` `L6600`) con fondo blanco fijo** en Modo Oscuro, y `#sim52-sway-controls` (`L2698`) con `#FFFBEB` inline.
  - **Canvas borroso en pantallas Retina/HiDPI:** `sim-modulo-05.js` (`L404, L882`) no escala por `devicePixelRatio` ni escucha `window.resize`.

#### B. Claridad del procedimiento "Paso a Paso"
- **Faltantes críticos:** (1) El Paso 1 de la Ruta A (`L2247`) pide "Pre-dimensionar $b \times h$", pero el módulo no entrega ecuaciones rápidas de predimensionamiento por nivel sísmico ni límites geométricos DMO (`250 mm`, `C.21.3.5.1`) vs DES (`300 mm` y $b/h \ge 0.4$, `C.21.6.1`); (2) en el Contorno de Carga PCA (`Sec. 4.0`, `L1756`) solo da un valor aislado ($\beta = 0.65 \implies \alpha = 1.61$) sin tabla/curva general de $\beta$ (y luego en Ej. 8.7 `L4829` saca $\beta = 0.57 \implies \alpha = 1.25$ sin respaldo); (3) **no incluye ningún ejemplo resuelto de confinamiento rectangular $A_{sh}$ (`Ec. C.21-7/8`), ni de Columna Fuerte–Viga Débil, ni de cortante por capacidad $V_e$ en columnas**, pese a presentarlos en la Sección 6.0.

#### C. Revisión de ejemplos y simuladores
- **Ejemplo 8.2 (`#ej-8-2`, `L3160–3685`, 8 Puntos Notables):** Excelente desarrollo algebraico, aunque usa `0.75 P0` como principal y en la sección asimétrica (`L3615`) calcula $x_{cp} = 237.23\text{ mm}$ sin llegar a calcular un par $(P_n, M_n)$ referido a $x_{cp}$.
- **Ejemplo 8.3 (`#ej-8-3`, `L3690–3941`, Biaxial 3 Métodos):** En Paso 4 (`L3865`, PCA bilineal) obtiene $M_{nx0,\text{req}} = \mathbf{496.5\text{ kN}\cdot\text{m}} > \phi M_{nx0} = \mathbf{495.0\text{ kN}\cdot\text{m}}$ ($\text{D/C} = 1.003 > 1.00$), pero escribe `496.5 ≈ 495.0` y lo aprueba sin explicar que la aproximación bilineal es conservadora frente al contorno exponencial exacto ($\text{D/C} = 0.903$).
- **Ejemplo 8.4 (`#ej-8-4`, `L3946–4209`, Esbeltez Arriostrada):** Resulta columna corta ($kl_u/r = 18.93 \le 40 \implies \delta_{ns} = 1.00$), por lo que el módulo se queda sin un ejemplo resuelto donde actúe realmente $\delta_{ns} > 1.00$.
- **Ejemplo 8.5 (`#ej-8-5`, `L4214–4464`, Columna Circular DES) — ⚠️ 3 defectos:** (1) El enunciado entrega $P_u = 6800\text{ kN}$ y **$M_u = 280\text{ kN}\cdot\text{m}$**, pero el desarrollo solo verifica $\phi P_{n,\max}$ y **jamás verifica flexocompresión con $M_u = 280\text{ kN}\cdot\text{m}$**; (2) calcula $\rho_s = 4a_s/(s D_c)$ (`L4387`) omitiendo el factor exacto $(D_c - d_s)/D_c$ enseñado en `L519`; (3) cita $s_{\max} = \min(D_c/6, 6d_b, 75\text{ mm})$ cuando en `NSR-10 C.21.6.4.3` es $\min(D/4, 6d_b, s_o)$ y `75 mm` en `C.7.10.4` es espaciamiento libre.
- **Ejemplo 8.7 (`#ej-8-7`, `L4733–4990`):** El enunciado (`L4762`) declara $\phi P_0 \approx 5045\text{ kN}$ y el Paso 1 (`L4829`) calcula $\phi P_0 = 4919.6\text{ kN}$; además discrepa de su preset en el Simulador 5.1 por usar $\alpha = 1.25$ vs $\alpha = 1.50/1.61$.
- **Simulador 5.1 (`sim-modulo-05.js` `L160–267, L581`):** (1) **Bug grave en modo Circular (`spiral`):** cambia $\phi = 0.75$ pero sigue calculando $A_g = b \cdot h$ rectangular y dibuja las barras de esquina fuera del círculo en el canvas; (2) **Bug en eje débil $\phi M_{ny0}$ (`L260`):** intercambia $b$ y $h$ manteniendo intactas las áreas `AsPrime`, `As` y `AsMid`, lo cual es físicamente falso en armados asimétricos o de 6 barras.
- **Simulador 5.2 (`L824–835`):** En modo traslacional `"Euler Columna"`, evalúa $P_u/(0.75 P_c)$ de una columna individual y amplifica todo el momento en vez de usar $\sum P_u/(0.75\sum P_c)$ de piso sobre la fracción sísmica $M_{2s}$ (`NSR-10 C.10.10.7.4`).

---

### Módulo 06 — Diseño de Losas de Entrepiso (Macizas, Aligeradas y Dos Direcciones)
**Archivos:** [modulo-06-losas.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-06-losas.html) (3 814 líneas) | [sim-modulo-06.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-06.js) (814 líneas)

#### A. Organización interna y "temas revueltos"
- **Congestión severa en la Sección 5.0 (`#sec-dos-dir`, `L968–1224`):** Comprime y revuelve cuatro temas distintos en 256 líneas: (1) Placas planas sin vigas por Método Directo (`C.13.6`), (2) Deflexiones diferidas unidireccionales por Branson (`Sec. 5.2`, que en realidad aplica el Ejemplo 7.5 sobre una viga 1D), (3) Punzonamiento con ábacos y *stud rails* (reducido a media tarjeta sin fórmulas de diseño), y (4) Algoritmos globales `5.3` donde la Ruta B mezcla frases de flechas y punzonamiento en el mismo paso.
- **Ejemplo 7.6 huérfano de teoría:** Evalúa una losa maciza 2D sobre vigas rígidas con coeficientes elásticos (`0.059, 0.044, 0.024, 0.018`) y refuerzo torsional de esquina (`C.13.3.6`) que **no aparecen en ninguna parte del módulo**.
- **Bugs de SVG y Canvas:** Figuras 6.1 (`L459`) y 6.4 (`L940`) pierden sus puntas de flecha `url(#m6-arrow-*)` en Modo Presentación y en el Lightbox porque `<defs>` solo existe en `#portada-mod06`. Canvas de `sim-modulo-06.js` sin HiDPI ni `resize`.

#### B. Claridad del procedimiento "Paso a Paso"
- Faltan ecuaciones operativas de: (1) **longitud de macizado (ensanche de nervio)** en viguetas cuando $V_u(d) > 1.10\phi V_c$; (2) **diseño completo de ábacos (`C.13.2.5`) y *stud rails* (`C.11.11.5`)** antes del Ejemplo 7.7; (3) **transferencia de momento desbalanceado $\gamma_v M_{sc}$ (`C.11.11.7`)** en nudos de placa plana; y (4) **acero de integridad estructural (`C.13.3.8.5`)** pasando por el núcleo de columnas.

#### C. Revisión de ejemplos y simuladores
- **Ejemplo 7.3 (`#ej-7-3`, `L2070–2330`, Losa Aligerada 2 Vanos):** El enunciado declara `muros divisorios 3.00 kN/m²`, pero Paso 1 usa `Tabla C.9.5(a)` ($\ell/18.5$) en vez de `Tabla CR.9.5` ($\ell/12 = 41.7\text{ cm} > 40\text{ cm}$); omite el acero negativo en apoyo exterior monolítico ($w_u l_n^2/24$, `C.8.3.3`) y cita barra lisa `No. 2` para retracción (`L2282`).
- **Ejemplo 7.5 (`#ej-7-5`, `L2600–2863`, Deflexión por Branson) — 🚨 ERROR DE CÁLCULO EN REDISEÑO:** En Paso 5 (`L2815`), al subir la viga de $300\times 500$ a $300\times 650\text{ mm}$, **olvidó sumar el incremento de peso propio** ($\Delta w_D = +1.08\text{ kN/m}$). Con la carga real ($w_D = 13.08\text{ kN/m}$), $\Delta_{\text{después}} = \mathbf{14.83\text{ mm} > L/480 = 14.58\text{ mm}}$ (**¡NO CUMPLE!**; requiere $h \ge 660\text{ mm}$).
- **Ejemplo 7.6 (`#ej-7-6`, `L2868–3120`, Losa 2D sobre Vigas) — 🚨 INCUMPLE ESPESOR MÍNIMO NSR-10:** Usa la regla empírica antigua $P/180 = 120\text{ mm}$ (mal igualada a `Ec. C.9-13` en `L587`) y adopta $h = 130\text{ mm}$, cuando `NSR-10 Ec. C.9-13` exige **$h_{\min} = 139.7 \approx 140\text{ mm}$**.
- **Ejemplo 7.7 (`#ej-7-7`, `L3125–3383`, Punzonamiento con Ábaco y Stud Rails) — 🚨 2 ERRORES NORMATIVOS:** (1) En `L3279`, fuera del ábaco ($b_{02}=10\,760\text{ mm}, b_0/d = 56.6$), usa `0.33√f'c` obteniendo $2677\text{ kN}$ e **ignora `Ec. C.11-32`** ($0.083(\alpha_s d/b_0 + 2)\sqrt{f'_c}$), con la cual la capacidad real cae a **$1822\text{ kN}$**; (2) En `L3307`, separa los rieles de pernos $450\text{ mm} > 2d = 380\text{ mm}$, violando `NSR-10 C.11.11.5.3`.
- **Simulador 6.1 (`sim-modulo-06.js` `L268–333`):** (1) **Contradicción visual crítica:** cuando el piso `s >= 70 mm` limita `AsProv < AsGov`, el tacómetro marca **FALLA (ROJO)** mientras `#res61-status` muestra **`✅ LOSA CUMPLE`** en verde; (2) aplica el bono `1.10 * phiVc` aún cuando el nervio incumple la geometría `C.8.13`; (3) deja activos los sliders de nervios en modo `Maciza`.
- **Simulador 6.2 (`L600–648, L790`):** No valida $L \le 2D$ (`C.13.6.1.5`), omite momento desbalanceado en borde dando la falsa impresión de menor demanda de punzonamiento en borde que en interior, y su preset `ej76_vigas` no corresponde al Ejemplo 7.6.

---

### Módulo 07 — Cimentaciones Superficiales (Zapatas, Vigas de Enlace y de Amarre)
**Archivos:** [modulo-07-cimentaciones.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-07-cimentaciones.html) (4 500 líneas) | [sim-modulo-07.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-07.js) (1 118 líneas)

#### A. Organización interna y "temas revueltos"
- **Algoritmos mal ubicados:** El bloque `5.3` (`#sec-algoritmos-cimentaciones`, `L1713–1770`, sin existir `5.1` ni `5.2`) está metido al final de *Vigas de Amarre* (`Sec. 5.0`), mezclando en su "Ruta B" tres sistemas distintos (viga de enlace, zapata combinada y viga de amarre).
- **Temas sin respaldo teórico:** Los **cimientos corridos bajo muros** no tienen sección teórica pero se evalúan en Sim 7.1 y Ej. 7.8; los **pedestales** (`L1283`) solo tienen criterios cualitativos sin cuantía mínima ($0.005 A_g$) ni transición sísmica (`C.21.12.2`).
- **Clases CSS rotas en todo el módulo:** Usa `.cards-grid-2`, `.cards-grid-3`, `.math-card.normative-amber`, `var(--text-body)`, `.sim-box` y `.chapter-title-box` (inexistentes en `styles.css`). Numeración de figuras colisionada (dos `"Figura 7.2b"` distintas en `L1335` y `L2675`).

#### B. Claridad del procedimiento "Paso a Paso"
- **Faltantes normativos clave:** (1) Espesor efectivo mínimo en zapatas sobre suelo **$d_{\min} = 150\text{ mm}$ (`NSR-10 C.15.7`)**; (2) criterio uniforme para $d$ promedio en parrillas ortogonales ($h - 75 - d_b$); (3) separación máxima de barras $s_{\max} = \min(3h, 450\text{ mm})$ (`C.10.5.4`); (4) perímetro de punzonamiento de 3 lados para columnas de borde/medianeras; (5) **verificación obligatoria de longitud de desarrollo $l_d$ de la parrilla en el voladizo (`C.15.6.3`)**; y (6) separación estricta entre excentricidad en servicio ($M_s/P_s$) vs mayorada ($M_u/P_u$).

#### C. Revisión de ejemplos y simuladores
- **Ejemplo 7.1 (`#ej-7-1`, `L2182–2445`, Zapata Concéntrica):** Omite verificar $l_d$ de las barras `No. 8` en el vuelo disponible ($1100\text{ mm} < l_{d,\text{tabla}} = 1186\text{ mm}$; requiere justificar explícitamente con `Ec. C.12-1`: $l_d = 725\text{ mm}$).
- **Ejemplo 7.2 (`#ej-7-2`, `L2450–2682`, Uniaxial):** Invierte la nomenclatura del momento ($M_{ux}$ vs $M_{uy}$ respecto a Sec. 1.1, Ej. 7.3 y Sim 7.1), y **omite dimensionamiento en servicio, transferencia $\gamma_v M_u$ por punzonamiento y aplastamiento**.
- **Ejemplo 7.3 (`#ej-7-3`, `L2687–2963`, Biaxial):** Excelente y completo (modelo a seguir para el resto del módulo).
- **Ejemplo 7.4 (`#ej-7-4`, `L2968–3189`, Viga de Enlace) — 🚨 ERROR ESTÁTICO (+33.2 %):** Calcula $M_{u,\text{viga}} = R_{u1} \cdot e = 855.8\text{ kN}\cdot\text{m}$ (`L3119`, compartido con Sec. 3.0 `L1437` y Sim 7.2 `L863`). Por equilibrio real de viga con reacción distribuida $w_{u1} = 679.2\text{ kN/m}$ bajo Z1, el cortante nulo ocurre en $x_0 = 1.590\text{ m}$ con **$M_{u,\max} = -642.6\text{ kN}\cdot\text{m}$**. Además omite calcular estribos pese a que $V_u > 0.5\phi V_c$.
- **Ejemplo 7.5 (`#ej-7-5`, `L3194–3413`, Viga de Amarre DES):** El título del Paso 4 anuncia *"y Longitud de Anclaje"*, pero omite el cálculo de $l_{dh}$.
- **Ejemplo 7.6 (`#ej-7-6`, `L3418–3659`, Zapata Combinada) — 🚨 Error en viga transversal C1 (`L3604`):** C1 está al ras del lindero izquierdo, por lo que su ancho efectivo transversal es $c_1 + 0.75h = \mathbf{0.925\text{ m}}$, no $c_1 + 1.5h = 1.45\text{ m}$; omite además punzonamiento de 3 lados en C1.
- **Ejemplo 7.7 (`#ej-7-7`, `L3664–3895`, Aplastamiento y Espigos) — 🚨 FALLA OCULTA POR PUNZONAMIENTO:** Con $h = 600\text{ mm}$ ($d \approx 503\text{ mm}$) y $P_u = 3400\text{ kN}$, afirma *"punzonamiento OK"* (`L3887`), pero $V_{u1} = 3098.4\text{ kN} \gg \phi V_{c1} = 2172.8\text{ kN}$ (**$\text{D/C} = 1.43$, FALLA**). En `sim-modulo-07.js` (`L785`) el preset fue subido a `h = 80 cm` dejando el HTML en `60 cm`.
- **Simulador 7.1 (`sim-modulo-07.js` `L263–280, L696`):** Cuando hay despegue (`!inKern`), subestima cortante 1D y flexión al seguir integrando un trapecio en vez del triángulo redistribuido; fija espigos en `No. 7` y quema colores claros en el tacómetro en Modo Oscuro.
- **Simulador 7.2 (`L863, L900, L1059`):** Repite `Mu = Ru1 * e`, dibuja un diagrama de momentos lineal falso en lugar de parabólico, y **no marca falla** cuando `VuViga > phiVcViga`.

---

### Módulo 08 — Despiece de Armaduras, Longitud de Desarrollo y Anclaje (Cap. C.12)
**Archivos:** [modulo-08-despiece.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-08-despiece.html) (3 683 líneas) | [sim-modulo-08.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-08.js) (1 185 líneas)

#### A. Organización interna y "temas revueltos"
- Comparte las mismas clases CSS huérfanas de M07 (`.cards-grid-2`, `.cards-grid-3`, `var(--text-body)`, `.sim-box`, `.chapter-title-box`).
- Mezcla en una misma Sección 3.0 (`L723–842`) ganchos estándar en tracción ($l_{dh}$) con barras rectas en compresión ($l_{dc}$), y esconde los algoritmos generales en `7.3` (`#sec-algoritmos-despiece`, `L1251`, sin `7.1`/`7.2`).
- **Omisión de conexión sísmica:** No incluye la ecuación de ganchos en **nudos DES (`NSR-10 C.21.7.5`, Ec. C.21-6: $l_{dh} = \frac{f_y d_b}{5.4\lambda\sqrt{f'_c}}$)** ni el detalle de ganchos sísmicos de estribos a $135^\circ$.

#### B. Claridad del procedimiento "Paso a Paso"
- Muy buena pedagogía en reglas de corte de barras (`C.12.10.3/4/5`) y no duplicación de factores.
- **Correcciones puntuales en texto:** (1) En `L603` dice *"multiplicar por 1.5 veces los denominadores ($\to /1.4$ o $/1.1$)"* cuando matemáticamente se **dividen** los denominadores entre $1.5$ para multiplicar $l_d$ por $1.5$; (2) falta enunciar el tope $\sqrt{f'_c} \le 8.3\text{ MPa}$ (`C.12.1.2`); (3) en voladizos (`L1181` y Ej. 8.7 `L3306`) debe separarse qué exige literalmente `C.12.12.3` y qué es regla constructiva colombiana de prolongación hacia el vano interior; (4) en losas (`L1195`) falta $s_{\max} = \min(3h, 450\text{ mm})$ para acero principal (`C.7.6.5`).

#### C. Revisión de ejemplos y simuladores
- **Ejemplo 8.1 (`#ej-8-1`, `L1670–1913`):** Cálculos exactos (`Ktr = 12.62 mm`, `ld = 510 mm`), pero **no coincide con su preset en Simulador 8.1** por un bug en el JS.
- **Ejemplo 8.3 (`#ej-8-3`, `L2166–2407`, Traslapo):** El ejemplo usa la **Tabla Simplificada** (`lsB = 2.05 m`), mientras su preset `ej83_traslapo` en Simulador 8.1 calcula con la **Ecuación General C.12-1** (`1.27 m`, 78 cm de diferencia); además en `L2367` mezcla el tope de estribos DMO (`300 mm`) con `150 mm`.
- **Ejemplo 8.5 (`#ej-8-5`, `L2660–2896`, Espigos $l_{dc}$):** Aplica $\psi_c = 0.75$ (`C.12.3.3(b)`) dentro de la zapata sin dibujar ni exigir estribos cerrados `No. 4 @ <= 100 mm` **embebidos dentro del espesor de la zapata** (en obra normal sin estribos dentro de la zapata $\psi_c = 1.00 \implies l_{dc} = 507\text{ mm}, h \ge 650\text{ mm}$).
- **Ejemplos 8.2, 8.4, 8.6 y 8.7:** Matemáticamente exactos y bien estructurados.
- **Simulador 8.1 (`sim-modulo-08.js` `L144–215`) — 3 bugs normativos/código:** (1) En `Ktr`, la opción `No. 3 @ 150 mm` divide por `200` (`L145`) y `No. 4 @ 75 mm` divide por `100` (`L149`); (2) evalúa la condición de Tabla C.12.2.2 con `confTerm >= 1.5` (`L168`) en vez de los criterios geométricos reales de recubrimiento y separación libre; (3) aplica `0.75` en $l_{dc}$ con estribos `No. 3` (`L213`) cuando `C.12.3.3(b)` exige `No. 4` o mayores.
- **Simulador 8.2 (`L741, L798`):** Quema `b=300, f'c=28, fy=420` sin controles, permite `d > h` (`d=75 cm > h=35 cm`), y exige siempre `33.3%` de acero continuo incluso en apoyos continuos donde `C.12.11.2` pide `25%`.

---

### Módulo 09 — Detallamiento Sismorresistente por Niveles de Amenaza (DMI, DMO, DES)
**Archivos:** [modulo-09-sismico.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-09-sismico.html) (2 233 líneas) | [sim-modulo-09.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/sim-modulo-09.js) (743 líneas)

#### A. Organización interna y ruptura arquitectónica severa
- **Módulo sin migrar al estándar de la plataforma:** Usa `.main-layout` + `.content-area`, **no tiene portada `.hero-banner` ni `#portada-mod09`** (enlace roto en `L70` del TOC), **no tiene modal ni botón de Variables (`V`)**, **no tiene barra `quick-jump`**, **no tiene ni un solo diagrama SVG en las 7 secciones teóricas (`L138–534`)**, mete los 2 simuladores + los 7 ejemplos + la bibliografía en una única sección gigante (`#sec-laboratorio-ejemplos`, `L539–2203`), y **su botón de Modo Oscuro (`#theme-toggle`, `L52`) está completamente roto**.
- **Contradicción normativa interna (`L285` vs `L356`):** En `L285` da como fórmula única para DMO y DES en zona $2h$: $s \le \min(d/4, 8d_b, 24d_e, 300\text{ mm})$, contradiciendo su propia tabla de `L356` y las diferencias entre vigas y columnas en `C.21`.
- **Temas huérfanos en teoría:** Las **vigas de acople con diagonales (`C.21.9.7`)** aparecen en el Ejemplo 7 sin existir en la teoría; faltan columnas DMO (`C.21.3.5`), dimensiones mínimas de columnas DES (`C.21.6.1`), cortante y cuantías mínimas en muros (`C.21.9.2/4`) y control de adherencia $h_c \ge 20 d_b$ en nudos DES (`C.21.7.2.3`).

#### B. Claridad del procedimiento "Paso a Paso"
- **No existe sección de algoritmos paso a paso en todo el Módulo 09.** El estudiante carece de una hoja de ruta secuencial que integre el diseño por capacidad completo de un pórtico o sistema dual DMO vs. DES.

#### C. Revisión de ejemplos y simuladores — 🚨 ESTADO CRÍTICO INCOMPLETO
- **Ejemplos 1 a 6 (`#sec-ejemplo-01` a `#sec-ejemplo-06`, `L990–1851`):**
  1. **Mal numerados** como `EJEMPLO 8.1` a `EJEMPLO 8.6` (en vez de `9.1` a `9.6`).
  2. **LOS 6 TIENEN LA SOLUCIÓN PASO A PASO COMPLETAMENTE VACÍA** (`<!-- Desarrollo Paso a Paso -->` sin contenido en `L1076`, `L1228`, `L1373`, `L1492`, `L1637` y `L1800`).
  3. **Los 6 tienen contradicciones graves entre los datos del Header, el Enunciado y los SVGs** (además de repetir exactamente el mismo SVG como `Figura Xa` y `Figura Xb`), más errores matemáticos en `Ej. 8.3` (`3 No. 7` da $T = 609.5\text{ kN}$, no $744.5\text{ kN}$; $b_j = 450\text{ mm}$, no $375\text{ mm}$) y en `Ej. 8.6` (calcula `D/C = Vjh / Vn` omitiendo $\phi = 0.85$ de `C.9.3.4.1`).
- **Ejemplo 7 (`#sec-ejemplo-07`, `L1856–2186`, Viga de Acople Diagonal):** Único con desarrollo escrito, pero: (1) Header dice `75×30 cm, Vu=480 kN, 4#7` mientras los pasos resuelven `100×40 cm, Vu=720 kN, 6#8`; (2) cita `C.21.9.9` en vez de `C.21.9.7`; (3) **usa $\phi = 0.75$ en vez de $\phi = 0.85$ (`NSR-10 C.9.3.4(c)`)**; (4) calcula $s \le 45\text{ mm}$ y en la línea siguiente adopta `@ 75 mm` (`75 > 45 mm`); (5) repite el mismo SVG tres veces.
- **Simulador 9.1 (`sim-modulo-09.js` `L85–405`) — 🚨 3 BUGS ESTRUCTURALES GRAVES:**
  1. **Evalúa $V_c = 0$ de la VIGA usando la carga axial de la COLUMNA (`L173`):** `Pu_col * 1e3 < (Ag_col * fc) / 20`. Como la columna tiene `Pu_col = 800 kN > 283.5 kN`, el simulador **desactiva erróneamente $V_c = 0$ en plena rótula plástica de la viga DES**, reduciendo artificialmente el acero por cortante requerido de `281.7 kN` a `127.2 kN`.
  2. **Usa $1.25 f_y$ en modo DMO (`L137, L165`)** cuando `C.21.3.4.1` exige $1.00 f_y$.
  3. **Aproxima $M_{nc}$ de la columna con una recta empírica creciente sin tope (`L156`)** que ignora el aplastamiento sobre la carga balanceada $P_b$ y $f'_c$.
- **Simulador 9.2 (`L412–694`):** Permite $\gamma = 1.7$ (`int4`) con vigas angostas ($b_b < 0.75 b_c$, violando `C.21.7.4.1`), no verifica $h_c \ge 20 d_b$ (`C.21.7.2.3`), no aplica la reducción del $50\%$ en $A_{sh}$ para nudos confinados en 4 caras (`C.21.7.3.1`), omite el vector `C2` en el canvas y carece de `window.redrawAllSimulators`.

---

## 4. PROPUESTA DE "PLANTILLA ESTÁNDAR DE MÓDULO" (ARQUITECTURA ÚNICA)

Para eliminar de raíz la sensación de "temas revueltos" y estandarizar tanto el código como la experiencia didáctica del Diplomado, **los 9 módulos deberán compartir exactamente la misma arquitectura visual, semántica y pedagógica**.

### 4.1. Separación Visual por "Capas Cognitivas" (Código Semántico de Color)
Cada bloque dentro de un módulo tendrá una identidad visual inequívoca mediante componentes canónicos de `styles.css` (cero `style="..."` con colores fijos):

| Capa Cognitiva | Propósito Instruccional | Componente CSS Canónico | Acento Visual |
|---|---|---|---|
| **1. Física y Mecánica** | ¿Cómo trabaja y cómo falla el elemento? | `.tech-card.layer-theory` + `.diagram-figure` | **Azul Ingeniería** (`--primary: #1D4ED8`) |
| **2. Norma NSR-10 / ACI 318** | Límites obligatorios, cuantías, factores $\phi$, cláusulas | `.math-card.layer-norma` + `.nsr-badge` | **Ámbar Normativo** (`--amber: #D97706`) |
| **3. Algoritmo Paso a Paso** | Receta secuencial replicable (Diseño = Ruta A / Revisión = Ruta B) | `.algorithm-box` (nuevo componente numerado) | **Esmeralda Operativo** (`--emerald: #059669`) |
| **4. Alertas de Falla / Errores Típicos** | Chequeos críticos que no se pueden omitir en obra/cálculo | `.callout.callout-danger` / `.callout-warning` | **Rojo / Naranja Alerta** (`--rose: #DC2626`) |
| **5. Simulador y Ejemplos** | Experimentación paramétrica y memorias de cálculo completas | `.simulator-box` + `.example-macro-card` | **Cian / Índigo Laboratorio** (`--cyan: #0284C7`) |

### 4.2. Secuencia Pedagógica y Estructura DOM Obligatoria de Cada Módulo
Todo archivo `modulos/modulo-0X-*.html` seguirá estrictamente este esqueleto de **7 bloques macro**:

```text
<body>
  <div id="reading-progress" class="reading-progress"></div>
  <header class="topbar">
    <!-- Estandarizada en los 9 módulos: Menú (Ctrl+B) | Logo+Título | Portal | Puntero (L) | Modo Clase (P) | Variables (V) | Imprimir/PDF | Tema Claro/Oscuro -->
  </header>

  <div class="workspace-layout">
    <aside class="sidebar" id="sidebar">
      <!-- 1. TOC jerárquico sincronizado 1:1 con <section class="lesson-section" id="..."> -->
      <!-- 2. .module-switcher de los 9 módulos -->
    </aside>

    <main class="main-content">
      <!-- BLOQUE 0: PORTADA EJECUTIVA + MAPA DE NAVEGACIÓN DEL MÓDULO -->
      <section id="sec-portada" class="hero-banner">
        <!-- Título, competencias del módulo, prerrequisitos, diagrama síntesis interactivo (abre openDiagramModal) y barra rápida: [Ir al Paso a Paso] [Ir a Simuladores] [Ir a Ejemplos] -->
      </section>

      <!-- BLOQUE 1: CONTEXTO ESTRUCTURAL, HIPÓTESIS FÍSICAS Y DATOS DE ENTRADA -->
      <section id="sec-fundamentos" class="lesson-section">
        <!-- Etapa 1 y 2: Función del elemento en la ruta de cargas, modos de falla, variables de entrada y predimensionamiento -->
      </section>

      <!-- BLOQUE 2..K: FORMULACIÓN MECÁNICA Y REQUISITOS NORMATIVOS NSR-10 (1 <section class="lesson-section"> por subtema limpio) -->
      <section id="sec-tema-1" class="lesson-section"> ... </section>
      <section id="sec-tema-2" class="lesson-section"> ... </section>

      <!-- BLOQUE MAESTRO OBLIGATORIO: ALGORITMO PASO A PASO DE DISEÑO Y REVISIÓN -->
      <section id="sec-paso-a-paso" class="lesson-section algorithm-master-section">
        <!-- Etapa 3, 4 y 5: Diagrama de flujo SVG + Tarjetas numeradas Paso 1 -> Paso N (separando claramente Ruta A: Diseño, Ruta B: Revisión, Ruta C: Requisitos Sísmicos DMO/DES y Lista de Chequeo de Despiece) -->
      </section>

      <!-- BLOQUE DE LABORATORIO: SIMULADORES INTERACTIVOS -->
      <section id="sec-simuladores" class="lesson-section">
        <!-- Cada simulador en su propio .simulator-box con botones Preset sincronizados 1:1 con los Ejemplos Resueltos del módulo -->
      </section>

      <!-- BLOQUE DE PRÁCTICA GUIADA: EJEMPLOS RESUELTOS PROGRESIVOS -->
      <section id="sec-ejemplos" class="lesson-section">
        <!-- Barra .quick-jump-container (sticky top: calc(var(--topbar-height) + 8px)) + Controles [Expandir Todos / Colapsar Todos] -->
        <!-- Ejemplos numerados consistentemente M.1, M.2... (ej. 3.1, 3.2 en M03; 4.1, 4.2 en M04; 9.1, 9.2 en M09) -->
      </section>

      <!-- BLOQUE FINAL: BIBLIOGRAFÍA ESPECÍFICA + FOOTER DE NAVEGACIÓN ENTRE MÓDULOS -->
      <section id="sec-bibliografia" class="lesson-section">
        <!-- Movida al cierre del módulo para no bloquear el inicio de la clase -->
      </section>
      <footer class="module-nav-footer">
        <!-- [← Módulo Anterior] | Créditos Institucionales | [Siguiente Módulo →] -->
      </footer>
    </main>
  </div>

  <!-- HUD Flotante Único (.presentation-HUD) + Modal Pizarra Genérico + Modal Diccionario de Variables (#modal-variables) -->
</body>
```

### 4.3. Estandarización de Ejemplos Resueltos (Eliminación de la Triple Anidación)
1. **Máximo 2 niveles de interacción (en vez de 3):**
   - Al hacer clic en `.example-macro-header` (Nivel 1), se despliega directamente el **Enunciado + Esquema Inicial SVG (`Fig. M.Xa`) + Barra de Control (`[Expandir todos los pasos | Colapsar pasos | Cargar en Simulador]`) + Pasos Numerados (`Paso 1`..`Paso N`)**. Se elimina el botón intermedio redundante `.solution-master-btn` que obligaba a un clic extra sin aportar valor.
   - Cada paso dentro del ejemplo lleva una etiqueta explícita que lo vincula al **Algoritmo Maestro** (ej. `PASO 3 • Equilibrio Seccional — Ref. Algoritmo Ruta A, Paso 3`), garantizando **trazabilidad 1:1**.
2. **Nomenclatura canónica de IDs:** En el Módulo `M`, los ejemplos siempre usarán `id="macro-ej-M-1"` / `id="ej-M-1"` y títulos `Ejemplo M.1`, eliminando para siempre los cruces (`ej-4-1` vs `ej-7-1`, o `Ejemplo 8.1` dentro del Módulo 09).

### 4.4. Contrato Técnico Estándar para Todos los Simuladores (`sim-modulo-0X.js`)
Todo archivo `sim-modulo-0X.js` cumplirá un contrato común apoyado en utilidades compartidas de `core.js`:
1. **`setupHiDPICanvas(canvas)` centralizado en `core.js`:** Escalado automático por `window.devicePixelRatio` y `ResizeObserver` sobre `.canvas-wrapper` en los **9 módulos** (nítido en monitores 4K/Retina y laptops con zoom 125 %–150 %).
2. **Registro obligatorio de `window.redrawAllSimulators`:** Invocado automáticamente por `core.js` al alternar Tema Claro/Oscuro, colapsar Sidebar o entrar/salir de Modo Presentación.
3. **Prohibición de redefinir funciones de `core.js`:** Ningún `sim-modulo-0X.js` volverá a declarar `toggleExampleStep`, `toggleAllExamples` ni `openAndJumpToExample`.
4. **Validación física cruzada de entradas:** Bloqueo o ajuste automático de combinaciones geométricamente imposibles (como $d \ge h$ o $b_w > b_f$) y coherencia 100 % garantizada entre el **Tacómetro**, los **KPIs** y el **Badge global de cumplimiento (`CUMPLE / NO CUMPLE`)**.

---

## 5. PLAN DE REFACTORIZACIÓN POR FASES (HOJA DE RUTA EJECUTABLE)

Este plan está diseñado de forma modular para que puedas aprobarlo y ejecutar cada fase en sesiones limpias indicando simplemente: **`"Ejecuta la Fase X según AUDITORIA_PLATAFORMA.md"`**.

---

### FASE 1: Unificación del Sistema de Diseño y Saneamiento de CSS (`styles.css` + `index.html`)
**Objetivo:** Tener una única hoja de estilos limpia, sin variables indefinidas, con soporte impecable para Modo Claro, Modo Oscuro, Responsive y Exportación PDF (`@media print`).
- **Tareas concretas:**
  1. Definir en `:root` y `[data-theme="dark"]` de [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css) todos los tokens faltantes (`--transition`, `--primary-hover`, `--bg-base`, `--border-subtle`, `--text-body`, `--bg-table-head`) y corregir `.tech-table th` en modo claro.
  2. Unificar las clases duplicadas y mapear/absorber las clases huérfanas de M07–M09 (`.cards-grid-2` → `.grid-2`, `.cards-grid-3` → `.grid-3`, `.normative-amber`, `.sim-box`, `.chapter-title-box`, `.main-layout` → `.workspace-layout`, `.content-section` → `.lesson-section`, eliminar `.book-cover-wrap` duplicado y `.presentation-hud` muerto).
  3. Crear los estilos del nuevo componente pedagógico **`.algorithm-box`** (tarjetas de algoritmo paso a paso Ruta A / Ruta B / Ruta C y diagramas de flujo).
  4. Corregir `.quick-jump-container` (`top: calc(var(--topbar-height) + 8px)` en todos los tamaños de pantalla), `.rebar-table` en modo oscuro (`L6336`) y `.pm-point-card` en modo oscuro (`L6600`).
  5. Implementar hoja completa **`@media print`** (ocultar sidebar/topbar/HUD/botones, expandir automáticamente ejemplos y pasos al imprimir, forzar fondos blancos limpios y evitar cortes de ecuaciones/tablas a mitad de página).
  6. Pulir [index.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/index.html): añadir buscador `#module-search`, equilibrar grilla de bibliografía y corregir contador HUD (`1 / 3`).
- **Criterio de aceptación Fase 1:** Cero variables CSS indefinidas, cero texto ilegible en Modo Claro/Oscuro, sticky bar visible bajo la topbar en desktop y vista previa de impresión limpia.

---

### FASE 2: Estandarización de Comportamiento Global, Navegación y Núcleo JS (`core.js` + Shell de los 9 Módulos)
**Objetivo:** Garantizar que todos los botones, menús móviles, modales, acordeones, Modo Presentación y redibujados de Canvas funcionen idénticamente y sin bugs en los 9 módulos.
- **Tareas concretas:**
  1. Refactorizar [core.js](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/js/core.js):
     - Reemplazar las 7 funciones repetidas de modales por un controlador universal `openDiagramModal(id)` / `closeDiagramModal(id)` (con soporte para `Escape` y clic en backdrop).
     - Corregir `initCollapsibleSidebar()` para enlazar siempre `#btn-sidebar-toggle` exista o no en el HTML estático (reparando el menú móvil de **M04 y M05**).
     - Corregir `togglePresentationMode()` para conservar `<span class="btn-label">` en móvil y permitir navegación granular desde el TOC incluso hacia subsecciones o ejercicios (abriendo automáticamente la tarjeta destino).
     - Incorporar helper global `window.setupHiDPICanvas(canvas)` con `ResizeObserver` y copiar `<defs>` de SVGs al abrir el Lightbox de zoom (`openSvgLightbox`).
     - Simplificar el sistema de acordeones de ejemplos a 2 niveles limpios y eliminar las redefiniciones duplicadas de `toggleExampleStep` y `toggleAllExamples` en `sim-modulo-02.js` y `sim-modulo-03.js`.
  2. Estandarizar en los 9 archivos `modulos/modulo-01..09.html`:
     - Misma `<header class="topbar">` (reparando el botón de Tema Oscuro y agregando botón Variables e Imprimir en **M09**, y botón Imprimir en **M01–M05**).
     - Misma `<footer class="module-nav-footer">` con botones *Módulo Anterior / Siguiente Módulo* en los 9 módulos y mismo parámetro `?v=` unificado.
     - Prefijos únicos en todos los `<defs>` SVG de portadas y modales (eliminando IDs duplicados en M02, M03, M04, M05 y flechas rotas en M06).
     - Registrar `window.redrawAllSimulators` y `setupHiDPICanvas` en `sim-modulo-03.js`, `05.js`, `06.js`, `07.js`, `08.js` y `09.js`.
- **Criterio de aceptación Fase 2:** 100 % de controles interactivos operativos en desktop, tablet y móvil en los 9 módulos; cero enlaces o botones muertos; cambio de tema instantáneo en los 18+ canvas.

---

### FASE 3: Reorganización Pedagógica, Algoritmos "Paso a Paso" y Corrección Estructural/Matemática por Bloques
Para mantener máxima rigurosidad en las ecuaciones NSR-10 y no truncar archivos extensos, la Fase 3 se divide en **tres subfases ejecutables**:

#### Subfase 3A — Módulos 01, 02 y 03 (Fundamentos, Predimensionamiento y Flexión en Vigas)
1. **Módulo 01:** Reparar las 10 líneas de KaTeX corrupto (`\alpha, \beta, \approx, \text`); corregir badge `NSR-10 C.10.6` en fatiga; completar combinaciones `B.2.4.2`; reubicar Simulador Vision 2000 y Bibliografía según la Plantilla Estándar; agregar sección **Algoritmo Comparativo ASD vs. LRFD**; crear **3 ejemplos resueltos paso a paso**; corregir etiqueta de área sombreada y sesgo nominal/medio en `sim-modulo-01.js`.
2. **Módulo 02:** Reordenar capítulos siguiendo la ruta real de cargas (*1. Losas → 2. Viguetas y Riostras → 3. Vigas → 4. Columnas → 5. Zapatas*); reparar las 9 líneas de KaTeX corrupto (`\rho_g, \beta, \alpha`); unificar $h_w \le 5b_w$ (`C.8.13.2`) y área mínima `DMI`; agregar esquema de áreas aferentes y algoritmos numerados por elemento; corregir integralmente el **Ejemplo 7.5** ($L/12$ en viguetas, factor `0.75` en columnas, ecuaciones de $d_{\text{1D}}$ y $d_{\text{punz}}$, consistencia Texto vs SVG) y refinar Ejemplos 7.1 y 7.3; implementar `Ec. C.9-12/13` y `Ec. C.11-31/32` en `sim-modulo-02.js`.
3. **Módulo 03:** Aplicar Plantilla Estándar; corregir SVG Suposición 2 (`y=42`); unificar TMN del agregado en $b_{\min}$ y constante $\rho_{0.005} = 0.6375\rho_b$; ampliar **Sección 4.0 (Vigas Dobles)** y **Sección 5.0 (Vigas T y L)** con esquemas SVG y algoritmos paso a paso numerados + requisitos sísmicos `C.21.5.2`; recalcular Paso 5 de **Ej. 7.7**, corregir suma y dictamen/datos de **Ej. 7.8**, rediseñar **Ej. 7.9 Escenario B** (dúctil $\varepsilon_t \ge 0.005$) y rediseñar **Ej. 7.10** como verdadero Caso 2 ($a > h_f$); corregir `axisStrainX` y agregar modo Viga L en `sim-modulo-03.js`.

#### Subfase 3B — Módulos 04, 05 y 06 (Cortante, Columnas y Losas)
1. **Módulo 04:** Reparar los 9 botones Quick-Jump y las 11 figuras con KaTeX corrupto (`\text, \times, \alpha`); escribir completa la **Sección de Cortante Sísmico por Capacidad ($V_e$, DMO vs DES, $V_c=0$, zona $2h$)** + **Algoritmo Ruta C** (retirando relleno de Torsión del modal); corregir $2h$ en DMO y $f'_t$ vs $f_r$; sincronizar los 6 headers desactualizados de ejemplos; corregir redondeo hacia abajo en **Ej. 7.1**, tramo central en **Ej. 7.4**, combo $2E$ en **Ej. 7.5**, datos y límite de vigas DES ($8d_b, 300\text{ mm}$) en **Ej. 7.6**, y datos de **Ej. 7.7/7.8**; corregir modo carga directa en Sim 4.1 y validación $d < h$ + $V_{s,\max}$ en Sim 4.2.
2. **Módulo 05:** Unificar el tope normativo obligatorio `0.80 / 0.85 P0` (`NSR-10 C.10.3.6`) en teoría, ejemplos y valor por defecto de Sim 5.1; unificar unidades SI (`MPa, kN`) y explicar $E_c$; reubicar algoritmos paso a paso + agregar predimensionamiento y curva/tabla de $\beta$ (PCA); ajustar **Ej. 8.3** (nota bilineal), **Ej. 8.4** (caso esbelto real $\delta_{ns} > 1.0$), **Ej. 8.5** (verificar momento $M_u = 280\text{ kN}\cdot\text{m}$ y paso de espiral) y agregar ejemplo de confinamiento rectangular $A_{sh}$ (`Ec. C.21-7/8`); corregir geometría circular real y eje débil $\phi M_{ny0}$ en `sim-modulo-05.js`.
3. **Módulo 06:** Desagregar la congestionada Sección 5.0 en tres secciones limpias (*5. Losas 2D sobre Vigas y Placas Planas C.13.6*, *6. Control de Deflexiones de Branson*, *7. Punzonamiento, Ábacos y Stud Rails*) con sus algoritmos independientes; añadir teoría de coeficientes 2D sobre vigas y longitud de macizado de viguetas; corregir `CR.9.5` y apoyo exterior en **Ej. 7.3**, peso propio actualizado en **Ej. 7.5**, espesor $h = 14\text{ cm}$ (`Ec. C.9-13`) en **Ej. 7.6**, y `Ec. C.11-32` + separación $2d$ de rieles en **Ej. 7.7**; corregir contradicción Tacómetro vs Badge y validaciones en `sim-modulo-06.js`.

#### Subfase 3C — Módulos 07, 08 y 09 (Cimentaciones, Despiece y Detallamiento Sísmico)
1. **Módulo 07:** Migrar grillas y tarjetas a clases canónicas; crear sección teórica propia para **Cimientos Corridos** y completar formulación de **Pedestales**; reubicar **Algoritmos Maestro** separando zapatas aisladas, viga de enlace, zapata combinada y viga de amarre; incorporar $d_{\min} = 150\text{ mm}$ (`C.15.7`), $s_{\max} = \min(3h, 450\text{ mm})$ y verificación de $l_d$ en voladizo; corregir estática exacta parabólica de viga de enlace en Sec. 3.0, **Ej. 7.4** y **Sim 7.2**; completar **Ej. 7.2** y **Ej. 7.5**; corregir $b_{\text{ef}} = c_1 + 0.75h$ en **Ej. 7.6**; corregir espesor $h = 80\text{ cm}$ en **Ej. 7.7** para que cumpla punzonamiento igual que su preset; corregir integración triangular con despegue en **Sim 7.1**.
2. **Módulo 08:** Migrar grillas y clases canónicas; separar Ganchos en Tracción ($l_{dh}$, incluyendo **`C.21.7.5` para nudos DES**) de Desarrollo en Compresión ($l_{dc}$); corregir redacción de denominadores en `L603` y aclarar criterio de voladizos; corregir estribos dentro de zapata o ajustar $\psi_c = 1.0$ en **Ej. 8.5**; alinear **Ej. 8.3** con Sim 8.1; corregir en `sim-modulo-08.js` los divisores de `Ktr` (`150` y `75 mm`), la condición geométrica de Tabla C.12.2.2, el requisito `#4` en $l_{dc}$ y la validación $d < h$ + `25%` continuo en Sim 8.2.
3. **Módulo 09 (Reconstrucción Integral a Estándar Diplomado):** Migrar de `.main-layout` a la Plantilla Estándar completa (agregar `.hero-banner` con Pizarra Maestra SVG interactiva, `#modal-variables`, barra `.quick-jump-container`, esquemas SVG técnicos en las 7 secciones teóricas y sección de **Algoritmo Maestro de Diseño por Capacidad DMO vs. DES**); incorporar teoría faltante de vigas de acople (`C.21.9.7`), columnas DMO (`C.21.3.5`), muros (`C.21.9.2/4`) y adherencia en nudos $h_c \ge 20 d_b$ (`C.21.7.2.3`); corregir `L285`; **renumerar a `9.1`–`9.7` y redactar completos desde cero los desarrollos paso a paso de los Ejemplos 9.1 a 9.6** eliminando todas las contradicciones Header/Enunciado/SVG, y corregir $\phi = 0.85$ (`C.9.3.4(c)`) y $s \le 45\text{ mm}$ en **Ej. 9.7**; corregir en `sim-modulo-09.js` el bug crítico de $V_c = 0$ en viga (`Nu_viga` en vez de `Pu_col`), $1.0 f_y$ en DMO, curva $P$-$M$ realista de columna y validaciones de nudo en Sim 9.2.


---
---

# AUDITORÍA FORENSE v2.0 (POST-`8a3a07c`) Y PLAN DE REMEDIACIÓN QUIRÚRGICA

**Fecha de revisión v2.0:** 16 de diciembre de 2026  
**Línea base auditada:** `HEAD = 8a3a07c` (`origin/main`)  
**Cobertura verificada:** `index.html`, `assets/css/styles.css`, `assets/js/core.js`, `modulos/modulo-01..09.html` y `assets/js/sim-modulo-01..09.js` (21 archivos de código fuente + 50 recursos gráficos).

---

## 1. RESUMEN EJECUTIVO v2.0: HALLAZGOS TRAS LA REFACTORIZACIÓN `8a3a07c`

La primera ronda (`8a3a07c`) resolvió problemas estructurales mayores (reparación de 31 fórmulas KaTeX corruptas, deduplicación de IDs SVG en M02–M04, unificación de modales en `core.js`, creación de ejemplos en M01 y M09, HiDPI en simuladores M05–M09 y corrección crítica de $V_c = 0$ en `sim-modulo-09.js`). Sin embargo, la auditoría forense v2.0 identificó **cinco frentes críticos remanentes y regresiones parciales**:

1. **Parches parciales y daño colateral en M07 y sincronización 5-en-1 incompleta (M02, M03, M04, M06, M07, M08, M09):**
   - En [modulo-07-cimentaciones.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-07-cimentaciones.html), un reemplazo amplio de `h = 60 cm` → `h = 80 cm` destinado al **Ej. 7.7** dañó colateralmente al **Ej. 7.1** (cabecera y texto dicen `h = 80 cm` mientras `d = 600 - 75 - 25.4 = 499.6 mm`) y al **Ej. 7.3** (`h = 80 cm` vs `h = 60 cm < 70 cm`). Entretanto, los pasos internos del **Ej. 7.7** siguen calculando con `h = 600 mm` / `h_disp = 500 mm`.
   - El **Ej. 7.4 (M07)** quedó con divergencia entre `sim-modulo-07.js` (`-642.6 kN·m`, `5 No. 8`) y el HTML (`-855.8 kN·m`, `7 No. 8`).
   - El **Ej. 7.6 (M07)** cambió el voladizo a `0.925 m` sin recalcular el refuerzo transversal ni corregir la `Fig. 7.6b` (`10 No. 5 @ 15 cm = 1.35 m > 0.925 m`) ni añadir punzonamiento de 3 caras en columna de borde C1.
   - En **M02 (Ej. 7.5)**, **M03 (Ej. 7.8, 7.9, 7.10)**, **M04 (6 headers + Ej. 7.1 y 7.6)**, **M06 (Ej. 7.5, 7.6, 7.7)** y **M08 (`ej85_compresion` en JS)** existen desfases entre cabecera, enunciado, pasos de cálculo, SVGs y simuladores.
2. **Clases CSS huérfanas y brechas de Modo Oscuro / Impresión en [styles.css](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/assets/css/styles.css):**
   - Pese a definirse los tokens en `:root`, siguen sin regla CSS clases activas en todo el sitio: `.status-badge`, `.status-ok`, `.status-warn`, `.status-danger` (usadas en todos los tacómetros/cabeceras M04–M08), `.quick-jump-top/title/actions/pills`, `.qj-num`, `.hero-meta-grid/item/label/value`, `.callout-note/title/body`, `.callout.success/info`, `.norm-table`, `.normative-blue/teal/purple`, `.section-num`, `.section-tag`, `.chapter-eyebrow`, `.chapter-divider-line/num`, `.diagram-box-header/caption-pill/modal-subtitle/zoom-pill/legend-item` y `.guide-grid`.
3. **40 líneas con backticks Markdown literales en HTML y problemas de orden/A11y:**
   - M01 (5), M02 (11), M03 (4), M04 (4) y M09 (16) renderizan `` `código` `` literal en pantalla en lugar de `<code>...</code>`.
   - `#sec-bibliografia-mod1..8` quedó ubicada *debajo* de la tarjeta de navegación inferior (debe quedar **antes** de la navegación inferior con badge `REF`).
   - 221 de 252 controles `<input>`/`<select>` carecen de `<label for>` o `aria-label`.
4. **Carga pesada de imágenes en Módulo 01:**
   - `assets/img/mod01/` acumula **~56.6 MB** (27 archivos > 500 KB, hasta `6.60 MB` en `image17.jpg`) y `0/50` etiquetas `<img>` usan `loading="lazy" decoding="async"`.
5. **Física/Normativa incompleta en Simuladores (`sim-modulo-01..09.js`) y Módulo 09 aún en layout antiguo:**
   - Gaps normativos en `sim-modulo-02.js` (`Ec. C.9-12/13`, `Ec. C.11-31/32` y 3/2 caras), `sim-modulo-03.js` (Viga L `C.8.12.3`), `sim-modulo-04.js` (doble resta de `cApoyo`, `d > h`), `sim-modulo-05.js` (geometría circular real en espiral, eje débil, entrepiso Euler), `sim-modulo-06.js` (controles de nervadura en maciza, `etMin` sobre `As_prov`, `L<=2D`, `dcrFlex`), `sim-modulo-07.js` (despegue triangular real `!inKern`, parábola Z1-Z2 y verificación Z2 con `100% P2`), `sim-modulo-08.js` (`ej85_compresion`, geometría `C.12.2.2`, `b/fc/fy`, `d < h`, `C.12.10.5`, `C.12.11.3`), y `sim-modulo-09.js` (interacción rectangular $P\text{-}M$, `C.21.5.3.2` + `s_req`, confinamiento `bb >= 0.75 bc`, `hc >= 20 db`, 50% $A_{sh}$).
   - [modulo-09-sismico.html](file:///g:/Mi%20unidad/IA%20Projects/HTML%20Diplomado/modulos/modulo-09-sismico.html) aún usa `.main-layout`, carece de `.hero-banner` + Pizarra Maestra + `#modal-variables` + `.quick-jump-container`, mantiene TOC `8.1–8.7`, tiene 7 cabeceras desincronizadas, 14 SVGs duplicados y el **Ej. 9.7** conserva una fracción corrupta ($\phi=0.75$ vs $0.85$ y contradicción `s ≤ 45 mm` vs `@ 75 mm`).

---

## 2. PLAN DE REMEDIACIÓN QUIRÚRGICA v2.0 (4 FASES)

1. **Fase 1 (Sistema de Diseño, Limpieza HTML, Rendimiento y A11y):** Completar todas las clases huérfanas en `styles.css` (Light/Dark/Print), extender `core.js` (2 niveles M02/M09 + `aria-label` progresivo), convertir los 40 backticks a `<code>`, mover bibliografías arriba de la navegación inferior con badge `REF`, agregar `loading="lazy" decoding="async"`, limpiar favicon redundante y comprimir imágenes pesadas de `assets/img/mod01/`.
2. **Fase 2 (Física y Normativa de Simuladores `sim-modulo-01..09.js`):** Corregir todos los cálculos y validaciones enlistados por archivo con verificación `node --check`.
3. **Fase 3 (Sincronización 5-en-1 en M02–M08):** Aplicar siempre la regla **Header = Enunciado = Pasos 1–5 = SVGs `Fig. Xa/Xb` = Preset JS** sin usar reemplazos globales de archivo completo.
4. **Fase 4 (Migración Integral de M09 a Plantilla Estándar):** Migrar layout, Hero + Pizarra + Modal Variables, separar Simuladores y Ejemplos, añadir Quick-Jump y SVGs teóricos/solución únicos, corregir TOC y reparar integralmente el Ej. 9.7 y las 7 cabeceras.
5. **Verificación Final:** `node --check` (10/10 JS), linter KaTeX (0 errores), escáner de clases huérfanas, backticks, IDs duplicados, anclas rotas, carga perezosa de imágenes y actualización de cache-buster `?v=`.
