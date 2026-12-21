# Estándar de ayudas de ENOD (versión 2, actualizada el 2026-12-21)

Este documento define el estándar de ayudas (propuesta del 2026-12-18, actualizada el 2026-12-21 con la decisión de tomar el artículo Vue como formato base, sección 11.0) para que lo apruebe la persona responsable. No cambia ninguna ayuda, vista, componente, ruta, permiso ni botón: solo define cómo deberían escribirse y revisarse las ayudas de ahora en adelante. Se apoya en dos documentos previos:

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
- **Base de las ayudas: artículo `ayuda-articulo` con datos en `datos/*.js`** (sección 3).
- Aplica a toda ayuda **nueva** y a toda ayuda que se **corrija** a partir de la auditoría (AUD 8).
- Las ayudas en otros formatos se migran **por etapas** (3.3); las de partes quedan en formato A hasta estabilizarse. Mientras no se migren, siguen como están.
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

Desde la decisión del 2026-12-21 (sección 11.0), la base de toda ayuda es el **artículo Vue**: el componente `ayuda-articulo` (`resources/js/components/ayuda/comunes/ayuda-articulo.vue`) dibuja siempre las mismas secciones, en el mismo orden y con el mismo diseño, a partir de un archivo de datos `resources/js/components/ayuda/datos/<entidad>.js`. Es el formato de las ayudas de Órdenes de trabajo (`visualizar_ot`, `asignar_*`, `visualizar_*`) y el que el usuario eligió como referencia de diseño y de mecanismo. Escribir una ayuda es **cargar datos**, no maquetar HTML.

Las secciones que exige este estándar salen de dos fuentes que ya existían y se llevan bien entre sí: el patrón de las ayudas de **reportes** (hero, ¿Para qué sirve?, Cómo entrar, paso a paso, preguntas frecuentes, artículos relacionados) y los artículos Vue mejor evaluados (`gestionEquipos`, `gestionarRoles`, `guiaNoVeo`, `equipoEnInforme`), que aportan "Antes de empezar", "Qué cambia después de guardar", mensajes con causa y solución y "Si no ves una opción". El componente ya las cubre todas con claves opcionales.

### 2.2 Secciones en orden y claves del artículo

El componente dibuja las secciones **en este orden fijo**. Cada clave es opcional: si falta, la sección no se dibuja. Los textos de los títulos son los de la tabla (con tildes) y se pueden cambiar por ayuda con `titulos: { <clave>: '…' }` (por ejemplo `titulos: { bloques: 'Las 8 tarjetas de la OT' }`).

| N° | Sección (título por defecto) | Estado | Clave del artículo | Qué lleva |
|---|---|---|---|---|
| 0 | Encabezado (hero) | Obligatoria | `hero.titulo` (h1), `hero.descripcion`, `ir_a` | Nombre de la pantalla como figura en el menú y 1 a 2 oraciones: qué es y para qué sirve. `ir_a` agrega el botón "Ir a …" arriba y abajo de la ayuda. |
| 1 | ¿Qué podés hacer en esta pantalla? | Obligatoria | `acciones` | Lista corta (3 a 6 ítems) de `{ icono, titulo, detalle }`. Cada título empieza con un verbo. |
| 2 | Antes de empezar | Obligatoria si la pantalla depende de datos o accesos previos | `dependencias` (+ `dependencias_intro`) | Qué tiene que existir antes y a qué ayuda ir para prepararlo. |
| 3 | Cómo entrar y quién puede verlo | Obligatoria | `acceso` (`texto`, `items`, `callouts`, `cliente`) | Camino exacto por el menú lateral (copiado textual) y, en palabras comunes, qué ve cada perfil. Sin nombres internos de permisos (sección 6). |
| 4 | Cómo usarlo paso a paso | Obligatoria | `pasos` (+ `pasos_intro`, `pasos_callouts`) | Pasos `{ titulo, detalle, resultado, demo }`: una acción por paso y qué se va a ver (`resultado`). La demo del paso va en `demo: { componente, props }`. |
| 5 | Secciones destacadas (explicación central) | Opcional | `secciones_destacadas` | Explicación propia del tema antes de los campos. Con `componente` o `html` puntual. |
| 6 | Cómo leer la pantalla / Lo que cargás en la pantalla | Obligatoria si hay campos, columnas o tarjetas | `bloques` (+ `bloques_intro`) | Bloques `{ titulo, icono, descripcion, campos: [{ nombre, detalle, obligatorio }] }`. La leyenda "* Obligatorio" sale sola si algún campo lo es. |
| 7 | Así se ve la pantalla | Obligatoria con demo (sección 7) | `demo` / `demoProps`, o `demos` | Demo que replica la pantalla real. |
| 8 | Botones y qué hace cada uno | Obligatoria si la pantalla tiene botones | `botones` | `{ label, icono, estilo, descripcion }`; solo botones que existen. |
| 9 | ¿Cuándo podés editar? | Opcional | `estados` (+ `estados_intro`, `transiciones`) | Solo si el código implementa bloqueos por estado. |
| 10 | Mensajes y errores (Si te pasa esto…) | Obligatoria si la pantalla muestra mensajes | `errores` | `{ mensaje, causa, solucion }` con el mensaje tal como se ve en pantalla. |
| 11 | Lo que el sistema hace solo | Opcional | `calculos` | `{ que, como }`. |
| 12 | Modificar después de guardar | Opcional | `edicion` | Texto y callouts. |
| 13 | Qué cambia después de guardar | Obligatoria en pantallas que guardan, modifican o borran | `impacto` | Qué aviso aparece, qué cambia en otras pantallas, qué se puede y qué no se puede deshacer. En una pantalla solo de consulta se omite y se dice en `acceso` o en `acciones` que solo lee. |
| 14 | Secciones propias del tema | Opcional | `secciones_extras` | Secciones con título propio. HTML solo para listas o callouts puntuales. |
| 15 | Si no ves una opción | Obligatoria | `no_veo` (+ `no_veo_intro`) | `{ mensaje, causa, solucion }`: menú o botón ausente, botón gris, "No tenés acceso", y a quién pedirlo sin nombrar permisos internos. |
| 16 | Preguntas frecuentes | Opcional | `faq` | `{ p, r }`: una pregunta por síntoma, respuesta corta con el paso concreto. |
| 17 | También te puede interesar | Obligatoria | `relacionados` | `{ titulo, ruta }`. Incluir el índice de ayuda (`/ayuda_general`) o el de la familia. |

Los `demos` extra (`despues_de`) se insertan después de la sección que indica, así que no cambian el orden de la tabla. El botón "Volver" y el aviso "Algunas partes de esta guía no se muestran" (secciones con `permiso` que el usuario no tiene) los pone el componente solos.

Tablas de apoyo ya incluidas en el componente: `ayuda-tabla-dependencias`, `ayuda-tabla-estados`, `ayuda-tabla-errores`, `ayuda-tabla-impacto`, `ayuda-relacionados`, `ayuda-guia-pasos`, `ayuda-callout`, `ayuda-seccion`.

Pregunta guía (recomendada): cerrar `hero.descripcion` con la pregunta que la pantalla ayuda a responder.

### 2.3 Reglas de armado

- **Una ayuda = un archivo `datos/<entidad>.js` + una vista Blade mínima** (sección 9). El archivo se registra en `datos/index.js`. No se escribe HTML a mano para lo que el componente ya dibuja; `html` en `secciones_extras` o `secciones_destacadas` solo para listas o párrafos puntuales.
- Una misma ayuda puede cubrir varias pantallas parecidas con **variantes** (`variantes: [{ id, label, hero? }]`): las claves `acciones`, `pasos`, `bloques`, `botones`, `errores`, `no_veo`, `dependencias`, `impacto`, `calculos`, `acceso`, `edicion` y `demo` pueden ser un objeto indexado por `id` de variante en vez de una lista. La ayuda dice **al principio** cuáles son las pantallas y qué diferencia hay.
- El título (`hero.titulo`) es el nombre de la pantalla **como figura en el menú lateral** (`resources/views/layouts/enod/partials/sidebar-menu.blade.php`). En reportes se conserva el prefijo "Reporte de …".
- Los textos no prometen funciones futuras ni dejan marcadores como "Captura pendiente".
- Cada sección debe poder entenderse sola: no usar "como vimos arriba".
- Tildes, ñ y voseo obligatorios también **dentro de los `.js`** (sección 5).
- Los textos de los `.js` se escriben como texto plano; el componente los muestra tal cual (no interpreta HTML salvo en `html` de secciones destacadas o extras y en `contenido` de los callouts de `edicion`).

---

## 3. Formato a usar y qué hacer con los otros

### 3.1 Los formatos que conviven (REL 5.1)

| Letra | Formato | Dónde vive el contenido | Estado desde el 2026-12-21 |
|---|---|---|---|
| Artículo (antes "C") | `<ayuda-articulo entidad="…">` | `resources/js/components/ayuda/datos/*.js` | **Formato base.** Toda ayuda nueva y corregida. |
| A | Blade escrita a mano con clases globales `ayuda_*` (reportes y las 12 reescritas del 2026-12-18) | En la vista Blade | Se conserva hasta migrarla (3.3). |
| B | Blade + "Resumen funcional" + demo Vue | Arrays PHP del controlador (`functionalSections`, `legacyFunctionalSummary`) | Se migra a artículo. |
| D | `intro_simple` | 100% arrays del controlador | Se migra a artículo. |

(Hay además 14 vistas `en_construccion` sin ruta: código muerto, no se usan, REL 5.1 fila E.)

### 3.2 Elección: artículo Vue para ayudas nuevas y corregidas

**Se usa el artículo Vue (`ayuda-articulo` + `datos/*.js`) para toda ayuda nueva y para toda ayuda que se corrija o se reescriba.** Motivos:

1. **Es el diseño y el mecanismo que el usuario eligió** (decisión del 2026-12-21, 11.0).
2. **Consistencia automática**: estructura, orden y lenguaje visual forzados por el componente; escribir es cargar datos y no maquetar.
3. **Variantes y permisos resueltos**: variantes en un solo archivo, `permiso` por sección, ítem o botón de "Ir a…", y texto por perfil (`perfil`, `cliente`, 6.2). El componente ya lee el perfil de `window.Laravel.es_cliente`.
4. **El texto queda en un archivo revisable**, no repartido en arrays PHP posicionales ni en HTML.
5. **Cubre todas las secciones obligatorias** (2.2), incluidas las que antes solo resolvía el formato A: pasos con resultado y demo, preguntas frecuentes, "Si no ves una opción", acceso, demos múltiples y títulos configurables.

**Costo asumido.** El contenido vive dentro del bundle de JS: **cada cambio de texto, de demo o de datos exige `npm run prod` y commitear `public/js/app.js` y `public/mix-manifest.json`** (`resources/js/app.js` importa el componente y los datos). Por eso las ayudas que cambian seguido se dejan en formato A hasta estabilizarse (3.3). Hay que cuidar los conflictos de `public/js/app.js` entre ramas: se resuelven volviendo a compilar.

### 3.3 Qué hacer con los otros formatos y con las ayudas ya existentes

| Formato | Lineamiento |
|---|---|
| **Artículo** | Es la base. Se corrige en su `datos/*.js` aplicando las secciones 5 a 8. |
| **A (Blade a mano)** | **Se conserva hasta que se migre.** Las **ayudas de partes** (crear y visualizar parte, reporte de partes) quedan en A hasta que su texto se estabilice, porque cambian seguido y cada ajuste en artículo exige compilar. Las demás A (reportes, las 12 reescritas del 2026-12-18) se **migran por etapas** a artículo, trasladando casi 1 a 1 el contenido ya validado contra el código (títulos de errores con el mensaje real, pasos, preguntas frecuentes); las demos `ayuda-demo-*` no cambian porque ya son componentes Vue. No se crean ayudas A nuevas. |
| **B (Blade + resumen funcional)** | No se usa para ayudas nuevas. Se reescribe como artículo (misma ruta y mismo nombre de ruta) y se elimina su array del controlador en la misma tarea. |
| **D (`intro_simple`)** | Igual que B. No se usa el partial `partials/action_items.blade.php` en páginas nuevas porque dibuja botones por palabra clave que no siempre existen en la pantalla. |
| **E (`en_construccion`)** | No se crea nunca más. Son vistas huérfanas. |

Orden de migración acordado: primero lo ya publicado (B y D, y Crear OT, que vuelve a artículo con el contenido ya validado de `crear_ot.blade.php`, **sin** recuperar el `ot.js` viejo, que afirmaba cosas falsas); al final las 12 reescritas en formato A. Mientras una ayuda no se migre, queda como está.

---

## 4. Componentes y clases a reutilizar

Todo lo de esta sección **ya existe**. Cada fila dice dónde está definido.

### 4.1 Estructura de la página

| Elemento | Qué usar | Definición |
|---|---|---|
| Vista Blade | `@extends('layouts.enod.master')`, `@section('contenido')`, `<div id="app">`, `<div class="ayuda_enod">` y `<ayuda-articulo entidad="…">`. La vista **no lleva contenido**: solo la entidad y las rutas (sección 9). | `resources/views/ayuda/visualizar_ot.blade.php` |
| Componente | `ayuda-articulo` (registrado globalmente en `resources/js/app.js`). Props: `entidad` (clave en `datos/index.js`), `variante` (inicial, opcional) y `rutas` (objeto `{ clave: url }` armado en Blade con `route()`). | `comunes/ayuda-articulo.vue` |
| Datos | Un archivo por entidad, registrado en `datos/index.js`. | `resources/js/components/ayuda/datos/` |
| Botón "Volver" | Lo incluye el componente (`<enod-back-button fallback-url="/ayuda_general">`). No se agrega en la vista. | `ayuda-articulo.vue` |
| Estilos | Los del componente (CSS `scoped`) más la hoja global `estilos_ayuda.css` para el contenedor `ayuda_enod`. **No se agregan clases ni estilos nuevos** por ayuda. | `resources/css/estilos_ayuda.css` |

### 4.2 Botón "Ir a la pantalla" (`ir_a`)

Se usa la clave `ir_a` del artículo: `{ label, ruta, ruta_key, icono, permiso }`. El botón aparece arriba y al pie de la ayuda.

- **Ruta**: se pasa desde Blade con `route()` (`:rutas='@json(["tablero" => route("dashboard")])'`) y se enlaza con `ruta_key: 'tablero'`. La `ruta` escrita a mano en el `.js` queda solo como respaldo; la fuente es `route()`, así un cambio de URL no deja enlaces rotos. Lo mismo vale para los `relacionados` (`ruta_key`).
- **Permiso**: `permiso:` con el que exige la **pantalla** (texto o lista), para que el botón no aparezca a quien no puede entrar. Se evalúa con `this.$can(...)`.
- **Texto**: "Ir a …" con el nombre de la pantalla (ej. "Ir al tablero de OT"). Cuando la pantalla pide parámetro, la ruta lleva el mismo que usa el menú.
- Se descartan el botón `ayuda_ir_reporte_btn` de las vistas A y el partial `action_items`: en el artículo el botón sale del componente.

### 4.3 Botón de ayuda dentro de la pantalla (`enod-help-button`)

- Componente: `resources/js/components/enod-help-button.vue`. Recibe `url` (obligatoria) y `title` (por defecto "Ver ayuda de esta pantalla"). Se mueve solo al `.content-header` de la pantalla y se ve como píldora amarilla con ícono `fa-question-circle` y el texto "Ayuda" (en pantallas de 480 px o menos queda solo el ícono). Registrado en `resources/js/app.js`.
- Uso en la vista de la pantalla, dentro de `#app` y antes del componente principal: `<enod-help-button url="{{ route('ayuda-reportes-certificados') }}">` (`resources/views/reporte-certificados/certificados.blade.php:7`; también `equipos.blade.php:7`).
- Reglas: **un botón por pantalla**; debe abrir la ayuda **de esa** pantalla; y quien ve el botón tiene que poder abrir la ayuda (6.4). Agregar botones a pantallas que no lo tienen es una decisión aparte (11.1).

### 4.4 Demos

- **Una demo** por variante: clave `demo: 'ayuda-demo-<tema>'` (o un objeto indexado por variante) y `demoProps`. Se dibuja en la sección "Así se ve la pantalla".
- **Varias demos**: clave `demos: [{ despues_de, componente, props, titulo, variante, permiso }]`. `despues_de` es la sección tras la que se inserta: `acciones`, `dependencias`, `acceso`, `pasos`, `bloques`, `botones`, `errores` o `no_veo`. `variante` limita la demo a una pestaña y `permiso` la filtra como cualquier ítem.
- **Demo dentro de un paso**: `pasos[i].demo = { componente, props }` (la tabla en tres estados dentro de pasos distintos, por ejemplo).
- Archivos: `resources/js/components/ayuda/ayuda-demo-<tema>.vue`, registrados en `resources/js/app.js`. Modelos: `ayuda-demo-tablero-ot.vue` (tablero con tarjetas y tabla de OT), `ayuda-demo-tabla-reporte-certificados.vue` (tabla con detalle e interacción), `ayuda-demo-equipos.vue` (formulario y listado de maestro).
- Reglas completas en la sección 7. Toda demo nueva o modificada requiere `npm run prod` y commit del compilado.

### 4.5 Avisos destacados

- `ayuda-callout` (tipos `info`, `tip`, `warning`, `error`, `irreversible`; `comunes/ayuda-callout.vue`). En el artículo se usan dentro de `acceso.callouts`, `pasos_callouts` y `edicion.callouts`; el aviso "Algunas partes de esta guía no se muestran" lo genera el componente.
- Campos de cada aviso: `{ tipo, titulo, texto }` en `acceso.callouts` y `pasos_callouts` (texto plano); `{ tipo, titulo, contenido }` en `edicion.callouts` (acepta HTML puntual como `<strong>`). No se mezclan.
- Un aviso va **solo** cuando hace falta (acción que no se deshace, dato que se borra). Si todo es importante, nada lo es.
- No se usa `.ayuda_notice` de la hoja global (sin uso).

### 4.6 Pasos, errores y tablas

- Pasos: clave `pasos` (componente `ayuda-guia-pasos`, con `resultado` y `demo` por paso opcionales; un paso solo con `titulo` y `detalle` sigue funcionando).
- Mensajes y errores: clave `errores` y `no_veo` (`ayuda-tabla-errores`: columnas "Mensaje / situación", "Causa", "Cómo resolverlo"). El mensaje se copia tal como lo ve la persona en pantalla.
- Dependencias, estados e impacto: `ayuda-tabla-dependencias`, `ayuda-tabla-estados`, `ayuda-tabla-impacto`.
- Tablas de ejemplo de columnas dentro de una demo: `table table-striped table-condensed` (`docs/ui-standard-v1.md:33`). Insignias de estado: `ayuda_demo_badge--success|warning|danger|muted|default`.

### 4.7 Artículos relacionados y volver al índice

- Clave `relacionados` (`ayuda-relacionados`), con `{ titulo, ruta | ruta_key }` y `permiso` opcional.
- El botón "Volver" del encabezado (`enod-back-button`, `fallback-url="/ayuda_general"`) lo pone el componente. Se recomienda incluir en `relacionados` un enlace al índice de ayuda o al de la familia ("Volver al índice de reportes", `route('ayuda-reportes')`).

### 4.8 Índices y ruta

- Una ayuda nueva suma: archivo `datos/<entidad>.js` y su registro en `datos/index.js`; vista Blade mínima (sección 9); ruta con nombre en `routes/ayuda.php`; método de una línea en `AyudaController.php` (`return $this->returnAyudaView('ayuda.<tema>', "", "");`); enlace en el índice que corresponda (`ayuda_general.blade.php` o `ayuda/reportes.blade.php`); botón `enod-help-button` en la pantalla (4.3); y `npm run prod` con el compilado.
- Si se agrega la ayuda al índice general, el enlace respeta el permiso de la pantalla (6.4).
- Al migrar una ayuda B o D se **borra su array del controlador** en la misma tarea. Las rutas, los permisos del constructor del controlador y los botones de ayuda de las pantallas **no se cambian** por el solo hecho de migrar el formato.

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
| El perfil Cliente ve otra cosa | En el artículo: un ítem con `cliente: { … }` cambia esos campos cuando quien lee es un usuario cliente (ej. `acceso.cliente.texto`), y un ítem con `perfil: 'cliente'` o `perfil: 'interno'` se muestra solo a ese perfil. El perfil sale de `window.Laravel.es_cliente`, que ya expone el layout. En las ayudas en formato A sigue valiendo `@if($user->hasRole('Cliente'))` |
| Un botón aparece gris | Una sección "Si no ves una opción" que diga que gris significa "tu usuario puede ver pero no modificar" (AUD 5.6) |
| La pantalla muestra solo datos propios | Decirlo: "Solo ves las OT donde figurás como operador o ayudante" (hecho comprobado en `guia-no-veo.js:21`, `:33`) |
| Aparece "No tenés acceso a esta pantalla" | Explicar que es normal si el usuario no tiene la pantalla habilitada y a quién pedirla (texto de `errors/403.blade.php:22-24`) |

La palabra "perfil" se usa solo para describir **qué ve la persona** (Cliente, personal de ENOD, quien administra accesos). Los nombres de roles que sí se ven en la pantalla de Usuarios (por ejemplo `Ve-todas-las-OT`, `Visualiza OT`) pueden nombrarse porque son lo que la persona que administra ve; su significado exacto es **[VALIDAR]** (AUD 9, funcional punto 5).

### 6.3 Dónde sí se pueden nombrar permisos

Solo en ayudas dirigidas a quien **administra** roles y permisos (`gestionar-roles.js`, `permisos-catalogo.js`, `guia-acceso-usuario.js`): ahí el nombre del permiso es el objeto de la ayuda. Esa decisión es razonable pero queda para confirmar con Sistemas (AUD 5.7).

En el código (no en el texto visible) sí se usan nombres de permisos para decidir qué mostrar: `permiso:` (texto o lista) en cada ítem del artículo (`ir_a`, `errores`, `no_veo`, `relacionados`, `demos`, `secciones_extras`; se evalúa con `$can`), o `@can(...)` en una vista A. El permiso que se usa ahí debe ser **el que exige la pantalla**. Las secciones con `permiso` que el usuario no tiene se ocultan y el componente avisa "Algunas partes de esta guía no se muestran".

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
- Cómo se cargan: `demo` / `demoProps` (una por variante), `demos` con `despues_de` (varias, por sección) o `pasos[i].demo` (dentro de un paso); ver 4.4.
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
- [ ] Hay `pasos` numerados desde cómo entrar hasta el resultado final.
- [ ] Cada paso dice qué hacer y qué se va a ver.
- [ ] Hay un ejemplo con datos concretos donde la regla no es obvia.
- [ ] Una persona que no conoce la pantalla pudo repetir los pasos sin ayuda de un compañero (prueba manual anotada: quién y cuándo).

**4. Correspondencia entre permisos y contenido**
- [ ] Dice qué ve cada perfil relevante (incluido Cliente si la pantalla lo trata distinto).
- [ ] Dice qué pasa sin acceso y a quién pedirlo (`no_veo`), sin nombrar permisos internos (6.2).
- [ ] El permiso de la pantalla y el de la ayuda coinciden, o la diferencia está anotada en el registro (6.4).
- [ ] El botón "Ir a la pantalla" y las secciones por perfil usan el permiso que exige la pantalla.

**5. Consistencia visual con ENOD**
- [ ] Es un artículo (`ayuda-articulo` + `datos/*.js`) que usa las claves de la sección 2.2, sin clases nuevas ni estilos nuevos (o es una ayuda en formato A todavía no migrada, 3.3).
- [ ] Tiene hero, las secciones obligatorias de la sección 2 y relacionados con enlace al índice; el botón "Ir a …" usa `route()` por `ruta_key` y el permiso de la pantalla.
- [ ] Se corrió `npm run prod` y se commiteó el compilado (`public/js/app.js`, `public/mix-manifest.json`).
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

## 9. Plantilla de ejemplo (datos JS + vista Blade mínima)

Basada en la ayuda real de `visualizar_ot` (`resources/js/components/ayuda/datos/visualizar-ot.js` y `resources/views/ayuda/visualizar_ot.blade.php`). Va **solo acá**; no existe como archivo. Los textos entre `<<…>>` se reemplazan; todas las claves son opcionales (se omiten las que no apliquen, 2.2).

### 9.1 Archivo de datos

```js
// resources/js/components/ayuda/datos/<entidad>.js
export default {
    // 0. Hero: nombre de la pantalla como figura en el menú + 1 o 2 oraciones
    hero: {
        titulo: '<<Nombre de la pantalla>>',
        descripcion: '<<Qué es y para qué sirve, en 1 o 2 oraciones.>>',
    },

    // Botón "Ir a …": la ruta real viene de Blade (ruta_key); "ruta" es solo respaldo.
    // "permiso" = el que exige la PANTALLA (opcional).
    ir_a: { label: 'Ir a <<pantalla>>', ruta: '<</area/enod/...>>', ruta_key: 'pantalla', icono: 'clipboard', permiso: '<<permiso de la pantalla>>' },

    // 1. ¿Qué podés hacer? (cada título empieza con un verbo)
    acciones: [
        { icono: 'search', titulo: '<<Buscar ...>>', detalle: '<<Cómo y qué filtra.>>' },
    ],

    // 2. Antes de empezar (si depende de algo previo)
    dependencias_intro: '<<Para usar esta pantalla antes tiene que existir:>>',
    dependencias: [ /* ver datos/equipos.js */ ],

    // 3. Cómo entrar y quién puede verlo (sin nombres de permisos)
    acceso: {
        texto: 'Entrás desde el menú lateral, en "<<Menú > Opción>>". <<Qué ve cada perfil.>>',
        cliente: { texto: '<<Lo mismo, dicho para un usuario de cliente.>>' },   // reemplaza "texto" si quien lee es cliente
        items: [{ icono: 'list-alt', titulo: '<<Qué ves>>', detalle: '<<...>>' }],
    },

    // 4. Cómo usarlo paso a paso (una acción por paso + lo que se va a ver)
    pasos_intro: '<<Para ... seguí este recorrido:>>',
    pasos: [
        { titulo: '<<Abrí la pantalla>>', detalle: '<<Tocá "..." en el menú lateral.>>', resultado: '<<Ves ...>>' },
        { titulo: '<<Elegí ...>>', detalle: '<<...>>', resultado: '<<...>>',
          demo: { componente: 'ayuda-demo-<<tema>>', props: {} } },       // demo dentro del paso (opcional)
    ],

    // 6. Lo que cargás / cómo leer la pantalla (el título se puede cambiar)
    titulos: { bloques: '<<Título de la sección de campos>>' },
    bloques: [
        { titulo: '<<Bloque>>', icono: 'users', descripcion: '<<...>>',
          campos: [
              { nombre: '<<Campo>>', obligatorio: true, detalle: '<<Qué cargar.>>' },
              { nombre: '<<Dato solo interno>>', perfil: 'interno', detalle: '<<...>>' },   // visible solo para ese perfil
          ] },
    ],

    // 8. Botones (solo los que existen en la pantalla)
    botones: [
        { label: '<<Botón>>', icono: 'edit', estilo: '', descripcion: '<<Qué hace y cuándo se deshabilita.>>' },
    ],

    // 10. Mensajes tal como se ven en pantalla
    errores: [
        { mensaje: '<<Mensaje exacto>>', causa: '<<Por qué pasa.>>', solucion: '<<Qué hacer.>>' },
    ],

    // 13. Qué cambia después de guardar (si guarda, modifica o borra)
    impacto: [ /* ver datos/equipos.js */ ],

    // 15. Si no ves una opción (sin nombrar permisos internos)
    no_veo_intro: '<<Casi siempre se debe a los accesos de tu usuario.>>',
    no_veo: [
        { mensaje: '<<No aparece ...>>', causa: '<<...>>', solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
    ],

    // 16. Preguntas frecuentes
    faq: [{ p: '<<¿Pregunta por síntoma?>>', r: '<<Respuesta corta con el paso concreto.>>' }],

    // 14. Secciones propias del tema (HTML solo para listas o párrafos puntuales)
    secciones_extras: [{ titulo: '<<Título>>', html: '<p><<...>></p>' }],

    // 17. Relacionados (el último enlace lleva al índice)
    relacionados: [
        { titulo: '<<Otra ayuda>>', ruta: '<</otra_ayuda>>' },
        { titulo: 'Volver al índice de ayuda', ruta: '/ayuda_general' },
    ],

    // 7. Demo que replica la pantalla (una) o varias con posición
    demo: 'ayuda-demo-<<tema>>',
    demoProps: {},
    demos: [{ despues_de: 'botones', componente: 'ayuda-demo-<<otro>>', props: {}, titulo: '<<Título>>' }],
};
```

Registro en `resources/js/components/ayuda/datos/index.js`: `import <entidad> from './<entidad>.js';` y la clave `'<entidad>': <entidad>` en el objeto exportado.

### 9.2 Vista Blade mínima

```blade
{{-- resources/views/ayuda/<tema>.blade.php --}}
@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="<entidad>" :rutas='@json(["pantalla" => route("<<nombre-de-la-ruta>>")])'></ayuda-articulo>
    </div>
</div>

@endsection
```

Para dejarla funcionando, además: ruta en `routes/ayuda.php`, método de una línea en `AyudaController.php` (`return $this->returnAyudaView('ayuda.<tema>', "", "");`), enlace en el índice (`ayuda_general.blade.php` o `reportes.blade.php`), `<enod-help-button>` en la pantalla (4.3) y, si lleva demo nueva, componente en `resources/js/components/ayuda/`, registro en `resources/js/app.js`. **Siempre `npm run prod` y commit del compilado** (`public/js/app.js` y `public/mix-manifest.json`).

---

## 10. Cómo usar este estándar con la auditoría

La auditoría (AUD) dice **qué** hay que corregir; este estándar dice **cómo** y con qué checklist se sabe que quedó bien. El estándar **no decide por el usuario** el orden final ni las decisiones funcionales: propone un criterio y marca dónde hace falta una persona.

### 10.1 Orden de trabajo propuesto

1. **Primero, las 13 en NO PUBLICAR** (AUD 3 y AUD 4 "Críticos"): `gestionPermisos`, `crearOt`, `visualizarParteDiario`, `visualizarCertificados`, `gestionComitente`, `gestionContratistas`, `gestionFrentes`, `gestionStock`, `qr`, `dosimetriaOperador`, `dosimetriaRx`, `dosimetriaEstados`, `dosimetriaResumen`. Cada una se reescribe desde cero como artículo (sección 3) y entra al registro como `REQUIERE VALIDACIÓN FUNCIONAL` mientras tenga **[VALIDAR]**. **Qué se hace con la página mientras no se reescriba (ocultar, retirar, dejar) no lo define este estándar.**
2. **Después, las de problemas altos** dentro de `REQUIERE CORRECCIONES` y `REQUIERE VALIDACIÓN FUNCIONAL`, ordenadas por la columna "Prob." de AUD 2 (primero las que tienen más problemas altos y críticos). Candidatas por cantidad de problemas altos: `creacionRemito` (0/3/4/3), `generarInformes` y `generarInformesRi` (0/3/3/1), `asignarOperadores` y `asignarProcedimientos` (0/3), `asistencia` (0/3), `reportesEstadisticasSoldaduras` (0/3/4/3), `visualizarOt`, `VisualizarGestionUsuario`, `perfil` y `cambiarClave` (0/2 y 0/1; AUD 4 "Altos").
3. **Correcciones rápidas en lote**, sin decisión funcional (AUD 8.1): tildes y voseo, enlaces rotos, botones inexistentes en textos y demos, "Configuración > Roles", datos de muestra con apariencia real. Se pueden hacer en cualquier momento y no cambian el estado a "Lista para aprobación" por sí solas.
4. **Al final, las cercanas a aprobación** (`gestionEquipos`, `equipoEnInforme`, `gestionarRoles`, `guiaAccesoUsuario`, `guiaNoVeo`, `gestionInternoEquipos`; AUD 1): se completan con el checklist y se pasan a la persona responsable.

La persona responsable puede reordenar esta lista: los problemas que bloquean una decisión funcional (AUD 9) quedan en espera hasta que se resuelvan.

### 10.2 Cómo se corrige una ayuda (receta)

1. Leer la ficha de la ayuda en AUD 2, 4 y 5, y la pantalla real (componente Vue, validación del servidor y menú).
2. Armar la ayuda con la plantilla (sección 9: `datos/<entidad>.js` + vista mínima) y las reglas de las secciones 5 a 7; mover el texto fuera del controlador (o del Blade) a `datos/*.js` si era B, D o A.
3. Escribir en el registro (8.4) los **[VALIDAR]** que no se pudieron confirmar y **no** afirmarlos en el texto.
4. Pasar el checklist (8.1) y anotar evidencias.
5. Una persona distinta de quien la escribió la revisa (revisión técnica).
6. Compilar con `npm run prod` y commitear el compilado junto con el cambio.
7. Recién ahí pasa a `LISTA PARA APROBACIÓN`; la aprobación la da la persona responsable (8.3).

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

### 11.0 Decisiones ya tomadas por el usuario

**2026-12-21 (revierte la decisión del formato A del 2026-12-18):**

- **El formato base de las ayudas pasa a ser el artículo Vue** (`ayuda-articulo` + `datos/*.js`), el de las ayudas de Órdenes de trabajo ("diseño y mecanismo"). Las demás ayudas adoptan su estilo visual y su forma de mostrar las acciones. Crear OT, que había quedado en formato A, migra de vuelta a artículo. Esto reemplaza a "Formato A confirmado" (abajo) y responde de nuevo al punto 1 de la lista de abajo.
- Decisiones por defecto tomadas (el usuario las puede cambiar):
  1. Se migra **primero lo publicado** (B y D) y las **12 reescritas a formato A quedan para el final**.
  2. **Crear OT** vuelve a artículo con el contenido ya validado de `crear_ot.blade.php`; **no** se recupera el `ot.js` viejo, que afirmaba cosas falsas.
  3. Las **ayudas de partes** quedan en formato A hasta que su texto se estabilice.
  4. Se agregaron al componente `pasos`, `faq`, `no_veo`, `acceso`, demos múltiples (`demos`, `pasos[i].demo`), texto por perfil (`perfil`, `cliente`) y títulos configurables (`titulos`), todas claves opcionales y compatibles con los artículos existentes.
  5. **Cada cambio de texto exige `npm run prod`** y commitear `public/js/app.js` y `public/mix-manifest.json`.
- No cambian: rutas (`routes/ayuda.php`), permisos (constructor de `AyudaController` y middleware) ni los botones de ayuda de las pantallas.

**2026-12-18:**

- **(Revertida el 2026-12-21: ver arriba.) Formato A confirmado** como base para las ayudas nuevas y para las que se corrigen (sección 3.2). Las ayudas que no se tocan no se migran. Responde al punto 1 de la lista de abajo.
- **Las 13 ayudas en NO PUBLICAR se reescriben ya** (no quedan a la espera): `gestionPermisos`, `crearOt`, `visualizarParteDiario`, `visualizarCertificados`, `gestionComitente`, `gestionContratistas`, `gestionFrentes`, `gestionStock`, `qr`, `dosimetriaOperador`, `dosimetriaRx`, `dosimetriaEstados` y `dosimetriaResumen`. Responde al punto 8 de la lista de abajo.
- **El glosario [VALIDAR] (sección 5.4) lo confirma el usuario más adelante.** Mientras tanto las ayudas no inventan definiciones para esos términos: los usan sin definir solo si son imprescindibles, o explican lo que el código confirma. Responde al punto 7 de la lista de abajo.

### 11.1 Decisiones todavía abiertas

Este estándar propone una opción para cada punto, pero ninguno se implementa sin una decisión.

1. ~~Confirmar el formato A como base.~~ **Resuelta el 2026-12-21**: la base es el artículo Vue (11.0). Queda abierto el calendario de migración de las ayudas en otros formatos (3.3).
2. **Estilo del botón "Ir a la pantalla"**: hoy cada vista lo copia en un `<style>` (`certificados.blade.php:23-43`). Moverlo a `resources/css/estilos_ayuda.css` evitaría copias, pero es un cambio de código y no se hace en esta etapa.
3. **Botón "Volver" en los reportes**: el estándar lo pide (4.7); agregarlo cambia pantallas que el usuario ya aprobó visualmente.
4. **Variantes de panel `ayuda_panel--route|required|blocked`** (4.1): existen en la hoja y se usan por título en B y D, pero ninguna ayuda A las aplica todavía. Decidir si se adoptan.
5. **Dónde vive el registro de aprobación** (8.4): en este documento o en su propio archivo.
6. **Permisos de la ayuda frente a los de la pantalla** (6.4): qué es `enod` y si las ayudas deben seguir exigiéndolo; filtrar el índice por permiso; agregar `enod-help-button` en las 40 pantallas que tienen ayuda pero no botón (REL 2.3; AUD 5.5). Es una decisión de Sistemas y del funcional.
7. **Glosario**: responder los **[VALIDAR]** de la sección 5.4 (FST, OC, comitente, PM "magnetizables/magnéticas", pasadas Z/L/P, parte, certificado, remito, firmar, EPS/WPS, PQR, DDPPI, cuño, cordón, CM, dosimetría).
8. **Qué hacer con las 13 ayudas en NO PUBLICAR mientras no se reescriban** (10.1).
9. **Etiqueta de ayudas para perfil Cliente**: qué ayudas debe ver un usuario de cliente (AUD 9, funcional punto 6).
