# Relevamiento del sistema de ayuda ENOD (estado al 2026-12-18, rama `testing`)

Solo lectura. Nada se modificó en el repo. Marcas: **[HECHO]** = comprobado en código/registros; **[HIPÓTESIS]** = inferido. Rutas relativas a `C:/laragon/www/rusoft/certificados`. Los números salen de 5 relevamientos independientes; los conteos base los reverifiqué (ver nota de verificación al final de la sección 9).

---

## 1. Resumen: cómo funciona hoy el sistema de ayuda

- **[HECHO]** Hay 72 rutas GET de ayuda en `routes/ayuda.php`, todas dentro de un único grupo con middleware `auth` (`routes/ayuda.php:3`). Se cargan en `app/Providers/RouteServiceProvider.php:79-83`. Ninguna ruta lleva permiso.
- **[HECHO]** El permiso se aplica solo en el constructor de `app/Http/Controllers/AyudaController.php:11-21` (3358 líneas): `Sistemas|enod` para crear OT, asignar operadores/soldadores/vehículos y generar informes (general, RI, LP, PM, US); y `Sistemas|M_roles|M_roles_edita|M_usuarios|M_usuarios_edita` para las 4 guías de roles. Las otras ~60 ayudas las abre cualquier usuario logueado.
- **[HECHO]** Las 72 rutas son: 5 que devuelven el índice general (`ayuda_general` + 4 alias), 1 redirect (`ayuda_guia_roles`) y 66 con contenido propio.
- **[HECHO]** Entrada al sistema: (a) el item "AYUDA GENERAL" del menú lateral (`resources/views/layouts/enod/partials/sidebar-menu.blade.php:396`), que lleva al índice `resources/views/ayuda/ayuda_general.blade.php` + `resources/js/components/ayuda/ayuda-indice.vue` (buscador, chips, tarjetas); y (b) el botón contextual `<enod-help-button url="...">` (`resources/js/components/enod-help-button.vue`, registrado en `resources/js/app.js:395`), que al montarse se mueve al `.content-header` y se muestra como píldora amarilla "Ayuda" con ícono `fa-question-circle`.
- **[HECHO]** El botón está en solo 19 vistas Blade.
- **[HECHO]** El contenido vive en cuatro lugares y conviven **cuatro generaciones de página** de ayuda (sección 5): Blade escrita a mano (reportes), Blade + "resumen funcional" armado desde arrays PHP del controlador + demo Vue, `intro_simple` (texto 100% desde arrays del controlador), y artículos Vue (`ayuda-articulo`) con datos en `resources/js/components/ayuda/datos/*.js`.
- **[HECHO]** No existe ningún registro de aprobación, estado de revisión, versión ni fecha de validación de ninguna ayuda (código, vistas, rutas, docs, mensajes de commit). Ninguna ayuda se puede confirmar como aprobada.
- **[HECHO]** Los docs de seguimiento (`docs/ayuda-enod-auditoria.md`, `docs/ayuda-enod-backlog.md`) son de un solo commit (`48088fb5`, 2026-03-16) y están desactualizados respecto del código.
- **[HECHO]** Hay código muerto relacionado: 14 vistas `en_construccion` huérfanas, `resources/views/ayuda.blade.php`, `resources/views/cambiar_clave.blade.php` y el partial `layouts/enod/partials/help-back.blade.php`.

---

## 2. Inventario de pantallas con su estado de ayuda

Criterios: **Botón** = la pantalla real renderiza `<enod-help-button>`. **Ayuda** = existe ruta + contenido servible. **Índice** = enlazada desde `ayuda_general.blade.php`. No se ejecutó la app ni se abrió navegador: "visible" significa "el código lo renderiza". Formato de ayuda: **V** = artículo Vue (`ayuda-articulo`), **R** = Blade + resumen funcional + demo, **I** = `intro_simple`, **H** = Blade a mano de reportes. Líneas de ruta: `routes/ayuda.php`.

### 2.1 Entradas del menú lateral (63)

| Módulo | Pantalla (ruta) | Ayuda (ruta:línea, formato) | Botón en pantalla | Observaciones |
|---|---|---|---|---|
| Tablero | Tablero principal (`dashboard`) | `ayuda-tablero-principal` :6 → índice general | Sí (`dashboard.blade.php:7`) | El botón abre el índice, no una ayuda del tablero |
| Maestros | Usuarios | `ayuda-gestion-usuario` :31, R | Sí (`usuarios.blade.php:6`) | Con demos |
| Maestros | Frentes | `ayuda-gestion-frentes` :52, I | No | |
| Maestros | Clientes | `ayuda-gestion-cliente` :38, I | No | |
| Maestros | Proveedores | `ayuda-gestion-proveedores` :51, I | No | |
| Maestros | Comitente (`contratistas`) | `ayuda-gestion-comitente` :39 y `ayuda-gestion-contratistas` :55, I | No | Dos ayudas con enfoques distintos para una pantalla |
| Maestros | Materiales | :45, I | No | |
| Maestros | Norma ensayos / Normas Fabricación / Norma Evaluaciones (3 entradas) | `ayuda-gestion-normas` :35, I | No | Una ayuda para 3 pantallas |
| Maestros | Documentaciones | :40, I | No | |
| Maestros | Unidades de Medidas | :49, I | No | |
| Maestros | Medidas | :36, I | No | |
| Maestros | Productos | :46, I | No | |
| Maestros | Servicios | :47, I | No | |
| Maestros | Soldadores | :48, I | No | |
| Maestros | Plantas | :54, I | No | |
| Maestros | Campanas | Ninguna | No | Sin ayuda |
| Maestros | Bombas | Ninguna | No | Sin ayuda |
| Maestros | Equipos | `ayuda-gestion-equipos` :41, V | Sí (`equipos.blade.php:7`) | |
| Maestros | Tipos Equipamiento | Ninguna | No | Sin ayuda (comparte permiso `M_interno_equipos`) |
| Maestros | Interno Equipos | :43, V | Sí (`interno_equipos.blade.php:7`) | |
| Maestros | Fuentes | :42, I | No | |
| Maestros | Interno Fuentes | :37, I | No | |
| Maestros | Agente Acoplamiento | Ninguna | No | Sin ayuda |
| Maestros | Vehículos | :53, I | No | |
| Maestros | Modelos 3D | `ayuda-modelos-3d` :77, I | No | |
| Maestros | Roles | `ayuda-gestionar-roles` :50, V | Sí (`roles.blade.php:6`) | Ayuda restringida por permiso |
| Maestros | Permisos | `ayuda-gestion-permisos` :59, I | Sí (`permisos.blade.php:6`) | |
| Remisiones | Listado de remitos | `ayuda-creacion-remito` :34, R | No | |
| Stock | Compras / Stock (2 entradas) | `ayuda-stock` :60, I | No | Una ayuda para 2 |
| Asistencias | 6 entradas (carga, resumen y pago de horas y servicios extras) | `ayuda-asistencia` :61, I | No | Una ayuda para 6 |
| Dosimetría | Activar Operador | Ninguna | No | Sin ayuda |
| Dosimetría | Operador | :63, I | No | |
| Dosimetría | RX | :64, I | No | |
| Dosimetría | Estados | :65, I | No | |
| Dosimetría | Historial Operadores | :67, I | No | |
| Dosimetría | Resumen | :66, I | No | |
| Dosimetría | Reporte Alta/Baja (PDF) | Ninguna | No | Es un PDF |
| Notificaciones | Ver notificaciones / Alarmas / Asignar Alarmas (3) | `ayuda-notificaciones` :76, I | No | Una ayuda para 3 |
| Reportes | Estadísticas soldaduras | :69, H | Sí (`soldadores/estadisticas_soldaduras.blade.php:6`) | |
| Reportes | Costuras | :70, H | Sí (`costuras/costuras.blade.php:6`) | |
| Reportes | Certificados | :72, H | Sí (`reporte-certificados/certificados.blade.php:7`) | Solo en `testing` |
| Reportes | Partes | :71, H | Sí (`reporte-partes/partes.blade.php:7`) | Solo en `testing` |
| Reportes | Interno equipos, Elementos, Placas, Resumen certificado, Entrega EPP, placas entregas, Infomres sin parte (7) | Ninguna | No | Sin ayuda; el hub `ayuda-reportes` :68 lista solo 4 reportes |
| QR | Interno equipos / Vehículos (2) | `ayuda-qr` :73, I | No | Una ayuda para 2 |
| Multimedia | Gestionar contenido | :74, I | No | |
| Multimedia | Visualizar contenido | :75, I | No | |

### 2.2 Pantallas fuera del menú lateral

| Módulo | Pantalla (ruta) | Ayuda | Botón | Observaciones |
|---|---|---|---|---|
| OT | Crear/editar OT | `ayuda-crear-ot` :13, V | Sí (`ots/index.blade.php:16`; `ots/edit` no) | Ayuda restringida a `Sistemas|enod` |
| OT | Operarios | :14, V | Sí (`ot-operarios/index.blade.php:6`) | Restringida a `enod` |
| OT | Soldadores | :16, V | Sí (`ot-soldadores/index.blade.php:6`) | Restringida a `enod` |
| OT | Procedimientos | :18, V | Sí (`ot-procedimientos/index.blade.php:9`) | Sin restricción en controlador |
| OT | Documentaciones | `ayuda-asignar-vehiculos` :17, V | Sí (`ot-documentaciones/index.blade.php:6`) | |
| OT | Internos de equipo | Ninguna propia | Sí (`ot-interno-equipos/index.blade.php:6`) | **El botón abre la ayuda de vehículos** |
| OT | Informes (listado) | `ayuda-generar-informes` :21, R | Sí (`ot-informes/index.blade.php:8`) | |
| OT | Informe RI | :22, R | No | Enlazada solo desde 2 ayudas de reportes |
| OT | Informes PM / LP / US | :23, :24, :25, R | No | Sin ningún enlace entrante |
| OT | Informe RD | Sin página propia | No | Solo mencionado en `generar_informes` |
| OT | Informes TT, CV, RG, PMI, DZ | Ninguna | No | Sin ayuda |
| OT | Visualizar informes (PDF) | `ayuda-visualizar-informes` :26, R | No | |
| OT | Partes (listado) / crear-editar parte | :27, R | Sí en listado (`ot-partes/index.blade.php:6`); no en crear/editar | |
| OT | Visualizar partes | :28, R | No | Solo por índice |
| OT | Certificados (listado) / crear-editar | :29, R | Sí en listado (`ot-certificados/index.blade.php:6`); no en crear/editar | |
| OT | Visualizar certificados | :30, R | No | Solo por índice |
| Remitos | Crear/editar remito | `ayuda-creacion-remito` :34, R | No | |
| Perfil | Perfil | `ayuda-perfil` :32, I | No | |
| Transversales | Cambiar contraseña, buscar en formularios | :10, :11, R | n/a | Temas, no pantallas |
| Transversales | Visualizar OT y variantes `visualizar-*` (doc. operadores, procedimientos, vehículos) | :12, :15, :19, :20, V | No | Ninguna pantalla enlaza a ellas |
| Transversales | Equipo en informe | :44, V | n/a | Concepto que cruza equipos e informes |
| Transversales | Guías de acceso de usuario / "no veo" | :57, :58, V | n/a | Restringidas a admin de roles/usuarios; `ayuda_guia_roles` :56 es redirect |
| Operación | EPP / asignación de ropa | `ayuda-epp` :62, I | No | |
| Varios | Documentos escaneados, placas por informe, documentación de OT, informes importados, institucionales, descargas, `limpiar`, `pruebaInformes` | Ninguna | No | Sin ayuda |

### 2.3 Totales

| Concepto | Cantidad |
|---|---|
| Rutas GET de ayuda | 72 |
| Con contenido propio | 66 |
| Alias del índice general / índice / redirect | 4 / 1 / 1 |
| Formato V (`ayuda-articulo`, datos JS) | 15 rutas |
| Formato R (Blade + resumen funcional + demo) | 14 rutas |
| Formato I (`intro_simple`, solo texto) | 32 rutas (solo 6 con `demo_table`) |
| Formato H (reportes, Blade a mano) | 5 (hub + 4 reportes) |
| Páginas "en construcción" servidas | 0 |
| Vistas `en_construccion` huérfanas | 14 |
| Vistas Blade con `<enod-help-button>` | 19 |
| Entradas de menú que llevan a una pantalla | 63 |
| ... con botón de ayuda | 10 (el tablero cuenta 1) |
| ... con ayuda real pero sin botón | 40 |
| ... sin ninguna ayuda propia | 13 |
| Botones con destino cuestionable | 2 (tablero → índice; OT Internos de equipo → vehículos) |
| Ayudas aprobadas confirmadas | 0 (no hay registro) |

Las 13 entradas de menú sin ayuda: Campanas, Bombas, Tipos Equipamiento, Agente Acoplamiento, Activar Operador, Reporte Alta/Baja, y los reportes Interno equipos, Elementos, Placas, Resumen certificado, Entrega EPP, placas entregas, Infomres sin parte.

**[HECHO]** Las 19 vistas con botón: `dashboard`, `usuarios`, `equipos`, `interno_equipos`, `roles`, `permisos`, `ots/index`, `ot-operarios`, `ot-soldadores`, `ot-procedimientos`, `ot-documentaciones`, `ot-interno-equipos`, `ot-informes`, `ot-partes`, `ot-certificados`, `costuras/costuras`, `soldadores/estadisticas_soldaduras`, `reporte-certificados/certificados`, `reporte-partes/partes`.

**[HIPÓTESIS]** Pantallas con ayuda real pero sin botón (40 de las 63) probablemente son descubribles solo vía el índice del menú lateral.

---

## 3. Ayudas publicadas y aprobadas vs pendientes

### 3.1 Aprobadas

**[HECHO] No hay ningún registro de aprobación para ninguna ayuda.** No hay flag, estado, campo, tabla ni columna de "aprobada/revisada/publicada" en `routes/ayuda.php`, `AyudaController.php`, `resources/views/ayuda/`, `datos/*.js` ni `docs/ayuda-enod-*.md`. El grep de aprobación/borrador/revisión solo encuentra contenido funcional del negocio (costuras "aprobada/rechazada" en `reportes/costuras.blade.php`, "Borrador" de remito en `AyudaController.php:978-1028`, badges "Pendiente" de demos). `git log --all --grep` por aprobación/validación sobre archivos de ayuda: 0 commits. Mensajes de commit genéricos ("ayudas", "ayuda", "mejoras", "update_ayuda", "compilado").

**Existir ≠ estar aprobada.** Para las 66 ayudas con contenido, la aprobación es: **no se puede confirmar**. Lo máximo comprobable es si el código existe, está en `testing` y está en `origin/produccion`. No se verificó si hubo revisión fuera de git (chat, mail, reuniones) ni si el servidor desplegado coincide con `origin/produccion` (no se accedió a servidores).

El único registro cercano es una lista de pendientes de validación, no de aprobados: `docs/ayuda-enod-backlog.md` ("Necesita Validacion Funcional", ~líneas 22-26: remitos, firmas/revisiones, partes/certificados, notificaciones). Tampoco registra que se haya validado ninguno.

### 3.2 Publicadas (en código)

- **[HECHO]** `origin/produccion` = `2d034fd5` (2026-12-18); la local `produccion` coincide. Todo el conjunto de ayuda es idéntico en `origin/produccion` y `testing`, salvo lo siguiente.
- **[HECHO]** Solo en `testing` (no en producción): las ayudas de reportes de **Partes** y **Certificados** (`resources/views/ayuda/reportes/partes.blade.php`, `certificados.blade.php`), sus 4 demos (`ayuda-demo-partes-filtros`, `ayuda-demo-certificados-filtros`, `ayuda-demo-tabla-reporte-partes`, `ayuda-demo-tabla-reporte-certificados`), 2 rutas (`routes/ayuda.php:71-72`), 2 líneas en `reportes.blade.php`, el `enod-help-button` en sus dos pantallas y la sección de `docs/ui-standard-v1.md`. Última modificación 2026-12-17 (commits `5b6c87da`, `738192ea`, `326be273`, `8d34404e`, entre otros): siguen en iteración activa.
- **[HECHO]** Las demás 64 ayudas con contenido están publicadas en producción en el sentido de "el código está en `origin/produccion`". El código no distingue borrador de publicada: si la ruta existe y llega a la rama, queda accesible a cualquier autenticado.
- **[HIPÓTESIS]** La ayuda de Certificados describe el estado de facturación, que depende de `docs/sql/2026-12-17-certificado-facturas.sql`. Si la ayuda llega a producción sin esa migración, describiría algo inexistente. No verifiqué cómo se aplican los SQL de `docs/sql/`.

### 3.3 Pendientes

- **[HECHO]** Sin ayuda: las 13 entradas de menú listadas arriba, los informes TT/CV/RG/PMI/DZ, RD (solo mención), y las pantallas varias de 2.2.
- **[HECHO]** Pendientes visuales no visibles: los artículos formato I declaran capturas/GIF pendientes en `$visuals` (ej. `AyudaController.php:1089-1090`, `:1344-1345`, `:2743-2746`), pero `intro_simple.blade.php:14` lee `meta.show_visuals` con default `false` y ningún controlador lo pone en `true`. Además, `reportes/estadisticas_soldaduras.blade.php:159,204` conserva comentarios `IMAGEN A AGREGAR`.
- **[HECHO]** Los docs de seguimiento no sirven como fuente de estado: `docs/ayuda-enod-backlog.md` lista como "Listo para redactar" 15 maestros que hoy ya tienen ayuda formato I; `docs/ayuda-enod-auditoria.md` cuenta "41 vistas" y "22 introductorias / 15 faltantes", y omite los reportes, las guías de roles y `equipo_en_informe`.
- **[HECHO]** Pendiente de validación funcional según backlog: remitos, firmas/revisiones, partes/certificados, notificaciones.

---

## 4. Relación entre pantallas, permisos y contenido visible

Los roles/permisos reales viven en la base de datos, que no se consultó. Lo que sigue sale de código, migraciones y seeders.

### 4.1 Mecanismos de acceso

| Mecanismo | Cita | Qué hace |
|---|---|---|
| Rol `Sistemas` pasa todo | `app/Providers/AuthServiceProvider.php:27-29` (`Gate::before`) | Vale para `can()` y `@can` |
| Permisos al front | `resources/views/layouts/enod/master.blade.php:90` | Sistemas recibe `Permission::all()` |
| `$can` en Vue | `resources/js/mixins/permissions.vue:4` | Busca en `Laravel.permissions` |
| `puedeAlguno` | `app/User.php:21-30` | Alguno de una lista de permisos |
| Visibilidad de OTs | `app/Ots.php:23-63` | Cliente: solo `ot_usuarios_clientes`; `O_todas_las_ots`: todas; resto: solo donde figura en `ot_operarios` |
| Middleware `ot.acceso` | `app/Http/Middleware/AccesoOt.php:14-35`, `routes/web.php:19` | 403 si la ruta lleva `ot_id`/`id_ot`/`ot` y no puede ver esa OT. **No aplica al grupo de ayuda** |
| Permisos por pantalla | `role_or_permission:Sistemas|<permiso>` en el constructor de cada controlador (82 usos) | Ninguno en `routes/web.php` |
| Cliente | `app/Http/Controllers/Controller.php:33-40` (`resolverClienteId`) | Fuerza su propio cliente |
| 403 | `resources/views/errors/403.blade.php:22-31` | Ofrece "Ver guía de roles" solo con `puedeAlguno([M_roles…])` |

### 4.2 Pantallas con botón: permiso real vs acceso a la ayuda

| Pantalla | Permiso real de la pantalla | Quién abre la ayuda | Observación |
|---|---|---|---|
| Tablero | solo `auth` | cualquier logueado | Abre el índice |
| Crear OT | `Sistemas|O_alta` (`OtsController.php:32`) | `Sistemas|enod` | **Permiso distinto** |
| OT Operarios | `T_operador_acceder/actualiza` (`OtOperariosController.php:18-19`) | `enod` | Quien tiene `T_operador_*` sin `enod` ve el botón y recibe 403 |
| OT Soldadores | sin `role_or_permission` en el controlador; `T_soldadores_acceder` en el catálogo | `enod` | **[HIPÓTESIS]** chequeo en Vue, no verificado |
| OT Procedimientos | `T_proc_acceder/edita` | **sin restricción** (no está en la lista) | El índice la oculta con `can('enod')`; la URL directa abre |
| OT Documentaciones | `T_doc_acceder/actualiza` | `enod` | |
| OT Internos de equipo | `T_equipos_acceder/actualiza` | `enod` | Botón apunta a la ayuda de vehículos |
| OT Informes | `T_informes_acceder`; editar `T_informes_edita` | `enod` | Quien solo lee informes puede no tener `enod` |
| OT Partes | `T_partes_acceder/edita` | **sin restricción** | Índice la oculta con `can('enod')` |
| OT Certificados | `T_certif_acceder/edita` | **sin restricción** | Ídem |
| Equipos | `M_equipos` | cualquier logueado | |
| Interno equipos | `M_interno_equipos` (también abre Tipos de equipamiento) | cualquier logueado | |
| Usuarios | `M_usuarios` | cualquier logueado (la guía de acceso sí está restringida) | |
| Roles | `M_roles`; guardar `M_roles_edita` | restringida (`gestionarRoles`) | Mejor resuelta para permisos |
| Permisos | `M_permisos/M_permisos_edita` | **sin restricción** | Cualquier logueado abre la ayuda |
| Estadísticas soldaduras | `R_estadisticas_soldaduras` | cualquier logueado | Variante Cliente en la ayuda |
| Costuras | `R_costuras` | cualquier logueado | Variante Cliente |
| Partes (reporte) | `R_certificados_partes` | cualquier logueado | Variante Cliente |
| Certificados (reporte) | `R_certificados_partes`; facturar `T_certif_edita` | cualquier logueado | **Sin variante Cliente** |

### 4.3 Qué ve cada tipo de usuario

- **[HECHO]** Rol **Sistemas**: pasa todos los controles y recibe todos los permisos.
- **[HECHO]** **Administradores de usuarios/roles**: ven la tarjeta "Roles y accesos" (`ayuda_general.blade.php:131-146`, `puedeAlguno([...M_roles...M_usuarios...])`) y las guías, que ocultan secciones con `$can` (`ayuda-articulo.vue:250-257`) y muestran un aviso "Algunas partes de esta guía no se muestran" (`ayuda-articulo.vue:35-39`).
- **[HECHO]** **Personal con `enod`**: ve los enlaces de OT y documentos en el índice (`ayuda_general.blade.php`, `can('enod')`).
- **[HECHO]** **Personal sin `O_todas_las_ots`**: ve solo OTs donde figura como operador/ayudante. Está explicado solo en `guia-no-veo.js:30-33` y `visualizar-ot.js:40-41`.
- **[HECHO]** **Cliente**: ve solo OTs de `ot_usuarios_clientes`, y los reportes fuerzan su cliente. La ayuda lo explica en costuras, estadísticas y partes; **no en certificados**. En el índice ve casi todos los enlaces (maestros, dosimetría, stock, asistencia) y puede abrirlos sin restricción.
- **[HIPÓTESIS]** Un Cliente normalmente no tiene `enod`, por lo que no vería las guías de crear OT/informes, pero sí abriría `ayuda_gestion_permisos`, `ayuda_gestion_cliente`, `ayuda_gestion_usuario`. No se verificaron los permisos reales de esos usuarios.
- **[HECHO]** Roles que existen en el repo: el seeder `database/seeds/RolesAndPermissionsSeeder.php:30-37` crea Sistemas, Admin, Cliente, Operador (con permisos que no coinciden con los actuales; **[HIPÓTESIS]** seeder antiguo); la migración `database/migrations/2026_11_04_000000_create_permiso_o_todas_las_ots.php:12-17` crea `O_todas_las_ots` y el rol `Ve-todas-las-OT`. El permiso `enod` y los roles `Visualiza OT` y `Operador completo` no se crean en ningún seeder ni migración del repo; solo aparecen como nombre en código/ayuda. No verificable sin la base.

### 4.4 ¿La ayuda explica las diferencias de permisos?

- **[HECHO]** Solo en dos lugares: las 4 ayudas de reportes (`@if($user->hasRole('Cliente'))` y `@can` en el botón "Ir al reporte real") y las 3 guías de roles Vue (`permiso:` por sección).
- **[HECHO]** Las ayudas del resto (el grueso de `AyudaController.php`) no adaptan nada y usan frases genéricas ("según permisos", "perfil", "permiso de asignación"; `AyudaController.php:416, 574, 618, 844, 922, 1045, 1070, 1201, 1643`) sin nombrar el permiso ni decir qué hacer si falta.
- **[HECHO]** Dosimetría: la ayuda no explica los permisos `_Admin` (`D_operador_Admin` bloquea el selector de operador en `dosimetria-operador.vue:9`; `D_resumen_Admin` filtra en `dosimetria-resumen.vue:516`; `D_activa_operador_Admin` en `operador-periodo.vue:25`). Solo el catálogo `permisos-catalogo.js:126,130` los describe.
- **[HECHO]** Estadísticas de soldaduras dice siempre "cuatro pestañas" (`reportes/estadisticas_soldaduras.blade.php:190,195`), pero la UI muestra cada pestaña según permiso (`estadisticas-soldaduras.vue:136,273,361,435`: `R_indices_de_rechazos`, `R_defectologia`, `R_defectologia_produccion`, `R_indicaciones`). La ayuda solo menciona "puede ser un tema de permisos" (`:592`).
- **[HECHO]** `ayuda_gestion_permisos` usa de ejemplo `enod` y `certificados.ver` (`AyudaController.php:2711-2724`); `certificados.ver` no aparece en código ni catálogo. **[HIPÓTESIS]** ejemplo ficticio, pero no se consultó la base.
- **[HECHO]** No hay en ninguna ayuda de pantalla común un "si no te aparece este botón, falta un permiso". La guía `ayuda_guia_no_veo` existe pero está restringida a administradores (`AyudaController.php:19`).

### 4.5 Desajustes entre permisos del código y del menú

- **[HECHO]** "Resumen certificado": menú con `R_resumen_certificado` (`sidebar-menu.blade.php:290`), controlador exige `R_placas` (`ReporteResumenCertificadoController.php:17`). El catálogo ya lo aclara (`permisos-catalogo.js:105-106`).
- **[HECHO]** Bombas/Campañas: menú con `M_bombas`/`M_campanas` (`sidebar-menu.blade.php:92-97`), controladores exigen `M_fuentes` (`BombasController.php:17`, `CampanasController.php:17`).
- **[HECHO]** Dosimetría: `DosimetriaOperadorController.php:16` usa `Sistemas Admin|D_operador` y `DosimetriaResumenController.php:13` usa `Sistemas |D_resumen` (strings que no son el rol `Sistemas`). **[HIPÓTESIS]** con `RoleOrPermissionMiddleware` (usa `hasAnyRole`, no el Gate), un usuario con solo el rol Sistemas podría recibir 403. No probado.
- **[HECHO]** Sin middleware en el controlador (dependen solo de que el menú los oculte): Frentes, Plantas, Modelos 3D, Placas usadas, Informes sin parte, Asignación de ropa; Remitos y Asistencia con lista `only` que no cubre las acciones usadas (`RemitosController.php:25-26`, `AsistenciaController.php:26`).
- **[HECHO]** `M_tipos_equipamiento` abre la pantalla pero el menú la muestra con `M_interno_equipos` (`sidebar-menu.blade.php:104-106`).

---

## 5. Componentes y convenciones visuales existentes

### 5.1 Cuatro generaciones que conviven

| Gen. | Descripción | Archivos | Cantidad |
|---|---|---|---|
| **A. Reportes, Blade a mano** | `.ayuda_enod` + `.ayuda_hero` + `.ayuda_section > .ayuda_panel`, `<style>` inline, demos Vue, sin `enod-back-button` ni `#app` propio | `resources/views/ayuda/reportes/{certificados,partes,costuras,estadisticas_soldaduras}.blade.php` + `reportes.blade.php` (hub) | 4 + 1 |
| **B. Blade + resumen funcional + demo Vue** | Hero fijo + `@include('ayuda.partials.functional_summary')` + panel "Asi se ve la pantalla" con demo. Datos desde arrays del controlador (`functionalSections`, `legacyFunctionalSummary`) | `cambiar_clave`, `buscar_formularios`, `gestion_usuario`, `generar_informes` (+RI/PM/LP/US), `visualizacion_infomres`, `crear/visualizar_parte_diario`, `crear/visualizar_certificados`, `creacion_remito` | 14 rutas |
| **C. Vue `ayuda-articulo`** | Wrapper de 11 líneas con `entidad`; contenido en JS | `resources/js/components/ayuda/comunes/ayuda-articulo.vue` (498 líneas), `datos/*.js` (14 archivos, índice en `datos/index.js`), 13 vistas con `<ayuda-articulo>` + `guia.blade.php` genérica | 15 rutas |
| **D. `intro_simple`** | Vista única; contenido 100% en arrays de `returnAyudaIntroView` (`AyudaController.php:90-113`). Incluye "Antes de seguir", secciones, relacionados | `resources/views/ayuda/intro_simple.blade.php` | 32 rutas |
| **E. En construcción** | 14 archivos de 1 línea con `@include('ayuda.partials.en_construccion')` | **No servidas** (huérfanas) | 14 |

### 5.2 Piezas reutilizadas

- **[HECHO]** Controlador: `returnAyudaView` (`AyudaController.php:70-88`), `returnAyudaIntroView` (`:90-113`), `bloqueEquipoPara` (`:29-68`), `functionalSections` (`:115`), `legacyFunctionalSummary` (`:217`).
- **[HECHO]** Partials Blade: `partials/action_items.blade.php` (botones demo; elige clase e ícono por palabra clave del texto), `partials/demo_table.blade.php`, `partials/functional_summary.blade.php`, `partials/en_construccion.blade.php`.
- **[HECHO]** Vue comunes: `ayuda-seccion`, `ayuda-callout`, `ayuda-tabla-campos`, `-dependencias`, `-estados`, `-errores`, `-impacto`, `ayuda-relacionados`, `ayuda-flujo-documental`, `ayuda-chip-metodo`, `ayuda-guia-pasos`, `ayuda-guia-permisos`, `ayuda-guia-matriz`; catálogo `datos/permisos-catalogo.js`.
- **[HECHO]** Demos: 46 archivos `ayuda-demo-*.vue` en `resources/js/components/ayuda/` más componentes `ayuda-equipo-*` / `ayuda-interno-baja` y `abm-config.js`, registrados en `resources/js/app.js` (~líneas 316-395).
- **[HECHO]** Layout: todas extienden `layouts.enod.master` con `@section('contenido')`; CSS global `public/css/estilos_ayuda.css` (una línea minificada) cargado en `master.blade.php:43`.
- **[HECHO]** Botón de ayuda: `enod-help-button.vue`; botón de regreso: `enod-back-button` (`fallback-url="/ayuda_general"`) en B, C y E; ausente en A y D.

### 5.3 Estilo visual (CSS global `estilos_ayuda.css`)

- **[HECHO]** Contenedor `.ayuda_enod` (Montserrat, `#2b2f33`, máx 980px, centrado); `.ayuda_enod_intro` para intro.
- **[HECHO]** `h1` 26px con borde inferior 3px amarillo `#fc0`; `h2`/`.ayuda_panel_title` 18px; `h3` 14px mayúsculas gris; párrafos y `li` 14px, `line-height` 1.7, `#4c5661`.
- **[HECHO]** Hero con fondo blanco y borde izquierdo 3px amarillo; paneles con variantes `ayuda_panel--route`, `--required`, `--blocked`, decididas comparando el texto exacto del título.
- **[HECHO]** Botones demo con las clases reales del sistema: `btn btn-enod` (guardar, nuevo, buscar, filtrar), `btn-warning` (editar), `btn-enod-danger` (eliminar), `btn-default` (otros), siempre `btn-sm`; íconos Font Awesome 4 (y un `glyphicon-pencil` para firmar).
- **[HECHO]** Tablas demo `.ayuda_demo_table` con badges `ayuda_demo_badge--success|warning|danger|muted|default`.
- **[HECHO]** Paleta: amarillo `#fc0`/`#FFCC00`, grises `#1a1a1a #4c5661 #6b7280 #e5e7eb #eef0f3`.
- **[HECHO]** Botón Ayuda: píldora (`border-radius: 999px`), `btn btn-enod`, ícono `fa-question-circle`, texto "Ayuda" (oculto en pantallas ≤480px), `title` "Ver ayuda de esta pantalla".

### 5.4 Cómo se mantiene (y no) la coherencia

- **[HECHO]** Mecanismos reales: una hoja global con prefijo `ayuda_`; reutilización de clases de botón reales; demos que replican pantallas; layout común.
- **[HECHO]** No garantizan coherencia: la generación C usa su propio CSS `scoped` y vocabulario (`ayuda_articulo_*`, `ayuda_bloque_*`, `ayuda_indice_*`, `.ayuda_boton_demo`) que no está en `estilos_ayuda.css`; cada reporte copia su propio `<style>`; en reportes la coherencia es por convención de copiar `costuras.blade.php` (`docs/ui-standard-v1.md:35`).
- **[HECHO]** Hay **tres botones "ir a la pantalla real"**: píldora naranja `#d99000` "Ir al reporte real" (A, `<style>` copiado 4 veces: `reportes/certificados.blade.php:24-43`, `costuras.blade.php:39-58`, `partes.blade.php:33-52`, `estadisticas_soldaduras.blade.php:39-58`), amarillo radio 6px "Ir al sistema" (C, `ayuda-articulo.vue:325-347`) y ninguno (B, D).
- **[HIPÓTESIS]** Hay dos "looks" perceptibles (A/B/D/E texto con hero lateral amarillo vs. C tarjeta `box-custom-enod`); no verificado en navegador.

---

## 6. Comprensión para usuarios no técnicos

Puntajes 1-5 son un criterio de evaluación, no un dato medible. Falta evaluar `docs/manuales/Manual_Estadisticas_Soldaduras.docx` (binario, no leído).

### 6.1 Resumen

- **[HECHO]** Lo mejor: ayudas Vue (`ot.js`, `guia-no-veo.js`, `gestionar-roles.js`) e índices. Usan voseo con tildes, metáforas cotidianas ("La OT es la 'carpeta' del trabajo", `ot.js:5`), formato "mensaje que ves → causa → solución" y ejemplos con nombre propio.
- **[HECHO]** Lo más débil: los textos de arrays del controlador (formatos B/D), con vocabulario de sistema ("maestro", "circuito", "trazabilidad", "consolidar", "modal", "guard", "UI actual") y condicionales que no resuelven ("si la pantalla lo permite", `AyudaController.php:1898, 2700, 2994`; unos 15 casos).
- **[HECHO]** Reportes: buenas FAQ y pregunta guía, pero con jerga de ensayos (PK, pasada, Z/L/P, cuño, cordón, drilldown) y nombres internos de permisos en el texto (`R_certificados_partes`, `T_certif_edita`).
- **[HIPÓTESIS]** Una persona sin formación técnica entendería los índices y las ayudas Vue; no entendería sin ayuda de un compañero las de Dosimetría RX, Permisos, Costuras y Estadísticas.

### 6.2 Muestra evaluada

| Ayuda | Fuente | Puntaje | Hallazgo principal |
|---|---|---|---|
| Índice general | `ayuda_general.blade.php` | 4 | Lenguaje cotidiano y tildes; algo de jerga ("núcleo documental", "maestro", `:87`, `:55`) |
| Índice de Reportes | `reportes.blade.php` | 4 | Explica "cargar vs consultar" sin siglas; sin tildes |
| Crear OT (Vue) | `datos/ot.js` | 4 | Por tareas, campos con reglas; siglas FST/OC/EPP sin definir |
| "No veo una OT/sección" | `datos/guia-no-veo.js` | 4 | Mensaje → causa → solución, roles con su nombre visible |
| Gestionar roles | `datos/gestionar-roles.js` | 4 | Ejemplo "Marta…", matriz "Quién ve qué" |
| Reporte Certificados | `reportes/certificados.blade.php` | 3 | Nombra `R_certificados_partes` (`:62`) y `T_certif_edita` (`:124,135`); describe "botón *Gestionar facturación*" (`:109-110`) pero la UI muestra un ícono (`reporte-certificados.vue:115-117`) |
| Reporte Partes | `reportes/partes.blade.php` | 3 | Mezcla "usted" (Cliente) y voseo/tuteo; permiso interno (`:72`); buena FAQ del botón Excel |
| Cambiar contraseña | `AyudaController.php:308` | 3 | Corta y clara pero sin pasos; el índice promete "restablecer" y no se explica |
| Guía Usuario Combinaciones | `docs/Guia_Usuario_Combinaciones.md` | 3 | Ejemplo numérico, pero cita `certificados.vue` y "depurar" |
| Reporte Costuras | `reportes/costuras.blade.php` | 2 | Jerga de ensayos (PK `:23`, pasada Z/L/P `:111`); buena pregunta guía `:17,26` |
| Estadísticas soldaduras | `reportes/estadisticas_soldaduras.blade.php` | 2 | 650 líneas, muy técnico; excelentes recuadros "De dónde salen los datos" |
| Crear OT (array del controlador) | `AyudaController.php:491` | 2 | Lista de campos sin explicación; **no se muestra** (la vista usa `<ayuda-articulo>`) |
| Crear certificados | `AyudaController.php:2220` | 2 | Lenguaje de auditoría ("consolidar", "trazable"); sin pasos |
| Gestionar clientes / soldadores | `AyudaController.php:1264, 1882` | 2 | Texto genérico de ABM |
| Gestionar permisos | `AyudaController.php:2664` | 1 | "guard" sin definir; ejemplo ficticio |
| Dosimetría RX | `AyudaController.php:2968` | 1 | Abstracción pura, no dice qué es RX ni qué se carga |
| `ayuda.blade.php` (vieja) | `resources/views/ayuda.blade.php` | 1 | Huérfana; enlaces a `http://sigoenod.com` |
| Manual combinaciones | `docs/Manual_Combinaciones_Certificados.md` | 1 | Documentación de desarrollo (`combinado_sn`, `PdfCertificadoController`); el nombre "Manual de uso" puede confundir |
| "En construcción" | `partials/en_construccion.blade.php` | 4 como mensaje / 0 como contenido | No se renderiza hoy |

### 6.3 Patrones generales

1. **[HECHO] Ortografía por generación**: reportes y controlador casi sin tildes ("Como entrar", "Articulos relacionados", "contrasena"); el controlador entero tiene ~1 vocal acentuada en ~3300 líneas; índice, `ot.js`, `guia-no-veo.js`, `en_construccion` sí las usan.
2. **[HECHO] Trato**: voseo (Vue), tuteo/voseo sin tilde (reportes), "usted" para Cliente (`partes.blade.php:11-15`, `costuras.blade.php:14-15`), impersonal (controlador).
3. **[HECHO] Permisos con nombre interno en texto de usuario** en reportes; las ayudas Vue usan nombres de rol visibles. La única regla de redacción escrita encontrada: `permisos-catalogo.js:1-4` ("desde lo que ve la persona en la app, sin detalles internos").
4. **[HECHO] Siglas sin definir**: OT, FST, OC, EPP, RI/RD/PM/LP/US, PK, Z/L/P; no hay glosario enlazado.
5. **[HECHO] Pasos numerados reales** solo en reportes y `ot.js`/guías; el resto tiene "Ruta de uso" de una línea.
6. **[HECHO] Texto desfasado respecto de la UI**: botón de facturación (ícono vs texto), "cuatro pestañas" vs pestañas por permiso, encabezado "Certicado" mal escrito en la UI (`reporte-certificados.vue:98`).
7. **[HECHO] Buenas prácticas ya presentes**: pregunta guía por pantalla, recuadros "De dónde salen estos datos", FAQ por síntoma, ejemplos con valores concretos, demos con botones reales, "Valores de ejemplo, no datos reales", variante por rol Cliente.

---

## 7. Normalización: patrón actual

Descriptivo; no se diseña el estándar.

- **[HECHO]** Ningún esquema es común a las cuatro generaciones. El documento `docs/ui-standard-v1.md:35` fija un patrón solo para reportes: vista en `resources/views/ayuda/reportes/` con el formato de `costuras.blade.php`, demos `ayuda-demo-*`, `<enod-help-button>`, ruta en `routes/ayuda.php` y link en `reportes.blade.php`. Es el único doc de estándar que menciona ayuda.
- **[HECHO]** Plantilla de reportes (la más cercana a un manual): hero + "Ir al reporte real"; "¿Para que sirve?"; "Como entrar"; "Como usarlo paso a paso"; "Como leer la tabla de resultados"; "De donde salen los datos" (costuras y estadísticas); secciones propias; "Preguntas frecuentes"; "Articulos relacionados" (`certificados.blade.php:47-144`, `costuras.blade.php:65-222`, `partes.blade.php:56-157`).
- **[HECHO]** Secciones que el código reconoce por texto exacto de título (B y D): "Ruta de uso", "Campos obligatorios", "Acciones bloqueadas por estado o permiso", "Botones y acciones disponibles"; `intro_simple` agrega "Antes de seguir" y "Apoyo visual" (oculto).
- **[HECHO]** Secciones de la generación C (`ayuda-articulo.vue`): hero, tabs de variantes, "¿Qué podés hacer en esta pantalla?", "Antes de empezar", "Lo que cargás en la pantalla", "Así se ve la pantalla", "Botones y qué hace cada uno", "¿Cuándo podés editar?", "Si te pasa esto…", "Lo que el sistema hace solo", impacto, relacionados, "Ir al sistema". Estructura de datos: `{ hero, acciones, dependencias, bloques, botones, errores, calculos, edicion, impacto, relacionados, demo, ir_a, variantes? }` (`datos/index.js:1-3`).
- **[HECHO]** Elementos que ya se repiten en la mayoría: contenedor `ayuda_enod`/`ayuda_articulo` + layout `layouts.enod.master`; título + bajada (hero); sección "Artículos relacionados" (A, B, C, D; sin tilde en A, B, D); panel de botones con botones demo reales (B, D, C con otra implementación); demo "Así se ve" (A, B, C con `demo`; D no); botón de regreso (B, C, E).
- **[HECHO]** Lo que varía: ortografía, voz, título de página (`returnAyudaView` pasa `'Ayuda'`, `''` en índice y reportes, el título del artículo en `returnAyudaIntroView`), enlace de regreso (`/ayuda_general` fijo vs `route('ayuda-general')`), origen del contenido (Blade / arrays PHP / módulos JS), y botón "ir a la pantalla".
- **[HECHO]** Elementos transversales que hoy no están normalizados en ninguna generación: estado/aprobación/fecha de revisión, permiso requerido, perfil/rol destinatario, aviso de "datos de ejemplo", glosario de siglas.
- **[HIPÓTESIS]** Un estándar tendría que elegir una generación como base; no se evalúa acá.

---

## 8. Inconsistencias, problemas y oportunidades de mejora (priorizadas)

### Alta

1. **[HECHO] No hay registro de aprobación ni estado** en ninguna ayuda; los docs de seguimiento están congelados desde 2026-03-16 y contradicen el código. Archivos: `docs/ayuda-enod-backlog.md`, `docs/ayuda-enod-auditoria.md` (commit `48088fb5`).
2. **[HECHO] Ayudas con permiso distinto al de la pantalla**: crear OT (`O_alta` vs `enod`), operarios (`T_operador_*`), informes (`T_informes_*`), documentaciones (`T_doc_*`). La persona ve el botón y recibe 403; el botón no se condiciona (`ot-operarios/index.blade.php:6`, `AyudaController.php:14-16`, `OtsController.php:32`, `OtOperariosController.php:18-19`, `InformesController.php:28`, `OtDocumentacionesController.php:16-17`).
3. **[HECHO] Ayudas ocultas en el índice pero abiertas por URL**: `asignarProcedimientos`, `crearParteDiario`, `crearCertificados` no están en la lista del constructor (`AyudaController.php:14-16`) pero el índice las esconde con `can('enod')` (`ayuda_general.blade.php:27-31, 44-46`). Además `gestionPermisos` y `gestion_usuario` sin restricción.
4. **[HECHO] Enlace del índice a ruta restringida**: "Gestionar roles" aparece a todos (`ayuda_general.blade.php:76-77`) y lleva a `ayuda-gestionar-roles`, restringida: 403 para quien no administra roles. El 403 genérico (`errors/403.blade.php`) solo ofrece la guía de roles a administradores.
5. **[HECHO] Dos botones llevan a una ayuda de otro tema**: tablero → índice general (`dashboard.blade.php:7`, `routes/ayuda.php:6`); OT Internos de equipo → ayuda de vehículos (`ot-interno-equipos/index.blade.php:6`; también `ot-documentaciones/index.blade.php:6` comparte destino).
6. **[HECHO] Cobertura de botón baja**: 10 de 63 entradas de menú tienen botón; 40 tienen ayuda real pero sin acceso desde la pantalla; 13 sin ayuda. Las ayudas "visualizar" y `generar-informes-pm/lp/us` no tienen ningún punto de entrada desde pantalla (`routes/ayuda.php:12, 15, 19, 20, 23-25, 28, 30`).
7. **[HECHO] Reporte de Certificados sin variante Cliente**, a diferencia de costuras, estadísticas y partes (`reportes/certificados.blade.php`).
8. **[HECHO] Ayudas de pantallas comunes no explican permisos** ni qué hacer si una opción no aparece; la guía "no veo" está restringida a administradores (`AyudaController.php:19`).
9. **[HIPÓTESIS] Riesgo de despliegue**: la ayuda de Certificados (solo en `testing`) describe facturación que depende de `docs/sql/2026-12-17-certificado-facturas.sql`.

### Media

10. **[HECHO] Dosimetría: ayuda sin permisos `_Admin`** (`AyudaController.php:2968-3008` vs `permisos-catalogo.js:126,130`; `dosimetria-operador.vue:9`).
11. **[HECHO] Estadísticas de soldaduras dice "cuatro pestañas"** (`reportes/estadisticas_soldaduras.blade.php:190,195,592`) aunque la UI las muestra según permiso (`estadisticas-soldaduras.vue:136,273,361,435`).
12. **[HECHO] Botón de facturación descrito como texto, la UI muestra ícono** (`reportes/certificados.blade.php:109-110` vs `reporte-certificados.vue:115-117`, `ayuda-demo-tabla-reporte-certificados.vue:30-31`); typo "Certicado" en `reporte-certificados.vue:98`.
13. **[HECHO] Permisos internos en texto de usuario** (`reportes/certificados.blade.php:62,124,135`, `partes.blade.php:72`, `costuras.blade.php:86`) vs la regla de `permisos-catalogo.js:1-4`.
14. **[HECHO] Cuatro generaciones con CSS, voz y ortografía distintas**; tres botones "ir a la pantalla"; `<style>` copiado 4 veces (ver 5.4).
15. **[HECHO] Duplicación de lógica de render**: el mapeo título→clase de panel y la rama "Botones y acciones disponibles" están copiados en `partials/functional_summary.blade.php:15-23,38-47` e `intro_simple.blade.php:57-65,75-81`; un cambio de nombre de sección rompe el estilo.
16. **[HECHO] `bloqueEquipoPara` mezcla claves** (nombres de vista y títulos de texto; `AyudaController.php:29-68`): cambiar un título rompe el bloque en silencio.
17. **[HECHO] Dos ayudas para una misma pantalla**: `ayuda-gestion-comitente` (:39) y `ayuda-gestion-contratistas` (:55) para `contratistas`, con enfoques distintos (**[HIPÓTESIS]** una no coincide con la pantalla; requiere validación funcional). Una ayuda para varias pantallas (normas ×3, asistencia ×6, notificaciones ×3, stock ×2, QR ×2).
18. **[HECHO] Controlador como único almacén de contenido**: 3358 líneas, 32 artículos formato I y 24 usos de `legacyFunctionalSummary`/`functionalSections` con listas posicionales de 8 a 11 argumentos (`AyudaController.php:115, 217`).
19. **[HECHO] Condicionales que no resuelven** ("si la pantalla lo permite"; `AyudaController.php:1898, 2700, 2994`).
20. **[HECHO] Falta de ayuda para 13 pantallas del menú**, informes TT/CV/RG/PMI/DZ y RD (sin página propia).
21. **[HECHO] Aliases redundantes** `ayuda_maestros`, `ayuda_dosimetria`, `ayuda_multimedia` (`routes/ayuda.php:7-9`) sin enlaces entrantes; `ayuda_tablero_principal` solo lo usa el tablero.
22. **[HECHO] Sin diferencia comprobable entre desktop y mobile en la ayuda**: no relevado (fuera de alcance, sin navegador).

### Baja

23. **[HECHO] Código muerto**: 14 vistas `en_construccion` (`crear_remito`, `gesiton_normas`, `gesitonar_roles`, `gestion_cliente`, `gestion_comitente`, `gestion_documentaciones`, `gestion_fuentes`, `gestion_materiales`, `gestion_productos`, `gestion_servicios`, `gestion_soldadores`, `gestion_unidadesdemedida`, `gestiona_medidas`, `gestionar_internofuente`), `resources/views/ayuda.blade.php` (último commit 2021-05-09), `resources/views/cambiar_clave.blade.php`, `layouts/enod/partials/help-back.blade.php`, el método `crearOt()` (`AyudaController.php:491-536`; **[HIPÓTESIS]** sin efecto porque la vista usa `<ayuda-articulo>`) y la prop `ayudaUrl` sin uso en `costuras.vue:194` y `estadisticas-soldaduras.vue:587`.
24. **[HECHO] Enlaces rotos o dudosos**: `datos/ot.js:33` apunta a `/ayuda_gestion_usuario`, pero la ruta real es `/gestionar_usuarios` (`routes/ayuda.php:31`); `datos/ot.js:34-35` manda "EPP" y "Riesgos" a `/ayuda_gestion_materiales` (**[HIPÓTESIS]** reemplazo provisorio); anclas muertas `#-tablero-principal`, `#-maestros`, `#-dosimetria`, `#-multimedia` en `sidebar-menu.blade.php:403-408`.
25. **[HECHO] Componentes registrados sin uso detectado** (grep sobre vistas, JS y Vue; no se descarta uso dinámico): `ayuda-demo-asignacion`, `ayuda-demo-filtros-ot`, `ayuda-demo-tabla-asignados`, `ayuda-demo-tabla-ots`, `ayuda-demo-wizard-pasos`, `ayuda-flujo-documental`, `ayuda-tabla-campos` (`resources/js/app.js`). Nota: el insumo de arquitectura menciona `ayuda-flujo-documental` y `ayuda-tabla-campos` dentro de `ayuda-articulo.vue`; la contradicción no se resolvió y se deja como [HIPÓTESIS].
26. **[HECHO] Capturas/GIF pendientes invisibles** (`show_visuals` false) y `IMAGEN A AGREGAR` sin resolver (`estadisticas_soldaduras.blade.php:159,204`).
27. **[HECHO] Títulos y ortografía** (`Articulos` sin tilde en A, B, D); `docs/Manual_Combinaciones_Certificados.md` se llama "Manual" pero es documentación de desarrollo; `docs/Guia_Usuario_Combinaciones.md` mezcla usuario y dev; no se referencian desde la app.
28. **[HECHO] Seeder y catálogo**: `RolesAndPermissionsSeeder.php` no coincide con los permisos actuales; el permiso `enod` no se crea en ningún seeder/migración.
29. **[HECHO] Los 4 reportes y el hub no mencionan qué permiso hace falta para cada uno** en los enlaces del índice (`reportes.blade.php:18-23,44-48`).

---

## 9. Índice de archivos y rutas relevantes

**Rutas y carga**
- `routes/ayuda.php` (72 rutas; grupo `auth` en `:3`); `app/Providers/RouteServiceProvider.php:79-83`; `routes/web.php` (pantallas).

**Controlador**
- `app/Http/Controllers/AyudaController.php`: constructor/permisos `:11-21`; `bloqueEquipoPara` `:29-68`; `returnAyudaView` `:70-88`; `returnAyudaIntroView` `:90-113`; `functionalSections` `:115`; `legacyFunctionalSummary` `:217`; `openAyuda` `:302-306`; `guiaRoles` redirect `:1527-1530`; artículos formato I `:1052-3350`.

**Vistas**
- `resources/views/ayuda/ayuda_general.blade.php` (índice; permisos `:27-31, 44-46, 131-146`); `intro_simple.blade.php` (`show_visuals` `:14`); `guia.blade.php`; `reportes.blade.php`; `reportes/{certificados,partes,costuras,estadisticas_soldaduras}.blade.php`.
- `resources/views/ayuda/partials/{action_items,demo_table,functional_summary,en_construccion}.blade.php`.
- Vistas por pantalla formato B/C: `cambiar_clave`, `buscar_formularios`, `gestion_usuario`, `crear_ot`, `visualizar_ot`, `asignar_*`, `visualizar_doc_*`, `generar_informes*`, `visualizacion_infomres`, `crear/visualizar_parte_diario`, `crear/visualizar_certificados`, `creacion_remito`, `gestion_equipos`, `gestion_internoequipos`, `equipo_en_informe`.
- Huérfanas: `resources/views/ayuda.blade.php`, `resources/views/cambiar_clave.blade.php`, `resources/views/layouts/enod/partials/help-back.blade.php`, 14 `en_construccion` en `resources/views/ayuda/`.
- Menú: `resources/views/layouts/enod/partials/sidebar-menu.blade.php` (ayuda `:395-410`; permisos de reportes `:272-309`, bombas/campañas `:92-97`, tipos equipamiento `:104-106`); layout `resources/views/layouts/enod/master.blade.php` (`:43` CSS, `:90` permisos); `resources/views/errors/403.blade.php`.
- Vistas con botón (19): ver sección 2 (líneas indicadas allí).

**JS/Vue**
- `resources/js/components/enod-help-button.vue`, `resources/js/components/enod-back-button.vue`, `resources/js/app.js` (`:111`, `:316-395`).
- `resources/js/components/ayuda/`: `ayuda-articulo.vue` (comunes), `ayuda-indice.vue`, `abm-config.js`, `comunes/*.vue`, `datos/*.js` (`ot.js`, `guia-no-veo.js`, `gestionar-roles.js`, `permisos-catalogo.js`, `index.js`), `ayuda-demo-*.vue`.
- UI real contrastada: `resources/js/components/reportes/{reporte-certificados,reporte-partes,costuras,estadisticas-soldaduras}.vue`; `resources/js/mixins/permissions.vue`.

**CSS**
- `public/css/estilos_ayuda.css` (minificado); estilos `scoped` dentro de los `.vue`.

**Permisos y acceso**
- `app/Providers/AuthServiceProvider.php:27-29`; `app/Http/Middleware/AccesoOt.php`; `app/Ots.php:23-63`; `app/User.php:21-30`; `app/Http/Controllers/Controller.php:33-40`; `database/seeds/RolesAndPermissionsSeeder.php`; `database/migrations/2026_11_04_000000_create_permiso_o_todas_las_ots.php`; controladores de pantalla con `role_or_permission` (82 usos en `app/Http/Controllers/*Controller.php`).

**Docs**
- `docs/ayuda-enod-auditoria.md`, `docs/ayuda-enod-backlog.md` (commit `48088fb5`, 2026-03-16), `docs/ui-standard-v1.md:35`, `docs/Guia_Usuario_Combinaciones.md`, `docs/Manual_Combinaciones_Certificados.md`, `docs/manuales/Manual_Estadisticas_Soldaduras.docx` (no leído), `docs/sql/2026-12-17-certificado-facturas.sql`.

**Git**
- Rama actual `testing`; `origin/produccion` = `2d034fd5`. Merges a producción: `113b3db2`, `c77e94c4`, `8df4455e`, `f01e992e`, `9baad0eb`, `2d034fd5`. `origin/produccion...testing`: 16 commits de `testing` que producción no tiene; todos los archivos de ayuda difieren solo en lo de Partes y Certificados (11 archivos, 1195 líneas).

**Nota de verificación.** Reverifiqué en el código: 72 rutas GET en `routes/ayuda.php`; `AyudaController.php` con 3358 líneas; 52 archivos bajo `resources/views/ayuda/` (el insumo de arquitectura decía 49, el de aprobaciones 52; vale 52 contando todos los archivos); 33 coincidencias de `returnAyudaIntroView(` (32 llamadas + definición); 19 vistas con `<enod-help-button>`; enlace roto `datos/ot.js:33` → `/ayuda_gestion_usuario` frente a `gestionar_usuarios` en `routes/ayuda.php:31`. Los demás datos provienen de los 5 relevamientos y no se reverificaron uno por uno.

**No verificado / fuera de alcance.** Roles y permisos reales en la base de datos; cómo se asigna `enod`; chequeos de `T_soldadores_*` (Vue vs backend); comportamiento real de `Sistemas Admin`/`Sistemas ` en el middleware; servidor desplegado vs `origin/produccion`; aspecto visual en navegador; revisiones fuera de git.
