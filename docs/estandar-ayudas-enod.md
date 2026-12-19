# Estándar de ayudas de ENOD (versión 1, propuesta del 2026-12-18)

Este documento es una **propuesta** para que la apruebe la persona responsable. No cambia ninguna ayuda, vista, componente, ruta, permiso ni botón: solo define cómo deberían escribirse y revisarse las ayudas de ahora en adelante. Se apoya en dos documentos previos:

- `docs/relevamiento-ayuda-enod-2026-12-18.md` (cómo funciona hoy el sistema de ayuda), citado como **REL** y número de sección.
- `docs/auditoria-ayudas-enod-2026-12-18.md` (estado y problemas de cada ayuda), citada como **AUD** y número de sección.

Regla del usuario que ordena todo el estándar: **conservar las convenciones y el diseño actual de la app**. Por eso el estándar solo elige entre lo que **ya existe** (clases, componentes, estilos y patrones de texto) y cita archivo y línea de cada elección. Si algo no existe, el estándar no lo inventa: lo deja como decisión pendiente (sección 11).

Convenciones de este documento:

- Las rutas son relativas a la raíz del repo (`C:/laragon/www/rusoft/certificados`) y las líneas son las de la rama `testing` al 2026-12-18.
- `estilos_ayuda.css` es el archivo **fuente** `resources/css/estilos_ayuda.css`; webpack lo compila a `public/css/estilos_ayuda.css` (`webpack.mix.js:28-30`) y el layout lo carga en `resources/views/layouts/enod/master.blade.php:43`.
- **[VALIDAR]** marca algo que no se puede confirmar solo leyendo el código y necesita a una persona responsable (funcional o de sistemas).

---

## 1. Alcance y objetivo

**Objetivo.** Que cualquier ayuda de ENOD (nueva o corregida) sea exacta, entendible por alguien sin formación técnica, coherente con la pantalla real y revisable con una lista de control objetiva.

**Alcance.**

- Aplica a las páginas de ayuda de pantallas, reportes y guías que se sirven desde `routes/ayuda.php` (72 rutas, todas bajo el grupo `auth`, `routes/ayuda.php:3`; REL 1).
- Aplica a toda ayuda **nueva** y a toda ayuda que se **corrija** a partir de la auditoría (AUD 8).
- **No obliga a migrar** las ayudas que no se toquen. Las ayudas existentes siguen como están hasta que se corrijan.
- No define: cambios en permisos del sistema, cambios en el menú, ni nuevos componentes visuales. Esos puntos quedan en la sección 11.

**Quién decide.** El estándar describe cómo trabajar y qué revisar. La aprobación de cada ayuda la da una persona responsable (sección 8); ningún estado del flujo equivale a aprobación.

**Criterios de calidad que pidió el usuario** (se vuelven checklist verificable en la sección 8):

1. Exactitud funcional.
2. Lenguaje claro y cotidiano.
3. Instrucciones concretas y reproducibles.
4. Correspondencia entre permisos y contenido.
5. Consistencia visual con ENOD.
6. Ortografía y redacción correctas (con tildes).
7. Sin información técnica interna innecesaria.
8. Coherencia con la interfaz actual.

---

## 2. Estructura obligatoria de una página de ayuda

### 2.1 Base elegida

La estructura sale de dos fuentes que ya existen y se llevan bien entre sí:

- El patrón de las ayudas de **reportes**, que es el que el usuario aprobó visualmente en último término (`docs/ui-standard-v1.md:35`): hero, ¿Para qué sirve?, Cómo entrar, paso a paso, cómo leer la tabla, de dónde salen los datos, preguntas frecuentes y artículos relacionados (`resources/views/ayuda/reportes/costuras.blade.php:63-230`, `certificados.blade.php:45-156`, `partes.blade.php:56-160`).
- Los artículos Vue mejor evaluados (`gestionEquipos`, `gestionarRoles`, `guiaNoVeo`, `equipoEnInforme`; AUD 6 y 3), que aportan lo que a los reportes les falta: "Antes de empezar", "Qué cambia después de guardar", mensajes con causa y solución, y "qué hacer si no ves una opción" (`ayuda-articulo.vue:54`, `:146`, `:120`; `datos/guia-no-veo.js:31-64`).

### 2.2 Secciones en orden

Una ayuda se arma con estas secciones, **en este orden**. Cada una es un `<section class="ayuda_section"><div class="ayuda_panel"><h2>…</h2>` (patrón `certificados.blade.php:45-54`). Los títulos son los que figuran abajo, **con tildes**.

| N° | Título de la sección | Estado | Qué lleva | Antecedente existente |
|---|---|---|---|---|
| 0 | Encabezado (hero) | Obligatoria | Título de la pantalla (h1) y una bajada de 1 a 2 oraciones: qué es y para qué sirve. Si la pantalla se puede abrir, botón "Ir a la pantalla". Si la pantalla cambia según el perfil Cliente, una bajada por perfil. | `certificados.blade.php:7-21`; variante Cliente `costuras.blade.php:9-28`, `partes.blade.php:9-22` |
| 1 | ¿Para qué sirve? | Obligatoria | Lista corta (3 a 6 ítems) de lo que se puede hacer o consultar. Cada ítem empieza con un verbo. | `certificados.blade.php:45-54`, `costuras.blade.php:63-75` |
| 2 | Antes de empezar | Obligatoria si la pantalla depende de datos o accesos previos; si no depende de nada, se omite | Qué tiene que existir antes (por ejemplo "la OT con sus operadores asignados") y a qué ayuda ir para prepararlo. | `ayuda-articulo.vue:54`, `datos/equipos.js:22-25`; `intro_simple.blade.php:37` ("Antes de seguir") |
| 3 | Cómo entrar y quién puede verlo | Obligatoria | Camino exacto por el menú lateral (copiado textual del menú) y, en palabras comunes, qué perfil de usuario ve la pantalla. Sin nombres internos de permisos (sección 6). | `certificados.blade.php:56-65`, `costuras.blade.php:80-89` |
| 4 | Cómo usarlo paso a paso | Obligatoria | Pasos numerados (h3 `1. …`, `2. …`), una acción por paso, con el resultado esperado ("vas a ver…"). La demo (sección 7) va dentro del paso que ilustra. | `certificados.blade.php:67-85`, `costuras.blade.php:94-132` |
| 5 | Cómo leer la pantalla (en reportes: Cómo leer la tabla de resultados) | Obligatoria si la pantalla muestra una tabla, un listado o un estado; si no, se omite | Cada columna o indicador, con lo que significa y, si se puede hacer clic, adónde lleva. Colores y estados con su significado. | `certificados.blade.php:87-108`, `costuras.blade.php:137-166` |
| 6 | Qué pasa al guardar | Obligatoria en pantallas que guardan, modifican o borran datos. En reportes y consultas se reemplaza por una frase en la sección 5 que aclare que el reporte solo lee | Qué aviso aparece, qué cambia en otras pantallas, qué se puede y qué no se puede deshacer. | `ayuda-articulo.vue:134` y `:146`; `datos/equipos.js:74-79`; en reportes `certificados.blade.php:102` y `:110-133` |
| 7 | Mensajes y errores frecuentes | Obligatoria si la pantalla muestra mensajes o puede fallar; en reportes puede ir dentro de Preguntas frecuentes | Formato fijo: mensaje tal como se ve en pantalla, causa en palabras comunes, qué hacer. | `ayuda-articulo.vue:120` ("Si te pasa esto…"), `datos/guia-no-veo.js:31-64`, `datos/equipos.js:56-72`, `ayuda-tabla-errores.vue:6-8` |
| 8 | Si no ves una opción | Obligatoria | Qué hacer cuando falta el menú, el botón o la pantalla (botón gris, menú ausente, pantalla de "No tenés acceso"), y a quién pedirlo, sin nombrar permisos internos. | Párrafo de `certificados.blade.php:60-63`; pantalla `resources/views/errors/403.blade.php:22-24`; guía `datos/guia-no-veo.js` |
| 9 | De dónde salen los datos | Opcional (recomendada en reportes y pantallas de consulta) | Qué pantallas o informes alimentan lo que se ve y qué se excluye. | `costuras.blade.php:171-180` |
| 10 | Preguntas frecuentes | Opcional | Una pregunta por síntoma ("Un certificado no aparece en el listado"), respuesta corta con el paso concreto. | `certificados.blade.php:135-145`, `costuras.blade.php:185-215`, `partes.blade.php:140-153` |
| 11 | Artículos relacionados | Obligatoria | Lista de enlaces (`ayuda_links`). El **último** enlace es siempre "Volver al índice de ayuda" (o "Volver al índice de reportes" en un reporte). | `certificados.blade.php:147-156`, `reportes.blade.php:43-52` |

Secciones propias del tema (por ejemplo "Facturación de certificados", `certificados.blade.php:110-133`) se permiten **entre las secciones 4 y 6**, con el mismo contenedor y un título que diga qué es. No reemplazan a las obligatorias.

Pregunta guía (recomendada, no obligatoria): cerrar la bajada del hero con la pregunta que la pantalla ayuda a responder, como en `costuras.blade.php:17` y `:26` ("¿esta costura ya fue ensayada?…").

### 2.3 Reglas de armado

- Una ayuda por pantalla. Si una misma ayuda cubre varias pantallas (normas ×3, asistencia ×6; REL 8 punto 17), la página dice **al principio** cuáles son y qué diferencia hay entre ellas.
- El título de la página (h1) es el nombre de la pantalla **como figura en el menú lateral** (`resources/views/layouts/enod/partials/sidebar-menu.blade.php`; por ejemplo `:295` "Certificados"), no un nombre inventado. Excepción que ya existe: las ayudas de reportes titulan "Reporte de …" (`certificados.blade.php:8` dice "Reporte de Certificados" y el menú dice "Certificados"); en reportes se conserva ese prefijo.
- Los textos de ayuda no prometen funciones futuras ni dejan marcadores como "Captura pendiente" o "Imagen a agregar" (hoy invisibles por `show_visuals`, `intro_simple.blade.php:14`, y `estadisticas_soldaduras.blade.php:159,204`; REL 8 punto 26).
- Cada sección debe poder entenderse sola: no usar "como vimos arriba".

---

## 3. Formato a usar y qué hacer con los otros

### 3.1 Los cuatro formatos que conviven (REL 5.1)

| Letra | Formato | Dónde vive el contenido | Cantidad |
|---|---|---|---|
| A | Blade escrita a mano, con las clases globales `ayuda_*` (la de los reportes) | En la vista Blade (`resources/views/ayuda/reportes/*.blade.php`) | 4 reportes + hub |
| B | Blade + "Resumen funcional" + demo Vue | Arrays PHP del controlador (`functionalSections`, `legacyFunctionalSummary`, `AyudaController.php:115` y `:217`) | 14 rutas |
| C | Artículo Vue `<ayuda-articulo entidad="…">` | Archivos `resources/js/components/ayuda/datos/*.js` | 15 rutas |
| D | `intro_simple` | 100% arrays del controlador (`AyudaController.php:90-113`) | 32 rutas |

(Hay además 14 vistas `en_construccion` sin ruta; son código muerto y no se usan, REL 5.1 fila E.)

### 3.2 Elección: formato A para ayudas nuevas y corregidas

**Se usa el formato A (Blade a mano con clases globales `ayuda_*`) para toda ayuda nueva y para toda ayuda de formato B o D que haya que reescribir.** Los motivos, todos comprobables:

1. **Es el que el usuario ya aprobó visualmente en último término.** Las ayudas de reportes con demos son la referencia más reciente y `docs/ui-standard-v1.md:35` las fija como patrón.
2. **No agrega estilos ni clases nuevas.** Usa solo la hoja global `estilos_ayuda.css` (`.ayuda_enod` `:6`, `.ayuda_hero` `:124`, `.ayuda_section` `:166`, `.ayuda_panel` `:214`, `.ayuda_links` `:273`), la misma que ya usan B y D (`intro_simple.blade.php:26`, `:36`, `:71`). Pasar B/D a A mantiene el aspecto.
3. **Los cambios de texto no requieren compilar assets.** Corregir una ayuda Blade es editar la vista. Los artículos C viven dentro del bundle de JS y cada corrección de texto exige compilar (`resources/js/app.js:389`, `ayuda-articulo.vue:190`). La mayoría de las correcciones de la auditoría son de texto (AUD 8.1).
4. **El texto queda en un archivo revisable**, no repartido en arrays PHP de 8 a 11 argumentos posicionales (`AyudaController.php:115`, `:217`; REL 8 punto 18) ni con títulos que cambian el estilo por coincidir con un texto exacto (`functional_summary.blade.php:18-23`, `intro_simple.blade.php:61-67`; REL 8 punto 15).
5. **Admite variantes por perfil y demos interactivas**: `@if($user->hasRole('Cliente'))` (`costuras.blade.php:9`, `:19`, `:28`; `partes.blade.php:9`, `:17`, `:22`, `:90`), `@can` para mostrar el botón de entrada (`costuras.blade.php:29-35`) y componentes `ayuda-demo-*` (`costuras.blade.php:114`, `certificados.blade.php:80`).
6. **El controlador ya tiene el patrón**: un método de una línea con `returnAyudaView('ayuda.reportes.certificados', "", "")` (`AyudaController.php:3147-3150`), que además entrega `$user` a la vista (`AyudaController.php:72-88`).

Lo que el formato A **no trae resuelto** y el estándar corrige con lo que ya existe:

- Sus textos actuales no llevan tildes (`certificados.blade.php:47` "¿Para que sirve?", `:58` "Como entrar", `:149` "Articulos"): se corrige por redacción (sección 5), no por formato.
- No tiene botón "Volver" (AUD 3, "FUERA DE PRODUCCIÓN"): se agrega `<enod-back-button>`, que ya existe (sección 4).
- Carga el estilo del botón "Ir al reporte real" en un `<style>` copiado en cada vista (`certificados.blade.php:23-43`, `costuras.blade.php:38-58`; REL 5.4). Mientras no se decida moverlo a la hoja global (sección 11), se **copia sin cambios** de `certificados.blade.php:23-43`.

### 3.3 Qué hacer con los otros formatos (lineamiento, sin migración)

| Formato | Lineamiento |
|---|---|
| **C (artículo Vue)** | **Se conserva donde está.** Es de las mejor evaluadas (AUD 6, "Mejores en comprensión") y tiene filtro por permiso por sección (`ayuda-articulo.vue:251-257`). Cuando una ayuda C necesite correcciones, se corrige **en su archivo `datos/*.js`** aplicando las secciones 5 a 8 de este estándar. No se crean ayudas C nuevas, salvo que la persona responsable pida mantener un conjunto de guías con el mismo diseño (por ejemplo, otra guía de roles junto a `gestionar-roles.js`). |
| **B (Blade + resumen funcional)** | No se usa para ayudas nuevas. Si hay que corregir una ayuda B, se reescribe como A (misma ruta, mismo nombre de ruta, vista nueva) y se elimina su array del controlador en la misma tarea. Mientras no se corrija, queda como está. |
| **D (`intro_simple`)** | Igual que B: no se usa para nuevas; al corregirla, se reescribe como A. No se usa el partial `partials/action_items.blade.php` en páginas nuevas porque dibuja botones por palabra clave que no siempre existen en la pantalla (AUD 6, "Botones decorativos"). |
| **E (`en_construccion`)** | No se crea nunca más. Son vistas huérfanas (REL 5.1 y 8 punto 23). |

Este lineamiento no pide tocar ninguna ayuda hoy. La limpieza de código muerto es una tarea aparte.

---

## 4. Componentes y clases a reutilizar

Todo lo de esta tabla **ya existe**. Cada fila dice dónde está definido y dónde se usa como ejemplo.

### 4.1 Estructura de la página (formato A)

| Elemento | Qué usar | Definición | Ejemplo de uso |
|---|---|---|---|
| Layout | `@extends('layouts.enod.master')` y `@section('contenido')` | `resources/views/layouts/enod/master.blade.php` (hoja de ayuda cargada en `:43`) | `certificados.blade.php:1-3` |
| Contenedor Vue | `<div id="app">` envolviendo todo. Hace falta para que funcionen las demos y los componentes Vue dentro del Blade | `resources/js/app.js:1698` (monta `#app`) | `certificados.blade.php:5` y cierre `:158` |
| Contenedor de ayuda | `<div class="ayuda_enod">`: tipografía Montserrat, ancho máximo 980 px, centrado | `estilos_ayuda.css:6` | `certificados.blade.php:6` |
| Hero | `<div class="ayuda_hero">` con `<h1>` y uno o dos `<p>`: fondo blanco, borde izquierdo amarillo de 3 px | `estilos_ayuda.css:124-136` (h1 con borde amarillo `:32`) | `certificados.blade.php:7-12` |
| Sección y panel | `<section class="ayuda_section"><div class="ayuda_panel"><h2>…</h2>…</div></section>` | `estilos_ayuda.css:166` y `:214` | `certificados.blade.php:45-54` |
| Subtítulo de paso | `<h3>1. Elegir los filtros</h3>`, en mayúsculas por la hoja | `estilos_ayuda.css:50` | `certificados.blade.php:71` y `:82` |
| Listas | `<ul>` / `<li>` dentro del panel; `<strong>` para nombres de campos y botones tal como figuran en pantalla | `estilos_ayuda.css:15` (li) | `certificados.blade.php:73-77` |
| Variantes de panel | `ayuda_panel--route` (recorrido), `ayuda_panel--required` (obligatorio), `ayuda_panel--blocked` (bloqueado por estado o permiso). Opcionales; si se usan, solo con ese significado y dejando que la persona responsable las vea en pantalla | `estilos_ayuda.css:222`, `:230`, `:239`; hoy se aplican por título en B y D (`intro_simple.blade.php:61-67`) y en A se escribe la clase a mano | Sin uso actual en A (ver sección 11) |

### 4.2 Botón "Ir a la pantalla"

**Se usa el botón de los reportes**, tal cual: enlace `<a class="ayuda_ir_reporte_btn">` con ícono `fa fa-external-link`, dentro de `@can(...)` del permiso que la **pantalla** exige, para que no aparezca a quien no puede entrar.

- Marcado: `certificados.blade.php:14-20`. Estilo (píldora naranja `#d99000`): `certificados.blade.php:23-43` (copiado igual en `costuras.blade.php:38-58` y `partes.blade.php:33-52`).
- El texto del botón es **"Ir a la pantalla"** salvo en los reportes, que conservan "Ir al reporte real".
- Se descartan, para no tener un tercer estilo: el botón amarillo "Ir al sistema" de los artículos C (`ayuda-articulo.vue:15`, `:326-347`), porque está en CSS `scoped` y no se puede usar desde Blade, y el partial `action_items` (sección 3.3).
- Cuando la ruta de la pantalla pide un parámetro, se pasa el mismo que usa el menú (`costuras.blade.php:31` usa `route('reporte-costuras','0')`; la ayuda de estadísticas hoy lo omite, AUD 4 "Estadísticas").

### 4.3 Botón de ayuda dentro de la pantalla (`enod-help-button`)

- Componente: `resources/js/components/enod-help-button.vue`. Recibe `url` (obligatoria) y `title` (por defecto "Ver ayuda de esta pantalla"; `:12-16`). Se mueve solo al `.content-header` de la pantalla y se ve como píldora amarilla con ícono `fa-question-circle` y el texto "Ayuda" (`:3-6`, `:17-25`, `:42-55`); en pantallas de 480 px o menos queda solo el ícono (`:61-64`). Registrado en `resources/js/app.js:395`.
- Uso en la vista de la pantalla, dentro de `#app` y antes del componente principal: `<enod-help-button url="{{ route('ayuda-reportes-certificados') }}">` (`resources/views/reporte-certificados/certificados.blade.php:7`; también `equipos.blade.php:7`).
- Reglas: **un botón por pantalla**; debe abrir la ayuda **de esa** pantalla (no la de otro tema: hoy el tablero abre el índice, `dashboard.blade.php:7`, y OT Internos de equipo abre la de vehículos, `ot-interno-equipos/index.blade.php:6`; AUD 5.2); y quien ve el botón tiene que poder abrir la ayuda (sección 6.4). Agregar botones a las pantallas que no lo tienen es una decisión aparte (sección 11).

### 4.4 Demos `ayuda-demo-*`

- Archivos: `resources/js/components/ayuda/ayuda-demo-<tema>.vue`; se registran en `resources/js/app.js` (por ejemplo `:324-329` para los de costuras, partes y certificados) y se usan como etiqueta dentro de un paso (`certificados.blade.php:80` y `:106`).
- Modelos a copiar: tabla con detalle e interacción, `ayuda-demo-tabla-reporte-certificados.vue` (etiqueta `:3`, caja `:4-39`, paginado `:40-45`, ventana `:46-80`, leyenda `:81-85`); filtros, `ayuda-demo-certificados-filtros.vue` (leyenda `:36`); formulario y listado de maestro, `ayuda-demo-equipos.vue` (datos de ejemplo `:85-86`).
- Reglas completas en la sección 7. Toda demo nueva o modificada requiere compilar los assets (`npm run prod`) y commitear el compilado, igual que el resto de los cambios de frontend.

### 4.5 Avisos destacados

- Para un aviso que no puede pasarse por alto (acción que no se deshace, dato que se borra), usar `<ayuda-callout tipo="warning|irreversible">`. Existe en `resources/js/components/ayuda/comunes/ayuda-callout.vue:17-21` (tipos `info`, `tip`, `warning`, `error`, `irreversible`; íconos `:26-31`), está registrado globalmente (`resources/js/app.js:380`) y lo usan los artículos C (`ayuda-articulo.vue:35`, `:136`).
- Dentro de una vista Blade A, el componente funciona porque la página está envuelta en `<div id="app">`. Su estilo es el de los artículos C (borde amarillo y fondo `#fffdf5`).
- No se usa `.ayuda_notice` (`estilos_ayuda.css:261`): existe en la hoja pero ninguna vista lo usa hoy.
- Un aviso va **solo** cuando hace falta. Si todo es "importante", nada lo es.

### 4.6 Pasos, errores y tablas

- Pasos: en A son `<h3>` numerados (`certificados.blade.php:71`). Si una guía necesita pasos con numeración visual (por ejemplo "qué revisar, en este orden"), se puede usar `<ayuda-guia-pasos :pasos="…">` (`resources/js/components/ayuda/ayuda-guia-pasos.vue:4-12`, props `:26-30`; registrado en `app.js:392`; uso en `datos/guia-no-veo.js:17-27`).
- Mensajes y errores: en A se escribe como `<h3>` con el mensaje y una lista "Causa / Qué hacer" (`costuras.blade.php:189-213`). Si hay tres o más mensajes y la persona responsable lo aprueba visualmente, se puede usar `<ayuda-tabla-errores :errores='@json([...])'>` (tres columnas "Mensaje / situación", "Causa", "Cómo resolverlo", `ayuda-tabla-errores.vue:6-8`; registrado en `app.js:385`).
- Tablas de ejemplo de columnas: `table table-striped table-condensed` (`docs/ui-standard-v1.md:33`; `ayuda-demo-tabla-reporte-certificados.vue:9`). Insignias de estado: `ayuda_demo_badge--success|warning|danger|muted|default` (`estilos_ayuda.css:406-410`).

### 4.7 Artículos relacionados y volver al índice

- Artículos relacionados: `<ul class="ayuda_links">` con `<li><a href="{{ route('…') }}">…</a></li>` (`certificados.blade.php:150-154`; estilo con el "›" amarillo en `estilos_ayuda.css:273-292`). En artículos C el equivalente es `ayuda-relacionados` (`ayuda-relacionados.vue:2-6`; `ayuda-articulo.vue:161-166`).
- Volver al índice: dos cosas, ambas ya existentes.
  - Último enlace de la lista de relacionados: "Volver al índice de ayuda" (`route('ayuda-general')`, `routes/ayuda.php:5`) o, dentro de reportes, "Volver al índice de reportes" (`certificados.blade.php:153`, `route('ayuda-reportes')`, `routes/ayuda.php:68`).
  - El botón de volver del encabezado de la pantalla: `<enod-back-button fallback-url="/ayuda_general">` como primera línea dentro de `#app` (patrón de las ayudas B, por ejemplo `resources/views/ayuda/buscar_formularios.blade.php:6`; componente `resources/js/components/enod-back-button.vue:1-8` y props `:12-21`; registrado en `app.js:111`). Los reportes hoy no lo tienen (AUD 3, "FUERA DE PRODUCCIÓN"); agregarlo es parte de corregirlos.
  - Las clases `ayuda_backbar` / `ayuda_backbtn` de la hoja (`estilos_ayuda.css:74-96`) **no se usan**: hoy solo las referencia un partial sin uso (`resources/views/layouts/enod/partials/help-back.blade.php`).

### 4.8 Índices y ruta

- Una ayuda nueva suma: ruta con nombre en `routes/ayuda.php` (patrón `:70-72`), método de una línea en `AyudaController.php` (patrón `:3147-3150`), enlace en el índice que corresponda (`resources/views/ayuda/reportes.blade.php:23-26` para reportes; `ayuda_general.blade.php` para el resto) y el botón `enod-help-button` en la pantalla (4.3).
- Si se agrega la ayuda al índice general, el enlace respeta el permiso de la pantalla (sección 6.4).

---

## 5. Reglas de redacción

### 5.1 Trato y tono

- **Voseo argentino natural en todas las ayudas y para todos los perfiles**, incluido Cliente: *elegí, abrí, tocá, presioná, buscá, podés, tenés, necesitás*. No se usa "usted" ni el tuteo (hoy `partes.blade.php:11-15` y `costuras.blade.php:11-15` usan "usted"; `certificados.blade.php:61` usa "ingresa", "consulta"; REL 6.3 punto 2). La diferencia para el perfil Cliente es de **contenido** (qué ve y qué no), no de trato.
- Tono profesional, amable y directo. Sin halagos ("¡Genial!"), sin jerga de sistema, sin humor.
- Oraciones cortas (idealmente hasta 25 palabras) y párrafos de hasta 3 oraciones. Un paso = una acción.
- Imperativo en los pasos ("Elegí el cliente", no "Se debe elegir el cliente").
- Evitar el impersonal burocrático ("se procederá a…") y las promesas condicionales que no resuelven, como "si la pantalla lo permite" o "según permisos" (`AyudaController.php:1898`, `:2700`, `:2994`; REL 8 punto 19). Si depende de algo, se dice de qué.

### 5.2 Ortografía y formato

- **Tildes y ñ siempre**, también en títulos y en `<h2>`. "¿Para qué sirve?", "Cómo entrar", "Artículos relacionados", "Contraseña", "Configuración". El controlador y las ayudas B, D y A casi no las tienen hoy (REL 6.3 punto 1); es parte de corregir cada ayuda.
- Signos de apertura en preguntas y exclamaciones (¿ … ?).
- Nombres de botones, campos, columnas y pestañas **tal como se ven en la pantalla**, en `<strong>` (`certificados.blade.php:73-77`). Si el botón tiene solo un ícono, decir cómo se ve y qué texto aparece al pasar el mouse (el botón de facturación se ve como un ícono de documento y al pasar el mouse dice "Gestionar facturación", `reportes/reporte-certificados.vue:115-117`; la ayuda actual lo llama "botón Gestionar facturación", `certificados.blade.php:114-115`).
- Camino de menú con el signo `>` y los nombres exactos del menú: "Reportes > Certificados". Verificar contra `sidebar-menu.blade.php` (error conocido: "Configuración > Roles", cuando es "Maestros > Roles", `sidebar-menu.blade.php:132-134`; AUD 8.1).
- Palabras: *clic* (no "click"), *enlace* (no "link"), *casilla* (no "checkbox"), *lista desplegable* (no "dropdown"), *ventana* (no "modal"), *número de* o *N°* (no "nro").
- Fechas como en pantalla (dd/mm/aaaa). Valores de ejemplo en `<em>` (`certificados.blade.php:121`, "00001-00012345").
- Si la pantalla real tiene una errata (por ejemplo "Certicado", `resources/js/components/reportes/reporte-certificados.vue:98`), la ayuda **no la copia**: escribe bien la palabra y la errata se anota como defecto de la pantalla (AUD 9, Sistemas punto 10).

### 5.3 Siglas y términos del negocio

- **Primera vez en la página: la sigla y su significado entre paréntesis** ("OT (orden de trabajo)"). Después se puede usar la sigla sola.
- Si una página usa 4 o más siglas, se puede sumar un panel opcional "Palabras que vas a ver" con la tabla de abajo.
- Los significados salen **solo** del glosario de abajo. Si hace falta uno que no está, se agrega al glosario con su fuente o con **[VALIDAR]**, y recién entonces se usa.

### 5.4 Glosario base

Definición corta lista para usar. La columna "Fuente" dice dónde se confirma en el código o en las ayudas actuales; **[VALIDAR]** significa que no se puede confirmar leyendo el código y hay que consultarlo antes de publicarlo como hecho.

| Término | Definición corta | Fuente / estado |
|---|---|---|
| OT | Orden de trabajo: la "carpeta" de un trabajo; reúne cliente, ubicación, servicios y todo lo que se carga después (operadores, informes, partes, certificados). | `datos/ot.js:3-7` |
| Obra | Una obra dentro de una OT. | Filtro Obra en `certificados.blade.php:75` |
| FST | Número del presupuesto comercial que dio origen al trabajo. | `datos/ot.js:56` dice eso; AUD 9 (funcional punto 7) pide confirmar el significado de la sigla: **[VALIDAR]** |
| OC | Número que da el cliente para la obra ("Obra N° / OC"). El significado de la sigla ("orden de compra") no figura en el código. | `datos/ot.js:59`; **[VALIDAR]** |
| Comitente | Quien contrata o encarga el trabajo, distinto del cliente. | Sección "Cliente y comitente" en `datos/ot.js:65`; definición exacta y relación con "Contratista": **[VALIDAR]** (AUD 9 funcional punto 10) |
| Maestros | Nombre del grupo del menú donde se cargan los datos base (clientes, equipos, roles…). Se usa solo como nombre del menú, no como palabra suelta ("el maestro"). | Menú "MAESTROS", `sidebar-menu.blade.php:19-22` |
| RI | Radiografía industrial (método de ensayo con película). | Título del informe, `PdfInformesRiController.php:98` |
| RD | Radiografía digital. | `PdfInformesRdController.php:124` |
| PM | Partículas magnetizables. El informe usa "magnetizables"; algunas ayudas dicen "magnéticas": elegir una sola. | `PdfInformesPmController.php:83`; unificar: **[VALIDAR]** |
| LP | Líquidos penetrantes. | `PdfInformesLpController.php:74` |
| US | Ultrasonido. | Informes de US (`PdfInformesUsController.php`) |
| TT | Tratamiento térmico. | `pdfInformesTtController.php:28` |
| CV | Campana de vacío. | `PdfInformesCvController.php:69` |
| RG | Rugosidad. | `PdfInformesRgController.php:62` |
| PMI | Identificación positiva de materiales. | `PdfInformesPmiController.php:61` |
| DZ | Medición de dureza. | `PdfInformesDzController.php:67` |
| Método de ensayo | Cada una de las técnicas anteriores; un equipo puede servir para más de uno. | `datos/equipos.js:2-6` |
| Informe | Documento con el resultado de un ensayo de un método, dentro de una OT. | `AUD 2`, sección Informes; definición propia de negocio: **[VALIDAR]** |
| Costura (junta) | Unión soldada que se ensaya; su código puede terminar en "R" si es una reparación. | `costuras.blade.php:21-23`, `:124` |
| Reparación | Costura cuyo código termina en la letra R. | `costuras.blade.php:123-125` |
| Aprobada / rechazada | La costura queda aprobada si todas sus posiciones ensayadas fueron aceptables; rechazada si al menos una no lo fue. | `costuras.blade.php:154-162` |
| Plano isométrico y hoja | Plano donde está dibujada la costura; la hoja es la lámina del plano. | `costuras.blade.php:150-152`, `:211-212` |
| PK | Progresiva kilométrica: ubicación en un ducto. | `costuras.blade.php:108` |
| Pasada Z, L, P | Intervenciones del soldador en una junta. El significado de cada letra no figura en el código: **[VALIDAR]** | `costuras.blade.php:111`, `:198` |
| Interno (de equipo) | La unidad concreta de un equipo, con su número interno, de serie, fuente y estado. Los informes se arman con el interno, no con el equipo. | `datos/interno-equipos.js:3-6` |
| Parte diario | Registro del trabajo hecho en un día dentro de una OT. | **[VALIDAR]** definición de negocio (AUD 9 funcional punto 2) |
| Certificado | Documento que agrupa partes para el cobro de lo ejecutado; puede estar firmado y facturado. | Facturación: `certificados.blade.php:110-133`; definición de negocio: **[VALIDAR]** |
| Remito | Documento de entrega; al anularlo o desanularlo se mueve el stock. | AUD 4 y 9 (funcional punto 3); definición: **[VALIDAR]** |
| Firmar | Cerrar un documento (OT, parte, certificado, informe). Hoy no queda bloqueado ni se puede deshacer en todos los casos. | AUD 4 (críticos y altos); qué significa para el negocio: **[VALIDAR]** |
| Facturado: Total / Parcial / No | Estado de facturación de un certificado firmado. Se pinta de verde (Total), amarillo (Parcial) o rojo (No). | `certificados.blade.php:100-103`; `ayuda-demo-tabla-reporte-certificados.vue:106-109`. "Fst" y "Total/Parcial" a confirmar con el funcional antes de publicar en producción (AUD 3, "FUERA DE PRODUCCIÓN") |
| Generador | Usuario que generó el parte o el certificado. | `certificados.blade.php:76` |
| EPP | Elementos de protección personal. | `AyudaController.php:2887`; `datos/ot.js:34` |
| EPS / WPS, PQR | Documentos de procedimiento de soldadura que se asignan a la OT. El significado completo de cada sigla no está en el código: **[VALIDAR]** | `datos/asignaciones.js:13`, `:44` |
| DDPPI | Bloqueo de informes "sin parte". Significado de la sigla: **[VALIDAR]** | `resources/js/app.js:625`; AUD 4 (Informes) |
| Cuño, cordón, CM, "combinación" | Términos de ensayo y certificación sin definición en el código: **[VALIDAR]** antes de usarlos | AUD 6 y AUD 9 (funcional punto 7) |
| Dosimetría (film, μSv/mSv, OP/RX/E) | Seguimiento de la dosis de radiación de los operadores. Unidades y estados: **[VALIDAR]** | AUD 9 (funcional punto 14) |

### 5.5 Palabras y contenidos a evitar

| Evitar | Decir |
|---|---|
| Nombres internos de permisos (`R_certificados_partes`, `T_certif_edita`, `enod`, `M_roles`) | "tu usuario no tiene habilitado este reporte" / "quienes pueden modificar certificados" (sección 6) |
| Nombres de tablas, columnas, procedimientos almacenados, controladores, rutas de API o archivos `.vue` | La palabra que ve la persona en pantalla |
| Palabras de sistema: "maestro", "circuito", "trazabilidad", "consolidar", "salida documental", "contexto operativo", "modal", "guard", "UI", "drilldown", "ABM", "soft delete", "payload" | Palabras cotidianas: "listado", "recorrido", "seguimiento", "juntar", "ventana" (REL 6.1; AUD 6) |
| Inglés innecesario ("click", "link", "checkbox", "dropdown", "submit", "reset") | Ver 5.2 |
| "Cerrá sesión y volvé a entrar" para ver un cambio de permisos | "Recargá la pantalla" (los permisos se leen en cada carga, `master.blade.php:89-90`; AUD 4 "Medios y bajos"; hoy aparece en `datos/guia-no-veo.js:24` y `:55`) |
| Condicionales vacíos: "si la pantalla lo permite", "según permisos", "criterio disponible" | Decir de qué depende y qué hacer |
| Botones o columnas que la pantalla no tiene (Buscar, Nuevo, Eliminar, Copiar, Cancelar) | Solo lo que existe (sección 7) |
| Afirmar un bloqueo, un estado o una regla sin evidencia en el código | Decir lo que se comprobó; lo demás va como **[VALIDAR]** en el registro (sección 8), no en el texto publicado |
| Mensajes de error técnicos ("500", "undefined", "SQLSTATE") | El mensaje que ve la persona y qué hacer |
| "Próximamente", "en construcción", "captura pendiente" | No se publica lo que no está |

### 5.6 Nivel de detalle

- **No simplificar hasta perder precisión.** Si una regla tiene condiciones (por ejemplo "hasta 14 caracteres", "solo certificados firmados"), se dicen (`certificados.blade.php:121`, `:140`).
- Dar el **ejemplo concreto** cuando ayude (formato del número de factura, `certificados.blade.php:121`; costura "J15R", `costuras.blade.php:124`).
- Describir siempre **qué va a ver la persona** al terminar un paso.
- Verificar los nombres y las reglas en el componente de la pantalla antes de escribirlos (campos obligatorios: mirar la validación del servidor, no solo el asterisco; caso conocido en AUD 4, crearOt).

---

## 6. Permisos: cómo describir quién puede ver y usar la pantalla

### 6.1 Principio

La ayuda explica **qué ve cada perfil de usuario**, en palabras de la persona, y **qué hacer si le falta algo**. No expone nombres internos de permisos. La única regla de redacción de permisos que ya existe en el repo va en esa dirección: "desde lo que ve la persona en la app, sin detalles internos" (`resources/js/components/ayuda/datos/permisos-catalogo.js:3`).

### 6.2 Cómo se escribe

| Situación | Texto a usar |
|---|---|
| La opción de menú no aparece | "Si no ves Reportes > Certificados en el menú, tu usuario no tiene habilitado este reporte. Pedile a quien administra los accesos que lo revise." (en lugar de `certificados.blade.php:60-63`, que nombra `R_certificados_partes`) |
| Solo algunos usuarios pueden modificar | "Quienes pueden modificar certificados ven el botón de facturación. El resto ve el estado como texto." (hecho verificado en `resources/js/components/reportes/reporte-certificados.vue:115` y `:294`) |
| El perfil Cliente ve otra cosa | Una bajada y una frase propias para Cliente, con `@if($user->hasRole('Cliente'))` (`partes.blade.php:9-22`, `:90-92`; `costuras.blade.php:9-28`). El reporte de Certificados todavía no la tiene (AUD 4 y 7) |
| Un botón aparece gris | Una sección "Si no ves una opción" que diga que gris significa "tu usuario puede ver pero no modificar" (AUD 5.6) |
| La pantalla muestra solo datos propios | Decirlo: "Solo ves las OT donde figurás como operador o ayudante" (hecho comprobado en `guia-no-veo.js:21`, `:33`) |
| Aparece "No tenés acceso a esta pantalla" | Explicar que es normal si el usuario no tiene la pantalla habilitada y a quién pedirla (texto de `errors/403.blade.php:22-24`) |

La palabra "perfil" se usa solo para describir **qué ve la persona** (Cliente, personal de ENOD, quien administra accesos). Los nombres de roles que sí se ven en la pantalla de Usuarios (por ejemplo `Ve-todas-las-OT`, `Visualiza OT`) pueden nombrarse porque son lo que la persona que administra ve; su significado exacto es **[VALIDAR]** (AUD 9, funcional punto 5).

### 6.3 Dónde sí se pueden nombrar permisos

Solo en ayudas dirigidas a quien **administra** roles y permisos (`gestionar-roles.js`, `permisos-catalogo.js`, `guia-acceso-usuario.js`): ahí el nombre del permiso es el objeto de la ayuda. Esa decisión es razonable pero queda para confirmar con Sistemas (AUD 5.7).

En el código (no en el texto visible) sí se usan nombres de permisos para decidir qué mostrar: `@can('R_costuras')` en la vista (`costuras.blade.php:29`) o `permiso:` por sección en los artículos C (`ayuda-articulo.vue:251-257`). El permiso que se usa ahí debe ser **el que exige la pantalla**.

### 6.4 Lineamiento: el acceso a la ayuda debe coincidir con el de la pantalla

Esta es una **regla a cumplir al corregir ayudas**; no se implementa en esta etapa y su implementación (cambios de permisos en el controlador y filtros del índice) la decide Sistemas (AUD 9, Sistemas punto 1).

1. Quien puede **abrir una pantalla** debe poder **abrir su ayuda**, y quien no puede abrirla no debería ver el enlace a su ayuda. Hoy hay desajustes documentados: crear OT exige `O_alta` en la pantalla y `enod` en la ayuda (`OtsController.php:32` frente a `AyudaController.php:14-16`); el botón de ayuda se ve con el permiso de la pantalla y la ayuda devuelve 403 sin `enod` (AUD 5.1 y 5.2).
2. Una ayuda restringida (como las guías de roles, `AyudaController.php:19-20`) debe decir al principio **a quién está dirigida**, y el índice general no debe ofrecérsela a quien no puede abrirla (hoy "Gestionar roles" aparece para todos, `ayuda_general.blade.php`; REL 8 punto 4).
3. Una ayuda sobre una pantalla con perfil Cliente debe tener la variante Cliente si la pantalla fuerza el cliente (`app/Http/Controllers/Controller.php:33-40`, `resolverClienteId`).
4. En el registro de revisión (sección 8.4) se anota, por cada ayuda, **qué permiso exige la pantalla y qué permiso exige la ayuda**; si no coinciden, la ayuda no puede pasar a "Lista para aprobación" hasta que la persona responsable decida cómo resolverlo.

---

## 7. Demos y representaciones de la pantalla

### 7.1 Cuándo usar una demo

- **Obligatoria** en ayudas de reportes y en pantallas con filtros, tabla o formulario donde reconocer lo que se ve es parte de entender el paso (`docs/ui-standard-v1.md:35`).
- **Opcional** en pantallas con un único campo o botón.
- Una demo ilustra un paso; no reemplaza el texto del paso.

### 7.2 La demo replica la pantalla real

- Mismos **nombres** de columnas, campos y botones, en el mismo **orden**, y la misma apariencia (por ejemplo `table table-striped table-condensed`, `ui-standard-v1.md:33`). Modelo: `ayuda-demo-tabla-reporte-certificados.vue:9-37` frente a la pantalla `reportes/reporte-certificados.vue:92-125` (mismas columnas Fecha, Certificado, Cliente, Obra, Ot, Fst, Facturado, mismo botón con ícono `fa-file-text-o`, mismo título al pasar el mouse).
- **Solo botones y columnas que existen.** No se dibujan Buscar, Nuevo, Eliminar, Cancelar, Clonar o Importar si la pantalla no los tiene (AUD 6 "Botones decorativos"; AUD 7 "Demos que no coinciden").
- Si la pantalla cambia, **la demo se corrige en el mismo cambio**. Una demo desactualizada se trata como un error de exactitud (criterio 1).
- Una demo no copia las erratas de la pantalla (sección 5.2).
- La demo puede ser interactiva (tildar casillas, abrir la ventana de facturación: `ayuda-demo-tabla-reporte-certificados.vue:46-80`, `:110-124`), siempre que lo que hace coincida con lo que hace la pantalla real.

### 7.3 Datos ficticios, evidentes

- Todos los datos de una demo son **ficticios y se nota**: nombres de empresa como "Cliente Demo SA" (`ayuda-demo-tabla-reporte-certificados.vue:98`), códigos con prefijo `DEMO-` y descripciones "de ejemplo" (`ayuda-demo-equipos.vue:85-86`), números de OT de ejemplo.
- **Nunca** nombres de usuarios reales, DNI, CUIT, correos ni números de facturas reales (AUD 8.1: reemplazar datos de muestra con apariencia real, como el usuario `sgquinteros` o un DNI de receptor).
- **Toda demo lleva una leyenda visible** que diga que son datos de ejemplo o que la vista no es funcional, con la clase de leyenda que ya existe: `ayuda_demo_caption` (`estilos_ayuda.css:473`) o la leyenda propia de la demo de filtros que se copie (`ayuda-demo-certificados-filtros.vue:36`). Textos ya usados: "Datos de ejemplo — …" (`ayuda-demo-tabla-reporte-certificados.vue:81-85`), "Vista de ejemplo del panel de filtros — no funcional" (`ayuda-demo-certificados-filtros.vue:36`).
- La etiqueta superior de la demo empieza con "Ejemplo:" (`ayuda-demo-tabla-reporte-certificados.vue:3`; clase `ayuda_demo_label`, `estilos_ayuda.css:464`).

### 7.4 Lo que no se hace

- **No se inventan capturas, GIF ni representaciones** de funciones que la pantalla no tiene. Si se quiere una captura, tiene que ser real, de la pantalla actual y revisada por la persona responsable.
- No se publican marcadores de capturas pendientes (`intro_simple.blade.php:14`; `AyudaController.php:1089-1090`).
- No se mezcla una demo con una tabla "de ejemplo" distinta que la contradiga (hoy pasa en B: dos demos en la misma ayuda que no coinciden; AUD 7). **Una sola** representación por tema.

---

## 8. Checklist de revisión, flujo de estados y registro de aprobación

### 8.1 Checklist (los 8 criterios)

La revisión marca cada ítem con **Sí / No / No aplica**. Una ayuda no pasa a "Lista para aprobación" con algún **No**. Las evidencias se anotan en el registro (8.4) como `archivo:línea`.

**1. Exactitud funcional**
- [ ] Cada botón, columna, campo, pestaña y mensaje citado existe en la pantalla y se llama igual (verificado leyendo el componente Vue o abriendo la pantalla).
- [ ] Las reglas (obligatorio, máximo de caracteres, formato, orden) coinciden con la **validación del servidor**, no solo con el asterisco.
- [ ] No afirma bloqueos por estado, firma o permiso que el código no implementa (caso AUD 4 críticos).
- [ ] El camino de menú coincide con `sidebar-menu.blade.php`.
- [ ] Todos los enlaces de la ayuda abren (sin 404 ni 403 para el perfil destinatario) y el botón "Ir a la pantalla" lleva a la pantalla correcta, con sus parámetros.
- [ ] El botón de ayuda de la pantalla abre **esta** ayuda.
- [ ] Todo lo no confirmable está marcado **[VALIDAR]** en el registro y no aparece afirmado en el texto.

**2. Lenguaje claro y cotidiano**
- [ ] Cada sigla y término del negocio se explica la primera vez (sección 5.3 y 5.4).
- [ ] No hay palabras de la lista "evitar" (5.5).
- [ ] Oraciones cortas, un paso por acción, imperativo con voseo.

**3. Instrucciones concretas y reproducibles**
- [ ] Hay un paso a paso numerado desde cómo entrar hasta el resultado final.
- [ ] Cada paso dice qué hacer y qué se va a ver.
- [ ] Hay un ejemplo con datos concretos donde la regla no es obvia.
- [ ] Una persona que no conoce la pantalla pudo repetir los pasos sin ayuda de un compañero (prueba manual anotada: quién y cuándo).

**4. Correspondencia entre permisos y contenido**
- [ ] Dice qué ve cada perfil relevante (incluido Cliente si la pantalla lo trata distinto).
- [ ] Dice qué pasa sin acceso y a quién pedirlo, sin nombrar permisos internos (6.2).
- [ ] El permiso de la pantalla y el de la ayuda coinciden, o la diferencia está anotada en el registro (6.4).
- [ ] El botón "Ir a la pantalla" y las secciones por perfil usan el permiso que exige la pantalla.

**5. Consistencia visual con ENOD**
- [ ] Usa el formato A con las clases y componentes de la sección 4, sin clases nuevas ni estilos nuevos.
- [ ] Tiene hero, secciones en el orden de la sección 2 y artículos relacionados con "Volver al índice".
- [ ] Tiene el botón de ayuda en la pantalla con el destino correcto.
- [ ] Las demos replican la pantalla y llevan leyenda de ejemplo (7.2 y 7.3).
- [ ] Revisada en pantalla (escritorio y ancho de celular) por la persona responsable de lo visual.

**6. Ortografía y redacción**
- [ ] Tildes y ñ en todo el texto, incluidos títulos, botones de la demo y enlaces.
- [ ] Sin erratas ni mayúsculas arbitrarias; mismo término para la misma cosa en toda la página.
- [ ] Voseo consistente (no mezcla "usted" ni tuteo).

**7. Sin información técnica interna innecesaria**
- [ ] Sin nombres de permisos, tablas, columnas, archivos, rutas internas ni procedimientos.
- [ ] Sin mensajes técnicos ni marcadores de pendiente ("captura…", "próximamente").
- [ ] Los datos de ejemplo son ficticios y evidentes (7.3).

**8. Coherencia con la interfaz actual**
- [ ] La ayuda se contrastó con la versión actual de la pantalla en la rama que se publica; se anotó el commit contra el que se revisó.
- [ ] Si la pantalla o su demo cambió después de la revisión, se volvió a revisar (la aprobación vale solo para ese commit).
- [ ] No describe funciones que existen solo en otra rama (caso de Partes y Certificados, que solo están en `testing`; REL 3.2).

### 8.2 Estados de una ayuda

Ningún estado es una aprobación.

| Estado | Significado | Cómo se sale |
|---|---|---|
| **REQUIERE CORRECCIONES** | Hay errores conocidos y acotados que se pueden corregir sin decidir nada funcional (tildes, enlaces, botones que no existen, permisos nombrados). | Se corrige y se vuelve a revisar con el checklist. |
| **REQUIERE VALIDACIÓN FUNCIONAL** | El texto coincide con lo que se puede verificar en el código, pero hay puntos que solo la persona responsable funcional o Sistemas puede confirmar. Esos puntos están anotados con **[VALIDAR]**. | Se responde cada **[VALIDAR]** y se actualiza el texto. |
| **LISTA PARA APROBACIÓN** | Pasó el checklist completo; solo quedan confirmaciones menores. **No es una aprobación**: es el aviso de que la persona responsable ya puede revisarla y aprobarla. | La persona responsable la aprueba (8.3) o la devuelve a otro estado. |
| **NO PUBLICAR** | Describe funciones que no existen, invertidas o riesgosas (críticos de AUD 4). No debería estar a disposición de los usuarios hasta reescribirse. Qué se hace con la página mientras tanto (ocultar el enlace, retirarla) **lo decide la persona responsable**, el estándar no lo define. | Se reescribe desde cero con este estándar y vuelve a revisión. |
| **FUERA DE PRODUCCIÓN** | La ayuda existe solo en `testing`. | Se evalúa con el mismo checklist **antes** de promoverla a producción y pasa a uno de los otros estados. |

Reglas del flujo:

- Cualquier cambio de la ayuda, de su demo o de la pantalla que describe **devuelve la ayuda a revisión** (a `REQUIERE CORRECCIONES` o `REQUIERE VALIDACIÓN FUNCIONAL`, según el caso).
- El estado inicial de las ayudas existentes es el de la auditoría (AUD 2 y 3). Son estados de **revisión técnica** al 2026-12-18; no hay aprobaciones previas (REL 3.1: no existe ningún registro de aprobación).
- Revisión técnica la hace quien corrige (con otra persona o agente de revisión). La **aprobación** la hace siempre una persona responsable.

### 8.3 Cómo se registra una aprobación

Hoy no existe ningún registro (REL 3.1 y 8 punto 1). Propuesta simple, sin tocar código: **una tabla en `docs`**, versionada en git, que cada vez que la persona responsable aprueba una ayuda se completa con una fila en un commit propio.

Reglas:

1. La aprobación la anota la **persona responsable** (o la anota otra persona a pedido suyo, indicando su nombre y la fecha en la que aprobó).
2. Se registra contra un **commit**: la aprobación vale para el texto y la pantalla tal como están en ese commit.
3. Si cambia la ayuda, la demo o la pantalla, la fila se marca **"vencida"** y la ayuda vuelve a revisión.
4. Una ayuda sin fila en la tabla se considera **sin aprobar**, aunque esté publicada.
5. Las observaciones **[VALIDAR]** pendientes se escriben en la misma fila.

### 8.4 Tabla de registro (plantilla)

Mientras la persona responsable no decida otra cosa, el registro vive **en este mismo documento**; si crece, se mueve a su propio archivo (`docs/registro-aprobacion-ayudas-enod.md`, no se crea todavía). El estado de partida de cada ayuda es el de la auditoría; las columnas de aprobación quedan vacías hasta que alguien apruebe.

| Ayuda (ruta) | Estado de revisión | Revisado contra commit | Fecha de revisión | Permiso de la pantalla | Permiso de la ayuda | [VALIDAR] pendientes | Aprobada por (nombre y cargo) | Fecha de aprobación | Commit aprobado | Vigente |
|---|---|---|---|---|---|---|---|---|---|---|
| *(sin aprobaciones registradas al 2026-12-18)* | | | | | | | | | | |

Ejemplo de cómo se llenaría una fila (**ejemplo, no es un registro real**): `/ayuda_gestion_equipos` | LISTA PARA APROBACIÓN | `<hash>` | `<fecha>` | `M_equipos` | solo sesión iniciada | borrado con internos asociados; permiso del menú de Tipos de equipamiento | *(vacío)* | *(vacío)* | *(vacío)* | no.

---

## 9. Plantilla de ejemplo (esqueleto Blade comentado)

Basada en `resources/views/ayuda/reportes/certificados.blade.php` (estructura `:1-158`) con las secciones de la sección 2. Va **solo acá**; no existe como archivo. Los textos entre `<<…>>` se reemplazan; todo lo demás es el marcado real que ya usan las ayudas de reportes.

```blade
{{-- resources/views/ayuda/<carpeta>/<tema>.blade.php --}}
@extends('layouts.enod.master')

@section('contenido')

{{-- #app: necesario para las demos y componentes Vue (certificados.blade.php:5) --}}
<div id="app">
{{-- Botón volver en el encabezado (patrón de buscar_formularios.blade.php:6) --}}
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

{{-- Contenedor de ayuda (estilos_ayuda.css:6) --}}
<div class="ayuda_enod">

    {{-- 0. HERO: nombre de la pantalla como figura en el menú + 1 o 2 oraciones --}}
    <div class="ayuda_hero">
        <h1><<Nombre de la pantalla>></h1>
        @if($user->hasRole('Cliente'))
        <p><<Bajada para el perfil Cliente: qué ve y qué viene resuelto (costuras.blade.php:9-18)>></p>
        @else
        <p><<Qué es y para qué sirve, en una o dos oraciones>></p>
        @endif

        {{-- Botón "Ir a la pantalla": con el permiso que exige la pantalla (certificados.blade.php:14-20) --}}
        @can('<<permiso que exige la pantalla>>')
            <p style="margin-top: 14px;">
                <a href="{{ route('<<ruta-de-la-pantalla>>') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir a la pantalla
                </a>
            </p>
        @endcan
    </div>

    {{-- Estilo del botón: copia sin cambios de certificados.blade.php:23-43 --}}
    <style>
        .ayuda_ir_reporte_btn { /* ...igual que certificados.blade.php:24-36... */ }
        .ayuda_ir_reporte_btn:hover,
        .ayuda_ir_reporte_btn:focus { /* ...igual que certificados.blade.php:37-42... */ }
    </style>

    {{-- 1. ¿PARA QUÉ SIRVE? (obligatoria) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>¿Para qué sirve?</h2>
            <ul>
                <li><<Verbo + qué se puede hacer>></li>
            </ul>
        </div>
    </section>

    {{-- 2. ANTES DE EMPEZAR (si la pantalla depende de algo previo) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Antes de empezar</h2>
            <ul>
                <li><<Qué tiene que existir antes y enlace a la ayuda que lo explica>></li>
            </ul>
        </div>
    </section>

    {{-- 3. CÓMO ENTRAR Y QUIÉN PUEDE VERLO (obligatoria; sin nombres de permisos) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong><<Menú>></strong> y luego a <strong><<Opción>></strong>.</p>
            <p><<Qué perfil la ve, en palabras comunes. Ver sección 6.2 del estándar>></p>
        </div>
    </section>

    {{-- 4. CÓMO USARLO PASO A PASO (obligatoria). La demo va dentro del paso que ilustra --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. <<Primera acción>></h3>
            <ul>
                <li><strong><<Campo o botón tal como se ve>>:</strong> <<qué es o qué hace>>.</li>
            </ul>

            <ayuda-demo-<<tema>>></ayuda-demo-<<tema>>>

            <h3>2. <<Segunda acción>></h3>
            <p><<Qué hacer y qué se va a ver>></p>
        </div>
    </section>

    {{-- 5. CÓMO LEER LA PANTALLA / LA TABLA (si hay tabla, listado, estados o colores) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la tabla de resultados</h2>
            <ul>
                <li><strong><<Columna>>:</strong> <<qué muestra; si es un enlace, adónde lleva>>.</li>
            </ul>
        </div>
    </section>

    {{-- 6. QUÉ PASA AL GUARDAR (si la pantalla guarda, modifica o borra) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <p><<Aviso que aparece, qué cambia en otras pantallas y qué no se puede deshacer>></p>
            {{-- Aviso que no puede pasarse por alto (sección 4.5): --}}
            <ayuda-callout tipo="warning" titulo="<<Título corto>>"><<Texto>></ayuda-callout>
        </div>
    </section>

    {{-- 7. MENSAJES Y ERRORES FRECUENTES (patrón costuras.blade.php:189-213) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>
            <h3><<Mensaje tal como se ve en pantalla>></h3>
            <ul>
                <li><strong>Por qué pasa:</strong> <<causa en palabras comunes>>.</li>
                <li><strong>Qué hacer:</strong> <<acción concreta>>.</li>
            </ul>
        </div>
    </section>

    {{-- 8. SI NO VES UNA OPCIÓN (obligatoria) --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li><<Si no aparece en el menú: tu usuario no la tiene habilitada; pedile a quien administra los accesos>>.</li>
                <li><<Si un botón está gris: podés ver pero no modificar>>.</li>
            </ul>
        </div>
    </section>

    {{-- 9. DE DÓNDE SALEN LOS DATOS (opcional) --}}
    {{-- 10. PREGUNTAS FRECUENTES (opcional; patrón certificados.blade.php:135-145) --}}

    {{-- 11. ARTÍCULOS RELACIONADOS (obligatoria). El último enlace vuelve al índice --}}
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('<<ayuda-relacionada>>') }}"><<Título>></a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
```

Para dejarla funcionando, además de la vista: ruta en `routes/ayuda.php` (patrón `:70-72`), método en `AyudaController.php` (patrón `:3147-3150`: `return $this->returnAyudaView('ayuda.<carpeta>.<tema>', "", "");`), enlace en el índice (`reportes.blade.php:23-26` o `ayuda_general.blade.php`) y `<enod-help-button>` en la pantalla (sección 4.3). Si lleva demo nueva: componente en `resources/js/components/ayuda/`, registro en `resources/js/app.js`, `npm run prod` y commit con el compilado.

---

## 10. Cómo usar este estándar con la auditoría

La auditoría (AUD) dice **qué** hay que corregir; este estándar dice **cómo** y con qué checklist se sabe que quedó bien. El estándar **no decide por el usuario** el orden final ni las decisiones funcionales: propone un criterio y marca dónde hace falta una persona.

### 10.1 Orden de trabajo propuesto

1. **Primero, las 13 en NO PUBLICAR** (AUD 3 y AUD 4 "Críticos"): `gestionPermisos`, `crearOt`, `visualizarParteDiario`, `visualizarCertificados`, `gestionComitente`, `gestionContratistas`, `gestionFrentes`, `gestionStock`, `qr`, `dosimetriaOperador`, `dosimetriaRx`, `dosimetriaEstados`, `dosimetriaResumen`. Cada una se reescribe desde cero con el formato A (sección 3) y entra al registro como `REQUIERE VALIDACIÓN FUNCIONAL` mientras tenga **[VALIDAR]**. **Qué se hace con la página mientras no se reescriba (ocultar, retirar, dejar) no lo define este estándar.**
2. **Después, las de problemas altos** dentro de `REQUIERE CORRECCIONES` y `REQUIERE VALIDACIÓN FUNCIONAL`, ordenadas por la columna "Prob." de AUD 2 (primero las que tienen más problemas altos y críticos). Candidatas por cantidad de problemas altos: `creacionRemito` (0/3/4/3), `generarInformes` y `generarInformesRi` (0/3/3/1), `asignarOperadores` y `asignarProcedimientos` (0/3), `asistencia` (0/3), `reportesEstadisticasSoldaduras` (0/3/4/3), `visualizarOt`, `VisualizarGestionUsuario`, `perfil` y `cambiarClave` (0/2 y 0/1; AUD 4 "Altos").
3. **Correcciones rápidas en lote**, sin decisión funcional (AUD 8.1): tildes y voseo, enlaces rotos, botones inexistentes en textos y demos, "Configuración > Roles", datos de muestra con apariencia real. Se pueden hacer en cualquier momento y no cambian el estado a "Lista para aprobación" por sí solas.
4. **Al final, las cercanas a aprobación** (`gestionEquipos`, `equipoEnInforme`, `gestionarRoles`, `guiaAccesoUsuario`, `guiaNoVeo`, `gestionInternoEquipos`; AUD 1): se completan con el checklist y se pasan a la persona responsable.

La persona responsable puede reordenar esta lista: los problemas que bloquean una decisión funcional (AUD 9) quedan en espera hasta que se resuelvan.

### 10.2 Cómo se corrige una ayuda (receta)

1. Leer la ficha de la ayuda en AUD 2, 4 y 5, y la pantalla real (componente Vue, validación del servidor y menú).
2. Armar la ayuda con la plantilla (sección 9) y las reglas de las secciones 5 a 7; mover el texto fuera del controlador o de `datos/*.js` si era B o D.
3. Escribir en el registro (8.4) los **[VALIDAR]** que no se pudieron confirmar y **no** afirmarlos en el texto.
4. Pasar el checklist (8.1) y anotar evidencias.
5. Una persona distinta de quien la escribió la revisa (revisión técnica).
6. Recién ahí pasa a `LISTA PARA APROBACIÓN`; la aprobación la da la persona responsable (8.3).

### 10.3 Dónde quedan los defectos del sistema

Los defectos que la auditoría encontró **en las pantallas** (no en las ayudas: AUD 5.8 y 9) **no se tapan con texto de ayuda**. Se anotan en el registro y se derivan a Sistemas. Ejemplos: el email del Perfil que no se guarda, la errata "Certicado", el cartel "undefined".

### 10.4 Las ayudas de referencia contra este estándar

Las ayudas de reportes son referencia de **estructura y de diseño**, no de texto. Si se aplicara hoy el estándar, a `reportes/certificados.blade.php` le faltaría (AUD 3 y REL 6.2):

- Tildes en todo el texto y voseo en todos los verbos (`:47`, `:58-61`, `:122`, `:143`, `:149`).
- Quitar los nombres de permisos `R_certificados_partes` (`:62`) y `T_certif_edita` (`:129`, `:140`).
- Corregir la descripción del botón de facturación (ícono, no texto, `:95`, `:114-115`).
- Agregar la bajada para el perfil Cliente (REL 8 punto 7) y las secciones "Antes de empezar", "Qué pasa al guardar" (ya está en parte en `:110-133`) y "Si no ves una opción".
- Agregar `<enod-back-button>`.
- Confirmar con el funcional "Fst" y "Total/Parcial" antes de pasar a producción.

Esta lista no es una orden de corregirlas; sirve para comprobar que el estándar es aplicable a las ayudas que ya se aprobaron visualmente.

---

## 11. Decisiones pendientes (para la persona responsable)

### 11.0 Decisiones ya tomadas por el usuario el 2026-12-18

- **Formato A confirmado** como base para las ayudas nuevas y para las que se corrigen (sección 3.2). Las ayudas que no se tocan no se migran. Responde al punto 1 de la lista de abajo.
- **Las 13 ayudas en NO PUBLICAR se reescriben ya** (no quedan a la espera): `gestionPermisos`, `crearOt`, `visualizarParteDiario`, `visualizarCertificados`, `gestionComitente`, `gestionContratistas`, `gestionFrentes`, `gestionStock`, `qr`, `dosimetriaOperador`, `dosimetriaRx`, `dosimetriaEstados` y `dosimetriaResumen`. Responde al punto 8 de la lista de abajo.
- **El glosario [VALIDAR] (sección 5.4) lo confirma el usuario más adelante.** Mientras tanto las ayudas no inventan definiciones para esos términos: los usan sin definir solo si son imprescindibles, o explican lo que el código confirma. Responde al punto 7 de la lista de abajo.

### 11.1 Decisiones todavía abiertas

Este estándar propone una opción para cada punto, pero ninguno se implementa sin una decisión.

1. **Confirmar el formato A** como base para ayudas nuevas y corregidas (sección 3.2) y la regla de no migrar las que no se toquen.
2. **Estilo del botón "Ir a la pantalla"**: hoy cada vista lo copia en un `<style>` (`certificados.blade.php:23-43`). Moverlo a `resources/css/estilos_ayuda.css` evitaría copias, pero es un cambio de código y no se hace en esta etapa.
3. **Botón "Volver" en los reportes**: el estándar lo pide (4.7); agregarlo cambia pantallas que el usuario ya aprobó visualmente.
4. **Variantes de panel `ayuda_panel--route|required|blocked`** (4.1): existen en la hoja y se usan por título en B y D, pero ninguna ayuda A las aplica todavía. Decidir si se adoptan.
5. **Dónde vive el registro de aprobación** (8.4): en este documento o en su propio archivo.
6. **Permisos de la ayuda frente a los de la pantalla** (6.4): qué es `enod` y si las ayudas deben seguir exigiéndolo; filtrar el índice por permiso; agregar `enod-help-button` en las 40 pantallas que tienen ayuda pero no botón (REL 2.3; AUD 5.5). Es una decisión de Sistemas y del funcional.
7. **Glosario**: responder los **[VALIDAR]** de la sección 5.4 (FST, OC, comitente, PM "magnetizables/magnéticas", pasadas Z/L/P, parte, certificado, remito, firmar, EPS/WPS, PQR, DDPPI, cuño, cordón, CM, dosimetría).
8. **Qué hacer con las 13 ayudas en NO PUBLICAR mientras no se reescriban** (10.1).
9. **Etiqueta de ayudas para perfil Cliente**: qué ayudas debe ver un usuario de cliente (AUD 9, funcional punto 6).
