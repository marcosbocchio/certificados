# UI Standard v1 (ENOD)

## Objetivo
Unificar la experiencia visual de la UI operativa ENOD para que acciones equivalentes se vean y se comporten igual.

## Reglas base
- Accion primaria: `btn btn-enod`.
- Accion secundaria: `btn btn-default` (o neutra equivalente).
- Accion de riesgo/destructiva: `btn-enod-danger` (o `btn-danger` donde aun no migre).

## Botones de formularios
- CTA principal de formulario: al final, abajo-derecha.
- Usar contenedor: `enod-form-actions enod-form-actions--end`.
- Si hay mas de una accion en footer/modal:
  - secundaria a la izquierda (`Cancelar`, `Volver`)
  - primaria a la derecha (`Guardar`, `Confirmar`, `Actualizar`)

## Color ENOD
- Color primario unificado: `--enod-color-primary` (amarillo ENOD).
- Evitar hardcode (`#F9CA33`, `#FDCA0B`, etc.) en componentes.
- Usar clases utilitarias (`btn-enod`, `enod-accent-bg`) y variables CSS.

## Estados
- Primaria deshabilitada: conservar estilo ENOD con opacidad y cursor bloqueado.
- Focus visible en botones de accion (accesibilidad minima).

## Reportes (`/area/enod/reportes/*`)
Decisiones tomadas en Reporte Partes (2026-12-17). Regla general: copiar el patron de las pantallas existentes; no inventar barras, clases ni estilos nuevos.
- Layout: box de filtros a la izquierda (`col-md-3`) y pestaña + box `Detalle` a la derecha (`col-md-9`).
- Pestañas: la columna derecha lleva la clase `reporte-tabs`, para que la pestaña quede a la altura del borde superior de la box de filtros. Sin ella, la libreria de tabs agrega 4em arriba.
- Exportar: un unico boton `Exportar` desplegable (`btn-group` + `btn btn-default dropdown-toggle` + `dropdown-menu`, como el menu Certificado de ot-certificados) con las opciones `PDF` y `Excel`, arriba del box `Detalle`, en gris neutro. Ambas exportan todos los resultados de la ultima busqueda. **No** usar `btn-enod`: el amarillo queda para acciones primarias como Buscar o Guardar.
- Paginado: fuera del box y de las pestañas (despues de `</tabs>`), con los textos de los demas reportes (`< Previous` / `Next >`).
- Tabla: `table table-striped table-condensed` (o `table-hover`) dentro de `table-responsive`. Para columnas responsive con base fija, usar `min-width` por columna.
- Seleccion multiple: Partes ya no la usa (tabla de solo lectura). Si un reporte la necesita: patron de `abm-maestro/documentaciones/table-documentaciones.vue`, con la casilla "todos" sola en el `<th>` de la primera columna y la accion deshabilitada sin seleccion.
- Ayuda de cada reporte: formato base = articulo Vue (`<ayuda-articulo>` + `resources/js/components/ayuda/datos/*.js`), con componentes demo interactivos `ayuda-demo-*` que replican la pantalla real (decision del 2026-12-21; las ayudas de reportes que siguen en Blade, como `costuras.blade.php`, se migran por etapas). Se abre con `<enod-help-button>` en la vista del reporte, ruta en `routes/ayuda.php` y link en el indice `ayuda/reportes.blade.php`. Cada cambio de texto requiere `npm run prod`.
- Redaccion, estructura y revision de las ayudas (reportes y demas): ver `docs/estandar-ayudas-enod.md`.

## Checklist rapido por pantalla
1. Guardar/Actualizar/Confirmar usa `btn-enod`.
2. CTA principal al final del formulario, alineada a la derecha.
3. Orden correcto de acciones (secundaria izquierda, primaria derecha).
4. Sin hardcode de color ENOD en inline style.
