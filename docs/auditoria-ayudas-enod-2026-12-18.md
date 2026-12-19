# Auditoría de calidad de las ayudas de ENOD

Fecha: 2026-12-18. Referencia: producción `origin/produccion` (commit 2d034fd5, copia de solo lectura `prod-ro`). Testing (`C:/laragon/www/rusoft/certificados`) se usó solo para detectar ayudas exclusivas.
Convenciones: [HECHO] = verificado leyendo código. [HIPÓTESIS] = inferido o no comprobable solo con código. Las rutas son relativas al repo y son de producción salvo que diga "testing". `AC` = `app/Http/Controllers/AyudaController.php`.

**Ningún estado de este informe equivale a aprobación formal.** "LISTA PARA APROBACIÓN" significa solo que lo pendiente son confirmaciones menores; la aprobación la da el responsable funcional.

Verificación propia previa a consolidar (en producción): confirmé el constructor de `AC` (líneas 11-24), que las vistas de OT son envoltorios de `<ayuda-articulo>` mientras que las de partes usan `functional_summary`, que `UserController.php:216-217` pisa el email con el DNI, que `gestionar-roles.js:80` dice "Configuración > Roles", que `AC:2730` dice "Configuracion > Permisos", que `AC:2482` ofrece "Eliminar" frentes sin que exista `destroy` (`routes/api.php:36-38`), que `datos/ot.js:33` apunta a `/ayuda_gestion_usuario` (ruta inexistente) y que `ayuda-demo`/Blade de estadísticas usa `route('estadisticas-soldaduras')` sin parámetro.

---

## 1. Resumen ejecutivo

**Alcance:** 68 fichas de ayuda (las 4 rutas alias del tablero se cuentan como una ficha). Todas en producción salvo 2 que están solo en testing.

| Estado | Cantidad |
|---|---|
| LISTA PARA APROBACIÓN | 1 |
| REQUIERE CORRECCIONES | 45 |
| REQUIERE VALIDACIÓN FUNCIONAL | 7 |
| NO PUBLICAR | 13 |
| FUERA DE PRODUCCIÓN | 2 |
| **Total** | **68** |

**Principales riesgos**
1. **Ayudas que describen funciones inexistentes o invertidas (crítico):** `crearOt` (bloqueos por estado que el código no tiene), `gestionComitente` (campos inexistentes), `gestionFrentes` (botón Eliminar inexistente), `gestionStock` (módulo de movimientos que no existe), `qr` (dice que la pantalla escanea; en realidad imprime etiquetas), `dosimetriaEstados` (lo describe como maestro de solo lectura).
2. **Ayudas de partes y certificados** afirman que lo firmado queda bloqueado; el código permite editarlo. Un certificado es documento de cobro.
3. **Permisos desalineados:** `AC:14-16` exige `Sistemas|enod` para crear OT, asignaciones e informes, mientras las pantallas piden `O_alta`, `T_*_acceder`, `T_informes_*`. Quien tiene el permiso de pantalla sin `enod` ve el botón "Ayuda" y recibe 403. Las demás ayudas (más de 50) abren para cualquier usuario logueado, incluso clientes.
4. **Botones de ayuda faltantes:** solo 17 pantallas tienen `enod-help-button`; ninguna de maestros (salvo 2), dosimetría, stock, asistencia, remitos, formularios de informes ni creación de partes/certificados. El botón de Tablero abre el índice general.
5. **Enlaces y rutas rotas:** submenú de "AYUDA GENERAL" con anclas muertas; `/ayuda_gestion_usuario` inexistente; "Ir al reporte real" de Estadísticas sin parámetro; 3 rutas alias huérfanas; `visualizar_*` sin botón.
6. **Defectos del sistema detectados al auditar (no son de la ayuda):** el email de Perfil no se guarda; rutas de firma, creación y borrado sin permiso en servidor; SQL concatenado en búsquedas; tooltip "EEP"; cartel de borrado "undefined".
7. **Calidad general de redacción:** casi toda la ayuda Blade/`intro_simple` está sin tildes ni ñ y es genérica ("si la pantalla lo permite"); muestra botones decorativos que no existen (Buscar, Nuevo, Eliminar).

**Qué se puede pasar a aprobación:** solo `gestionEquipos` (tras confirmar 2 detalles menores). Las más cercanas, con correcciones de contenido acotadas: `equipoEnInforme`, `gestionarRoles`, `guiaAccesoUsuario`, `guiaNoVeo`, `gestionInternoEquipos` (requieren validación funcional puntual).

---

## 2. Inventario de ayudas revisadas

Generación: **A** = artículo Vue `ayuda-articulo`; **I** = `intro_simple`; **R** = resumen funcional Blade (`functional_summary`) + demos Vue; **B** = Blade a mano de reportes. Problemas = crít/alto/medio/bajo. Entorno: PROD = en producción; TEST = solo testing.

### Generales y usuarios
| Ayuda | Ruta | Pantalla | Gen. | Entorno | Estado | Prob. |
|---|---|---|---|---|---|---|
| openAyuda (índice) | `/ayuda_general` | Menú AYUDA GENERAL | Vue `ayuda-indice` | PROD | REQ. CORRECCIONES | 0/2/3/2 |
| alias tablero/maestros/dosimetría/multimedia | `/ayuda_tablero_principal`, `_maestros`, `_dosimetria`, `_multimedia` | Tablero | = índice | PROD | REQ. CORRECCIONES | 0/0/2/1 |
| cambiarClave | `/cambiar_clave` | Perfil | R | PROD | REQ. CORRECCIONES | 0/1/3/2 |
| BuscarFormularios | `/buscar_formularios` | Buscadores de listados | R | PROD | REQ. CORRECCIONES | 0/1/2/1 |
| VisualizarGestionUsuario | `/gestionar_usuarios` | `/area/enod/usuarios` | R | PROD | REQ. CORRECCIONES | 0/2/3/1 |
| perfil | `/ayuda_perfil` | `/area/enod/perfil` | I | PROD | REQ. CORRECCIONES | 0/2/2/1 |
| gestionarRoles | `/ayuda_gestionar_roles` | `/area/enod/roles` | A | PROD | REQ. VALIDACIÓN FUNCIONAL | 0/1/3/1 |
| guiaRoles | `/ayuda_guia_roles` | (redirect) | redirect 302 | PROD | REQ. VALIDACIÓN FUNCIONAL (hereda) | 0/0/0/1 |
| guiaAccesoUsuario | `/ayuda_guia_acceso_usuario` | Usuarios + OT>Operadores | A | PROD | REQ. VALIDACIÓN FUNCIONAL | 0/1/3/1 |
| guiaNoVeo | `/ayuda_guia_no_veo` | Tablero/403/Usuarios | A | PROD | REQ. CORRECCIONES | 0/1/2/1 |
| gestionPermisos | `/ayuda_gestion_permisos` | `/area/enod/permisos` | I + demo_table | PROD | **NO PUBLICAR** | 0/3/2/1 |

### OT y asignaciones
| Ayuda | Ruta | Pantalla | Gen. | Entorno | Estado | Prob. |
|---|---|---|---|---|---|---|
| visualizarOt | `/visualizar_ot` | Tablero y listado de OT | A | PROD | REQ. CORRECCIONES | 0/2/3/1 |
| crearOt | `/crear_ot` | `ots.vue` (crear/editar) | A | PROD | **NO PUBLICAR** | 1/4/4/2 |
| asignarOperadores | `/asignar_operadores` | `ot-operarios` | A | PROD | REQ. CORRECCIONES | 0/3/2/1 |
| VisualizarDocOperadores | `/visualizar_documentacion_operadores` | misma, sin permiso de editar | A | PROD | REQ. CORRECCIONES | 0/2/2/1 |
| asignarSoldadoresUsuarios | `/asignar_soldadores_y_usuarios` | `ot-soldadores` | A | PROD | REQ. CORRECCIONES | 0/1/3/1 |
| asignarVehiculos | `/asignar_vehiculos` | `ot-documentaciones` | A | PROD | REQ. CORRECCIONES | 0/2/3/1 |
| asignarProcedimientos | `/asignar_procedimientos` | `abm-doc` + `ot-tipoSoldaduras` | A | PROD | REQ. CORRECCIONES | 0/3/3/1 |
| visualizarProcedimientos | `/visualizar_procedimientos` | misma, sin `T_proc_edita` | A | PROD | REQ. CORRECCIONES | 0/1/3/1 |
| VisualizarVehiculos | `/visualizar_vehiculos` | misma, sin `T_doc_actualiza` | A | PROD | REQ. CORRECCIONES | 0/2/2/1 |

### Informes
| Ayuda | Ruta | Pantalla | Gen. | Entorno | Estado | Prob. |
|---|---|---|---|---|---|---|
| generarInformes | `/generar_informes` | `ot-informes` (listado) | R | PROD | REQ. CORRECCIONES | 0/3/3/1 |
| generarInformesRi | `/generar_informes_ri` | `informe-ri.vue` | R | PROD | REQ. CORRECCIONES | 0/3/3/1 |
| generarInformesPm | `/generar_informes_pm` | `informe-pm.vue` | R | PROD | REQ. CORRECCIONES | 0/2/2/1 |
| generarInformesLp | `/generar_informes_lp` | `informe-lp.vue` | R | PROD | REQ. CORRECCIONES | 0/1/3/1 |
| generarInformesUs | `/generar_informes_us` | `informe-us.vue` | R | PROD | REQ. VALIDACIÓN FUNCIONAL | 0/2/2/1 |
| visualizarInformes | `/visualizar_informes` | mismo listado | R | PROD | REQ. CORRECCIONES | 0/2/3/0 |
| equipoEnInforme | `/ayuda_equipo_en_informe` | artículo transversal | A | PROD | REQ. CORRECCIONES (menores) | 0/0/2/2 |

### Partes, certificados y remitos
| Ayuda | Ruta | Pantalla | Gen. | Entorno | Estado | Prob. |
|---|---|---|---|---|---|---|
| crearParteDiario | `/crear_parte_diario` | `partes.vue` | R | PROD | REQ. CORRECCIONES | 0/2/4/2 |
| visualizarParteDiario | `/visualizar_parte_diario` | `ot-partes.vue` | R | PROD | **NO PUBLICAR** | 0/3/3/2 |
| crearCertificados | `/crear_certificados` | `certificados.vue` | R | PROD | REQ. CORRECCIONES | 0/1/4/2 |
| visualizarCertificados | `/visualizar_certificados` | `ot-certificados.vue` | R | PROD | **NO PUBLICAR** | 0/3/3/2 |
| creacionRemito | `/ayuda_creacion_remito` | `remitos-table.vue`, `remitos.vue` | R | PROD | REQ. CORRECCIONES | 0/3/4/3 |
| reportesPartes | `/ayuda_reportes_partes` | Reportes > Partes | B | TEST | FUERA DE PRODUCCIÓN | ver sec. 3 |
| reportesCertificados | `/ayuda_reportes_certificados` | Reportes > Certificados | B | TEST | FUERA DE PRODUCCIÓN | ver sec. 3 |

### Maestros
| Ayuda | Ruta | Pantalla (permiso) | Gen. | Estado | Prob. |
|---|---|---|---|---|---|
| gestionNormas | `/ayuda_gestion_normas` | 3 pantallas de normas | I | REQ. CORRECCIONES | 0/1/2/1 |
| gestionMedidas | `/ayuda_gestion_medidas` | Medidas | I | REQ. CORRECCIONES | 0/1/1/2 |
| gestionarInternoFuente | `/ayuda_gestion_interno_fuente` | Interno Fuentes | I | REQ. CORRECCIONES | 0/2/2/1 |
| gestionCliente | `/ayuda_gestion_cliente` | Clientes | I | REQ. CORRECCIONES | 0/1/2/1 |
| gestionComitente | `/ayuda_gestion_comitente` | Comitente (`contratistas`) | I | **NO PUBLICAR** | 1/1/1/1 |
| gestionDocumentaciones | `/ayuda_gestion_documentaciones` | Documentaciones | I | REQ. CORRECCIONES | 0/2/2/1 |
| gestionEquipos | `/ayuda_gestion_equipos` | Equipos | A | LISTA PARA APROBACIÓN | 0/0/1/3 |
| gestionFuentes | `/ayuda_gestion_fuentes` | Fuentes | I | REQ. CORRECCIONES | 0/1/2/1 |
| gestionInternoEquipos | `/ayuda_gestion_interno_equipos` | Interno Equipos | A | REQ. VALIDACIÓN FUNCIONAL | 0/1/2/2 |
| gestionMateriales | `/ayuda_gestion_materiales` | Materiales | I | REQ. CORRECCIONES | 0/0/2/2 |
| gestionProductos | `/ayuda_gestion_productos` | Productos | I | REQ. CORRECCIONES | 0/0/3/2 |
| gestionServicios | `/ayuda_gestion_servicios` | Servicios | I | REQ. CORRECCIONES | 0/1/2/1 |
| gestionSoldadores | `/ayuda_gestion_soldadores` | Soldadores | I | REQ. CORRECCIONES | 0/2/1/1 |
| gestionUnidadesDeMedida | `/ayuda_gestion_unidades_de_medida` | Unidades de Medidas | I | REQ. CORRECCIONES | 0/0/1/2 |

### Operación y varios
| Ayuda | Ruta | Pantalla | Gen. | Estado | Prob. |
|---|---|---|---|---|---|
| gestionProveedores | `/ayuda_gestion_proveedores` | Proveedores | I | REQ. CORRECCIONES | 0/1/3/2 |
| gestionFrentes | `/ayuda_gestion_frentes` | Frentes | I | **NO PUBLICAR** | 1/2/2/1 |
| gestionVehiculos | `/ayuda_gestion_vehiculos` | Vehículos | I + demo | REQ. CORRECCIONES | 0/2/2/1 |
| gestionPlantas | `/ayuda_gestion_plantas` | Plantas | I | REQ. CORRECCIONES | 0/1/2/1 |
| gestionContratistas | `/ayuda_gestion_contratistas` | Comitente (misma pantalla que gestionComitente) | I | **NO PUBLICAR** | 1/1/1/0 |
| gestionStock | `/ayuda_stock` | Compras y Stock | I + demo | **NO PUBLICAR** | 1/2/2/1 |
| asistencia | `/ayuda_asistencia` | 6 pantallas de asistencia | I | REQ. VALIDACIÓN FUNCIONAL | 0/3/2/1 |
| epp | `/ayuda_epp` | Asignación EPP (sin menú) | I | REQ. CORRECCIONES | 0/2/2/1 |
| qr | `/ayuda_qr` | QR interno equipos y vehículos | I | **NO PUBLICAR** | 1/1/1/0 |
| multimediaGestion | `/ayuda_multimedia_gestion` | `/crear-contenido` | I | REQ. CORRECCIONES | 0/2/2/1 |
| multimediaVisualizacion | `/ayuda_multimedia_visualizacion` | `/multimedia` | I | REQ. CORRECCIONES | 0/1/2/1 |
| notificaciones | `/ayuda_notificaciones` | 3 pantallas | I | REQ. CORRECCIONES | 0/2/2/1 |

### Dosimetría y reportes
| Ayuda | Ruta | Pantalla | Gen. | Estado | Prob. |
|---|---|---|---|---|---|
| dosimetriaOperador | `/ayuda_dosimetria_operador` | Dosimetría operador | I | **NO PUBLICAR** | 0/3/2/2 |
| dosimetriaRx | `/ayuda_dosimetria_rx` | Dosimetría RX | I | **NO PUBLICAR** | 0/3/2/2 |
| dosimetriaEstados | `/ayuda_dosimetria_estados` | Estados | I | **NO PUBLICAR** | 1/2/2/1 |
| dosimetriaResumen | `/ayuda_dosimetria_resumen` | Resumen | I | **NO PUBLICAR** | 0/3/2/1 |
| historialOperadores | `/ayuda_historial_operadores` | Historial operadores | I | REQ. CORRECCIONES | 0/2/3/1 |
| reportes (índice) | `/ayuda_reportes` | sin pantalla | B | REQ. CORRECCIONES | 0/1/3/2 |
| reportesEstadisticasSoldaduras | `/ayuda_reportes_estadisticas_soldaduras` | Estadísticas soldaduras | B + demos | REQ. VALIDACIÓN FUNCIONAL | 0/3/4/3 |
| reportesCosturas | `/ayuda_reportes_costuras` | Costuras | B + demos | REQ. CORRECCIONES | 0/1/2/3 |

---

## 3. Estado individual con justificación breve

### LISTA PARA APROBACIÓN (1) — no es aprobación formal
- **gestionEquipos:** el artículo coincide con pantalla y formulario (código máx. 25, métodos, instrumento solo PM/LP, palpador con US), tiene botón de ayuda y abre sin 403. Pendiente: confirmar con sistemas la restricción de borrado (depende de FK) y corregir 3 detalles menores (botón "Ir al maestro" sin permiso, nombre del error, nombre/permiso del menú "Tipos Equipamiento").

### REQUIERE VALIDACIÓN FUNCIONAL (7)
- **gestionarRoles / guiaRoles:** lo verificable coincide, pero depende de nombres de roles de negocio y descripciones del catálogo de ~100 permisos que viven en la base. Además tiene errores corregibles ("Configuración > Roles").
- **guiaAccesoUsuario:** excelente comprensión; falta verificar combinaciones de roles ("Operador", "Visualiza OT") y el rol `Cliente` requerido.
- **generarInformesUs:** la demo no refleja los bloques reales; el flujo por técnica necesita validación del funcional.
- **gestionInternoEquipos:** desajuste de permisos (`M_interno_equipos_edita` vs `T_equipos_actualiza`) y longitud real de `nro_interno`.
- **asistencia:** genérica para 6 pantallas; cierres de mes/semana y significado de "pagar" no comprobables por código.
- **reportesEstadisticasSoldaduras:** la lógica de defectos y reparto 0.5 está en procedimientos almacenados fuera del repo.

### REQUIERE CORRECCIONES (45)
Todas las no listadas en otro estado. Casi todas tienen correcciones de contenido acotadas (ver secciones 4 a 8). Entre ellas: índice general, alias del tablero, cambiarClave, BuscarFormularios, VisualizarGestionUsuario, perfil, guiaNoVeo; las 8 restantes de OT; generarInformes, RI, PM, LP, visualizarInformes, equipoEnInforme; crearParteDiario, crearCertificados, creacionRemito; 11 maestros; 7 de operación; historialOperadores, índice de reportes, costuras.

### NO PUBLICAR (13), con justificación
- **gestionPermisos:** invita a crear, renombrar y borrar permisos como gestión normal, cuando cada permiso está atado por nombre a código fijo; describe buscador y bloqueo de borrado inexistentes; ruta falsa "Configuración > Permisos".
- **crearOt:** afirma bloqueos por estado de OT (cerrada no se edita, firmar habilita informes) que el código no implementa; "OT N° sugerido" inexistente; lat/lon "no obligatorios" cuando el servidor los exige.
- **visualizarParteDiario / visualizarCertificados:** afirman bloqueo de edición tras firmar que no existe; columna "Firma" y botones con nombres que no coinciden.
- **gestionComitente / gestionContratistas:** describen otra pantalla (código/descripción vs Nombre/Razón social/Logo); además son dos ayudas contradictorias para una sola pantalla.
- **gestionFrentes:** promete Eliminar, que no existe (no hay `destroy`).
- **gestionStock:** describe movimientos/ajustes/Eliminar inexistentes; la entrada real es Compras y el ajuste es otro formulario.
- **qr:** presenta la pantalla como lectora de QR cuando sirve para generar/imprimir etiquetas.
- **dosimetriaOperador / Rx / Estados / Resumen:** texto genérico, botones inexistentes (Nuevo, Editar, Buscar); Estados la presenta como maestro cuando es seguimiento de envío/devolución del film; Resumen omite Exportar PDF y la lectura de OP/RX/E.

### FUERA DE PRODUCCIÓN (2)
- **reportesPartes / reportesCertificados (solo testing):** rutas `ayuda_reportes_partes` y `ayuda_reportes_certificados` (`routes/ayuda.php:73-74` testing), pantallas y botones de ayuda también solo en testing. Calidad buena (voseo, FAQ, demos coherentes). Observaciones: exponen permisos internos `R_certificados_partes` y `T_certif_edita` en texto visible (medio); sin botón Volver; sin tildes; `reportesCertificados` depende de cambios sin commitear en el working tree (sección "Colores de la celda Facturado"); falta confirmar "Fst" y "Total/Parcial" con el funcional; `callViewPartes` sin middleware.

---

## 4. Problemas funcionales (crítico a bajo)

### Críticos
1. **[HECHO] crearOt: estados de OT inventados.** `datos/ot.js` (~153-235) dice que Cerrada "ya no se edita" y "ya no se pueden crear partes", y que "recién después de firmar podés crear informes". El estado solo se escribe en `firmar`/`cerrar` (`OtsController.php:180,198`) y en el alta (`OtsRepository.php:184`); `grep` de `ACTIVA`/`CERRADA` solo da `OtsController.php` y `dashboard-enod.vue`. Corrección: quitar la tabla de estados y los bloqueos; describir que Firmar pasa a Activa y Cerrar a Cerrada sin botón para deshacer. [HIPÓTESIS] pueden existir chequeos en otro lado que no se encontraron: confirmar con el funcional.
2. **[HECHO] gestionComitente: campos inexistentes.** `AC:1360,1380` dice Código y Descripción; la pantalla (`nuevo-contratistas.vue`, `ContratistaRequest.php`) tiene Nombre (máx. 15), Razón social y Logo, y sin buscador. Corrección: reescribir y unificar con `gestionContratistas` (que además afirma falsamente que Asistencia depende de este maestro: usa Clientes, `AsistenciaController.php:98,151`).
3. **[HECHO] gestionFrentes: Eliminar inexistente.** `AC:2465,2482`. `routes/api.php:36-38` solo tiene paginate/store/update. Faltan los campos reales (Código, Horas Laborales, Descripción, Centro de Distribución, Control de Horas Extras) y el botón Usuarios.
4. **[HECHO] gestionStock: módulo inexistente.** `AC:2783-2820`. Real: Compras (alta, ver, anular/desanular) y Stock (total, ajustar, ver detalle, exportar PDF). Demo con filas inventadas.
5. **[HECHO] qr: uso invertido.** `AC:3157,3167`. Las pantallas filtran, tildan filas y "Exportar QR" (PDF). Escanear lo hace el celular y abre `/area/enod/int/{id}/doc`, que exige login.
6. **[HECHO] dosimetriaEstados:** `AC:3014-3016,3039` la describe como maestro con "Consultar listado"; es seguimiento editable de Fecha envío, Estado y Fecha devolución por operador/film (`dosimetria-estados.vue`).

### Altos
- **[HECHO] Perfil/cambiarClave:** `perfil` describe "Editar perfil" y "Configuraciones básicas" inexistentes (`AC:2374,2388`); promete cambiar datos de contacto pero el email **no se guarda**: `UserController.php:216` asigna el email a `dni` y la línea 217 lo pisa (verificado). El usuario ve "Perfil de usuario actualizado." igual. `cambiarClave` no explica que Guardar exige la clave actual aunque se cambie solo el nombre, ni cómo llegar (menú de usuario > Perfil); el demo dibuja un panel aislado que no existe.
- **[HECHO] VisualizarGestionUsuario:** demo con botón "Ver", selector "por página" y campos que no coinciden; omite EEP, ACTIVO, Film, Firmas, Alarmas; "Eliminar solo si no tiene registros asociados" no se verifica (soft delete directo, `UserController.php:163-168`).
- **[HECHO] BuscarFormularios:** afirma buscar "por cualquiera de los datos visibles" (`AC:346`); el filtro es por columnas fijas (OT: proyecto, número, obra, cliente; Usuarios: nombre, email, cliente). Roles y Permisos no tienen buscador.
- **[HECHO] gestionarRoles:** "Entrá a Configuración > Roles" no existe (es MAESTROS > Roles, `sidebar-menu.blade.php:132-134`).
- **[HECHO] Visualización de partes/certificados:** bloqueo por firma inexistente (`ot-partes.vue:136`, `ot-certificados.vue:54`); columna "Firma" y botones ("PDF original", "PDF final", "Adjuntos") que no coinciden con "Informe original", "Informe", "Informes escaneados", "Certificado"/"Certificado Agrupado".
- **[HECHO] crearOt:** "OT N° sugerido" inexistente; lat/lon marcados no obligatorios (`OtsRequest.php:41-42` los exige; por defecto Buenos Aires); Productos/EPP/Riesgos/Servicios con `*` en pantalla pero el servidor no los exige; enlaces rotos (`/ayuda_gestion_usuario` da 404; EPP/Riesgos mandan a materiales).
- **[HECHO] crearParteDiario:** subtítulo "operarios y horas trabajadas" falso (el parte no registra horas por operador); omite requisitos reales (al menos 1 responsable, placas repetidas/testigos en RI, CM, Movilidad propia con km).
- **[HECHO] crearCertificados:** la demo tiene selector PLACAS/COSTURAS que no existe (se decide sola, `certificados.vue:393-400`).
- **[HECHO] creacionRemito:** oculta que anular/desanular mueven stock; demo con Prefijo y Número bloqueados y completos (son editables y obligatorios); campos obligatorios reales distintos de los listados.
- **[HECHO] Informes:** RI dice "hasta 6 pasadas" (el código permite 12 en DUCTO, `informe-ri.vue:2015`) y demos con Cancelar/Clonar/Importar CSV inexistentes; PM con "Gauss-metro" inexistente (real: luxómetro/lámpara UV); LP con campo "Equipo" inexistente; US con demo que no refleja los bloques reales; generarInformes omite el bloqueo DDPPI ("informes sin parte") y remite a RD "en esta misma página", que no existe (`AC:~37-40`).
- **[HECHO] Asignaciones (OT):** la documentación aparece al hacer clic en el operador/vehículo, no "al Actualizar"/"al asignar"; las ayudas `visualizar_*` describen una pantalla de solo lectura que no existe (misma pantalla sin permiso de editar, los "−" siguen visibles); procedimientos mezcla dos mecanismos de guardado (Nuevo/Guardar vs Actualizar) y omite Editar/Eliminar y requisitos del "+" (falla sin aviso).
- **[HECHO] Maestros:** buscadores prometidos que no existen (interno fuente, fuentes, comitente, soldadores, proveedores, vehículos, contratistas); demos con columnas inexistentes (documentaciones, fuentes, vehículos, interno fuente); soldadores no menciona el paso inicial "Seleccione el cliente"; normas/medidas dicen "se seleccionan en productos/servicios" (no hay campo; se eligen en OT, partes e informes); servicios dice buscar por unidad (no lo hace); clientes: contactos tipeados sin "+" se pierden.
- **[HECHO] Operación/otros:** asistencia menciona "Copiar" (sin botón en template); EPP promete buscador (solo en el reporte); multimedia promete "reordenar" y omite la jerarquía de 4 niveles y "Restringido"; notificaciones: "Ver notificación abre el contexto" (enlaces `href="#"`), omite que Borrar y Borrar todos no piden confirmación.
- **[HECHO] Dosimetría:** botones inexistentes (Nuevo/Editar/Buscar/Filtrar/Ver detalle); omiten Exportar PDF, reglas de edición del mismo día, perfil Admin, μSv/mSv; historial promete "recorrido histórico" cuando muestra un mes.
- **[HECHO] Estadísticas:** "no es obligatorio completar filtros" contradice Cliente y OT obligatorios (`estadisticas-soldaduras.vue:76`); las 4 pestañas dependen de permisos propios; el enlace "Ir al reporte real" usa `route('estadisticas-soldaduras')` sin parámetro mientras costuras usa `route('reporte-costuras','0')` [HIPÓTESIS sobre el 500, no se ejecutó].
- **[HECHO] Permisos de ayuda "gestionPermisos":** ver NO PUBLICAR.
- **[HECHO] guiaAccesoUsuario / guiaNoVeo (alto, [HIPÓTESIS] en efecto):** falta que un usuario de cliente necesita el rol `Cliente` (`app/Ots.php:34-36`), causa real de "no veo mi OT".

### Medios y bajos (resumen; detalle por ayuda en las fichas de origen)
- Pedir "cerrar sesión" es innecesario: permisos se leen en cada carga (`master.blade.php:89-90`) y se limpia la caché de Spatie al guardar roles; alcanza con recargar.
- Falta campo Guard y máx. 20 caracteres del nombre en roles; falta DNI y mínimo 8 caracteres de clave en la guía de acceso (`UserRequest.php:23,27`).
- Falta explicar qué pasa al guardar y los mensajes de error (aviso verde/rojo, 10 por página, "Registro seleccionado no se pudo eliminar.").
- Enlaces cruzados mal etiquetados (índice: "Gestionar roles y permisos" abre solo roles; notificaciones duplicada).
- Faltan ayudas para RD, TT, CV, RG, PMI y DZ [HECHO]; ayuda de equipos por OT inexistente (`ot-interno-equipos/index.blade.php:6` abre la de vehículos).
- Código muerto: arrays de `legacyFunctionalSummary` en los 9 métodos de OT (los Blade son envoltorios de `ayuda-articulo`); vistas `ayuda/gesiton_normas`, `gestiona_medidas`, etc. con solo `en_construccion`; partial `help-back` sin uso; `show_visuals` desactivado y placeholders "Captura…/GIF…" sin contenido.

---

## 5. Problemas de permisos y acceso

**5.1 Ayudas que exigen permiso distinto del de la pantalla [HECHO].**
`AC:14-16` exige `Sistemas|enod` solo para `crearOt`, `asignarOperadores`, `asignarSoldadoresUsuarios`, `generarInformes`, `generarInformesRi/Lp/Pm/Us`, `asignarVehiculos`. Pantallas reales: crear OT `Sistemas|O_alta` (`OtsController.php:32`); operadores `T_operador_*`; documentación/vehículos `T_doc_*`; procedimientos `T_proc_*`; informes `T_informes_acceder/edita`; soldadores sin middleware (solo `$can` en interfaz). [HIPÓTESIS] `enod` se carga a mano en la base (no está en seeders ni migraciones).

**5.2 Botones de ayuda que dan 403 [HECHO].**
- `ots/index.blade.php:16`, `ot-operarios/index.blade.php:6`, `ot-documentaciones/index.blade.php:6`, `ot-soldadores/index.blade.php:6`, `ot-informes/index.blade.php:8`: visibles con el permiso de pantalla, 403 sin `enod`.
- `ot-interno-equipos/index.blade.php:6` abre la ayuda equivocada (vehículos).
- Botones de pantallas de roles/usuarios sí son coherentes con el middleware de las guías.

**5.3 Ayudas abiertas a cualquier usuario logueado [HECHO].**
El grupo `auth` de `routes/ayuda.php` es la única barrera para más de 50 ayudas (maestros, dosimetría, stock, asistencia, QR, multimedia, notificaciones, partes/certificados/remitos, permisos, perfil, etc.). Un cliente puede leer la ayuda de administración de permisos, stock o asistencia. No hay datos sensibles, pero la ayuda de `gestionPermisos` es riesgosa por contenido.

**5.4 El índice no filtra por permiso [HECHO].**
`ayuda_general.blade.php`: solo se filtran con `can('enod')` OT e informes; Maestros (53-83), operación, dosimetría y multimedia se muestran a todos. Consecuencias: "Gestionar roles" (línea 81) lleva a 403 a quien no tiene `M_roles*/M_usuarios*`; "Gestionar permisos" y "Gestionar usuarios" abren ayudas de pantallas inaccesibles. Los criterios de `can('enod')` no coinciden con `T_partes_edita`, `T_certif_edita`, `T_remitos_edita`.

**5.5 Puntos de entrada [HECHO].**
Solo 17 botones `enod-help-button` en pantallas. Sin botón: 12 maestros, dosimetría (6 pantallas), asistencia, stock/compras, remitos, EPP, QR, multimedia, notificaciones, Perfil, formularios RI/PM/LP/US, creación/edición de OT (edición), partes, certificados. Tablero apunta al índice (`dashboard.blade.php:7`). Las cuatro `visualizar_*` y los alias `ayuda_maestros/dosimetria/multimedia` no tienen ningún enlace. Submenú de AYUDA GENERAL con anclas muertas (`sidebar-menu.blade.php:403-408`).

**5.6 Qué ve cada perfil [HECHO, resumen].**
- Sin permiso de edición en maestros: Nuevo/Editar/Eliminar quedan **deshabilitados** (grises), no ocultos (excepción: Documentaciones oculta "Nuevo"). Ninguna ayuda explica el estado gris.
- Informes con solo `T_informes_acceder`: editar/clonar/escaneados/anular deshabilitados, PDF y revisiones abiertos. Firmar exige tener el método en `usuario_metodos`, no un "permiso" como dice la ayuda.
- Partes y certificados sin `T_*_edita`: ocultan "Nuevo" y "original", deshabilitan Editar/Escaneados/Firmar.
- Dosimetría: sin `D_operador_Admin` cada uno ve solo lo suyo y edita solo lo del mismo día; sin `D_resumen_Admin` ve solo su fila. Ninguna ayuda lo explica.
- Acceso a una OT ajena: `ot.acceso` aborta con 403 "No tiene acceso a esta orden de trabajo."; las ayudas de informes no lo explican.
- Sin acceso a una pantalla: 403 genérico "No tenés acceso a esta pantalla".

**5.7 Nombres internos de permisos expuestos.**
- **No** exponen nombres: la gran mayoría de ayudas de prod.
- **Sí** exponen: catálogo de permisos en `gestionarRoles` (`R_costuras`, `T_certif_edita`, etc.; decisión razonable para quien administra roles, confirmar con sistemas); `reportesCosturas` (`R_costuras`, `costuras.blade.php:86`) y `reportesEstadisticasSoldaduras` (`R_estadisticas_soldaduras`, `:157`) en producción; `reportesPartes`/`reportesCertificados` en testing (`R_certificados_partes`, `T_certif_edita`); Plantas/permisos catalogados desvían a `M_soldadores_edita`.

**5.8 Seguridad pre-existente detectada (no es de la ayuda; derivar a sistemas) [HECHO].**
- `store/update/destroy` de usuarios, roles y permisos solo con `auth:api`+`ot.acceso` (`routes/api.php:21,48,190-195`); `destroy` sin middleware.
- Firma de partes (`routes/api.php:670`), certificados (`:696`), OT (`:79-80`) sin permiso en servidor.
- `OtSoldadoresController` sin permisos; Frentes, Plantas, EPP, Remitos, Stock (alta/ajuste/detalle), QR vehículos, multimedia (escritura), historial de dosimetría, `callViewPartes` (testing) sin middleware.
- Middlewares con errores: `Sistemas Admin|D_operador` y `Sistemas |D_resumen` (espacio) [HIPÓTESIS: 403 para rol solo Sistemas]; `AsistenciaController` lista nombres de métodos que no coinciden con las acciones.
- SQL sin parametrizar: `User::scopeFiltro` (`app/User.php:118-121`) y `Ots::scopeOtfiltro` (`app/Ots.php:68-72`).
- `InternoEquiposController:25` exige `T_equipos_actualiza` en store/destroy mientras la interfaz usa `M_interno_equipos_edita`.

---

## 6. Problemas de comprensión

- **[HECHO] Genericidad:** las `intro_simple` repiten fórmulas ("si la pantalla lo permite", "criterio disponible", "dato organizador") y secciones fijas ("Que deja listo", "De que depende"). No dicen qué completar, qué pasa al guardar ni qué errores salen.
- **[HECHO] Botones decorativos:** `partials/action_items.blade.php` dibuja botones por palabra clave bajo la leyenda "representan cómo se ven las acciones reales"; muestran Buscar/Nuevo/Eliminar donde no existen.
- **[HECHO] Falta "qué hacer si no veo la opción"** (botones grises, menú ausente, 403) en casi todas, salvo `gestionarRoles`, `guiaNoVeo`, `equipoEnInforme`.
- **[HECHO] Siglas y términos sin explicar:** FST, OC, EPS/WPS, PQR, CM, PK, RI/PM/LP/US/RD, OP/RX/E, SDF, mSv/μSv, "guard", "modal", "maestro", "stockeable", "frente", "centro de distribución", "cuño", "combinación", "T 1/2", "Restringido", "receptor", "CUIT", "EPP". Siglas de columnas de US (A.P., C.E., etc.).
- **[HECHO] Falta contexto de negocio:** para qué sirve un parte/certificado/remito, qué es firmar (y que no se deshace), qué es una revisión, anulado, borrador vs definitivo.
- **[HECHO] Voseo y ortografía:** las ayudas Blade/`intro_simple`/controlador están sin tildes ni ñ ("Esta seccion", "Gestion de stock", "contrasena") mientras artículos Vue y demos sí las llevan; el índice dice "Gestión de stock" y la ayuda abre con "Gestion de stock". Tono impersonal en Blade vs voseo en Vue y demos. "Elegi/necesitas/estes" mezclado en el índice de reportes. Títulos "Resumen funcional" y términos "consolidar", "salida documental", "contexto operativo" son jerga. Typo en la pantalla real "acualizados", "Certicado" (reportes), "EEP".
- **[HECHO] Mejores en comprensión:** `gestionarRoles`, `guiaAccesoUsuario`, `guiaNoVeo`, `equipoEnInforme`, `gestionEquipos`, `gestionInternoEquipos`, `reportesCosturas`.

---

## 7. Diferencias visuales entre generaciones

| Generación | Ayudas | Características | Observaciones |
|---|---|---|---|
| Vue `ayuda-indice` | Índice general | Tarjetas, buscador, chips | La mejor; sin filtro por permiso |
| Artículo Vue `ayuda-articulo` | Roles, acceso, no veo, OT/asignaciones/visualizar (9), equipos, interno equipos, equipo en informe | Hero, pasos, matriz, errores, relacionados, botón Volver, demo | Más completa y consistente; aun así 3 de las 9 de OT tienen demos desalineadas |
| Resumen funcional + demos (R) | Informes, partes, certificados, remitos, cambiar clave, buscar, gestión usuario | Blade a mano, doble demo (tabla del resumen y componente Vue) que se contradicen | Volver fijo a `/ayuda_general`; sin relacionados cruzados |
| `intro_simple` | Maestros (12), operación (12), dosimetría (5), perfil, permisos | Hero + paneles + relacionados; sin demo en la mayoría; sin botón Volver | Más pobre; "Apoyo visual" oculto; botones decorativos |
| Blade a mano de reportes | Reportes, costuras, estadísticas, (testing: partes, certificados) | Demos interactivas, FAQ, "Cómo usarlo" | Sin Volver, enlace al índice de reportes |
| `en_construccion` | Vistas huérfanas | Solo placeholder | Código muerto |

**[HECHO] Demos que no coinciden con la pantalla real:** abm genérico de usuarios (botón Ver, paginador); buscador (columnas/etiquetas inexistentes); cambio de clave (panel aislado); formulario OT (campos alfanuméricos, chips, Cancelar); formularios de informes (Cancelar/Clonar/Importar CSV/Gauss-metro/Equipo); certificados (selector de modalidad); remitos (Prefijo/Número bloqueados, pestañas, DNI de receptor); vehículos, documentaciones, fuentes, stock, interno fuente (columnas inventadas); `visualizar_*` ("sin botones de quitar"); estadísticas (códigos de defecto distintos entre demo y tabla estática); datos de muestra con apariencia real (`sgquinteros`, DNI de receptor).

---

## 8. Correcciones recomendadas agrupadas

### 8.1 Rápidas (sin decisión funcional)
- Reemplazar "Configuración > Roles/Permisos" por "MAESTROS > Roles/Permisos" (`gestionar-roles.js:80`, `AC:2731`).
- Corregir enlaces rotos: `/ayuda_gestion_usuario` en `ot.js:33,35` (usar `/gestionar_usuarios`); `ot.js` EPP/Riesgos hacia materiales; "Ir al reporte real" de estadísticas con `route('reporte-estadisticas-soldaduras','0')`; submenú muerto `sidebar-menu.blade.php:403-408`.
- Quitar acciones inexistentes: Eliminar (frentes), Buscar (proveedores, vehículos, fuentes, interno fuente, comitente, contratistas, soldadores, normas excepto fabricación, EPP), Copiar (asistencia), "reordenar" (multimedia), "Editar perfil".
- Eliminar enlace duplicado de notificaciones y renombrar "Gestionar roles y permisos".
- Corregir nombres de botones reales: "Informe original/Informe/Informes escaneados", "Certificado/Certificado Agrupado", "Importar Soldadores", "Agregar Junta/Posición", etc.
- Corregir demos: quitar Cancelar/Clonar/Importar CSV, "Gauss-metro", campo Equipo de LP, selector PLACAS/COSTURAS, tablas inventadas; borrar `demoTables` del controlador y dejar solo la demo Vue (`AC:1008,2109,2178,2253,2323`).
- Reemplazar "cerrá sesión y volvé a entrar" por "recargá la pantalla".
- Reemplazar datos de muestra con apariencia real (usuario `sgquinteros`, DNI de receptor).
- Pasar todo texto visible del controlador y Blade a español con tildes y ñ; unificar voseo.
- Agregar botón Volver a `intro_simple` y limpiar código muerto (arrays `legacyFunctionalSummary` de OT, vistas `en_construccion` y `help-back`).

### 8.2 De contenido (requieren redacción)
- Reescribir `gestionComitente` + `gestionContratistas` en una sola ayuda; `gestionFrentes`; `gestionStock` (separar Compras y Stock); `qr` (generar/exportar + qué pasa al escanear); las 4 de dosimetría con sus controles reales y las reglas de edición/perfil Admin; `gestionPermisos` (guía solo para Sistemas, advertir no renombrar/borrar).
- `crearOt`: quitar estados/bloqueos y "sugerido"; corregir lat/lon y obligatoriedades; explicar aviso al guardar, confirmaciones de edición, cambio de cliente que borra soldadores.
- `perfil`/`cambiarClave`: pasos numerados, ruta por el menú de usuario, clave actual obligatoria, mensajes reales, y "olvidé mi contraseña" (o quitar "restablecer" del índice).
- Agregar a las asignaciones: "clic en el nombre para ver documentos", aviso de visibilidad de la OT (quitar a alguien le quita el acceso, salvo `O_todas_las_ots`), "+/−" no guardan hasta Actualizar, mensajes de éxito/error, rol `Cliente` para usuarios de cliente [pendiente de confirmación].
- Informes: sumar bloqueo DDPPI, Digitalización/Escaneados, tipo Perfiles y Tramos, 12 pasadas DUCTO, instrumento PM según método de trabajo, tipo penetrante automático en LP, estructura real de US; aclarar firmar = método asignado; explicar revisión.
- Partes/certificados/remitos: campos y requisitos reales, parte manual, "Permitir anteriores", efectos de firmar, anular/desanular y stock, Prefijo/Número editables.
- Maestros: paso "Elegir cliente" en Soldadores y Plantas; datos obligatorios (Metros totales, Fecha de evaluación, T 1/2 en días y rango); documentar las 3 pantallas de normas; sección común "Si una opción está en gris" y "Qué ves al guardar o eliminar" sin nombrar permisos internos.
- Usuarios: demo propia con campos y botones reales (EEP, ACTIVO, Film, Firmas, Alarmas); permiso requerido y pantalla deshabilitada.
- Reportes: índice con los 11 reportes (o aclarar que lista solo los documentados); indicar Cliente y OT obligatorios y pestañas por permiso; sacar permisos internos.
- Agregar ayudas faltantes (tablero propio, equipos por OT, RD/TT/CV/RG/PMI/DZ si se decide).

### 8.3 Requieren decisión (funcional o de sistemas)
- Alinear permiso de ayuda y de pantalla (`enod` vs `T_*`/`O_alta`) o condicionar los botones; filtrar el índice por permiso; decidir qué ve un cliente.
- Agregar `enod-help-button` en las pantallas sin botón y definir a qué ayuda apunta cada una (listados vs formularios; normas = 3 pantallas); apuntar el tablero a una ayuda propia.
- Fusionar `generarInformes` con `visualizarInformes`, y las `visualizar_*` con sus asignaciones (o dejarlas como "misma pantalla sin permiso").
- Decidir si un parte/certificado firmado debe bloquearse (cambio de sistema) o la ayuda debe decir que se puede editar.
- Corregir defectos del sistema: email de Perfil (`UserController.php:216`), permisos de servidor, SQL concatenado, tooltip "EEP", cartel "undefined", `interno_sn` no seleccionado en remitos, mensaje de éxito "Nuevo usuario creado" en Clientes, espacio en `Sistemas |D_resumen`, `nuevo-users.vue` agrega `' Cliente'` con espacio.

---

## 9. Casos que necesitan intervención o confirmación humana

### Responsable funcional
1. Estados de OT (Editando/Activa/Cerrada): ¿qué debe bloquearse? ¿Se agrega el bloqueo o se quita de la ayuda?
2. Partes y certificados firmados: ¿deben quedar bloqueados? ¿Qué significa firmar y quién firma? ¿Se puede guardar un certificado sin partes o un remito sin productos/internos?
3. Remitos: ¿está bien que anular/desanular muevan stock aunque el origen no sea centro de distribución? ¿El número lo escribe el usuario?
4. Efecto de la casilla ACTIVO de un usuario; ¿puede cambiar su propio email/DNI desde Perfil?
5. Nombres y efectos de roles de negocio ("Operador", "Visualiza OT", "Ve-todas-las-OT") y descripciones del catálogo de permisos.
6. Qué ayudas debe ver un usuario cliente.
7. Significado de FST, "C (combinado)", "Proc.", "cuño", "combinación", CM y regla PLACAS/COSTURAS.
8. Procedimientos Enod: ¿deben ocultarse a quien consulta cuando vencen o no tienen fecha de caducidad?
9. Informes: "Clonado/Clonado Completo", límite de pasadas (DUCTO/PLANTA, "informe especial"), formato de numeración de RI ducto, flujo US por técnica, ayudas para métodos sin guía.
10. Comitente vs Contratista: ¿mismo maestro? ¿qué nombre ve el usuario? ¿cuál ayuda se conserva?
11. Frentes: significado de "Centro de Distribución" y "Control de Horas Extras"; Asistencia: significado de pagar, cierre de mes/semana, SDF; ¿Copiar debe existir?
12. Stock/EPP: efecto de anular una compra; flujo remito vs carga manual de EPP y descuento de stock.
13. Multimedia: significado de "Restringido"; ¿solo YouTube?; qué pasa al borrar categorías con hijos.
14. Notificaciones/Dosimetría: qué dispara cada aviso y plazos; unidad μSv/mSv; OP/RX/E y límites; estados del film; ¿Borrar sin confirmación es intencional?
15. Estadísticas: reglas defecto/indicación, reparto 0.5, rol lateral, "posición del reloj"; Costuras: "importados".
16. Fuentes: T 1/2 en días y rango; cuándo re-evaluar actividad; Clientes: ¿contacto obligatorio?; Interno equipos: significado de "Ubicación".
17. QR: ¿celular sin sesión debe llegar al login?
18. Reportes Partes/Certificados (testing): significado de "Fst", "Total/Parcial" antes de publicar.

### Sistemas
1. Qué es `enod` (permiso o rol), quién lo tiene, y si las ayudas deben seguir exigiéndolo.
2. Por qué `store/update/destroy` y firmas no validan permiso en servidor; rutas sin middleware listadas en 5.8; middlewares mal escritos; `T_equipos_actualiza` vs `M_interno_equipos_edita`; `M_soldadores_edita` usado en Plantas; `unique:users` en email de cliente.
3. Email de Perfil que no se guarda (`UserController.php:216`).
4. Rol `Cliente` requerido para ver OT de cliente y el `' Cliente'` con espacio en `nuevo-users.vue`.
5. Longitud real de `nro_interno` (5 en migración vs 10 en request y ayuda); FKs que impiden borrar equipos, internos, productos, unidades, proveedores, vehículos.
6. Procedimientos almacenados de estadísticas y costuras: que el de producción coincida con la migración de junio 2026.
7. SQL concatenado en `User::scopeFiltro` y `Ots::scopeOtfiltro`.
8. Botones de ayuda a agregar/corregir; submenú de ayuda muerto; rutas alias huérfanas; limpiar código muerto.
9. En testing: que los cambios sin commitear de la ayuda de certificados salgan junto con su compilado; `callViewPartes` sin middleware.
10. Defectos de pantalla ("undefined", "EEP", "Certicado", "acualizados", `interno_sn`, notificaciones con `href="#"`, id inexistente en multimedia da 500).

---

## 10. Archivos involucrados

Producción (base `C:/Users/Sakat/AppData/Local/Temp/claude/s/738060237937/scratchpad/prod-ro`):
- `routes/ayuda.php`, `routes/web.php`, `routes/api.php`
- `app/Http/Controllers/AyudaController.php` (constructor 11-24; contenido legacy 369-3300)
- `resources/views/ayuda/**` (incl. `ayuda_general`, `intro_simple`, `reportes.blade.php`, `reportes/*`, `partials/functional_summary`, `action_items`), `resources/views/errors/403.blade.php`
- `resources/js/components/ayuda/**` (`datos/*.js`, `abm-config.js`, `ayuda-demo-*.vue`, `comunes/ayuda-articulo.vue`), `resources/js/components/enod-help-button.vue`
- `resources/views/layouts/enod/partials/sidebar-menu.blade.php`, `layouts/enod/master.blade.php`
- Pantallas y componentes: `dashboard/*`, `ots/ots.vue`, `partes/partes.vue`, `certificados/certificados.vue`, `remitos/*`, `informes/*`, `abm-maestro/**`, `dosimetria/*`, `reportes/*`, `control-asistencia/*`, `asignaciones/*`, `multimedia/*`, `notificaciones/*`
- Backend: `UserController`, `RolesController`, `PermissionsController`, `OtsController`, `OtOperarios/Soldadores/Documentaciones/ProcedimientosPropiosController`, `Informes*Controller`, `PartesController`, `CertificadosController`, `RemitosController`, `StockController`, `AsistenciaController`, `QrController`, `Dosimetria*Controller`, `app/Ots.php`, `app/User.php`, `Requests/*`
- Testing (solo para exclusivas): `routes/ayuda.php`, `resources/views/ayuda/reportes/{partes,certificados}.blade.php`, `resources/js/components/reportes/{reporte-partes,reporte-certificados}.vue`, `app/Http/Controllers/ReporteCertificadosPartesController.php`
- Referencia previa: `docs/relevamiento-ayuda-enod-2026-12-18.md` (no tomada como verdad)
