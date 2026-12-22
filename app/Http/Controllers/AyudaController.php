<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AyudaController extends Controller
{


public function __construct()
{

    $this->middleware(['role_or_permission:Sistemas|enod'],['only' =>
     ['crearOt','asignarOperadores','asignarSoldadoresUsuarios','asignarSoldadoresUsuarios',
     'generarInformes','generarInformesRi','generarInformesLp','generarInformesPm','generarInformesUs','asignarVehiculos']]);

    // Las guias de roles solo las leen quienes administran usuarios o roles; cada seccion se ajusta luego a sus permisos.
    $this->middleware(['role_or_permission:Sistemas|M_roles|M_roles_edita|M_usuarios|M_usuarios_edita'],['only' =>
     ['guiaRoles','guiaAccesoUsuario','guiaNoVeo','gestionarRoles']]);

}

  /*
   * Bloque "Equipo" que se suma a las secciones de ayuda donde aparece un equipo.
   * La explicacion completa esta en "Como llega un equipo a un informe".
   * La clave es el titulo de la pagina (paginas de introduccion).
   */
  private function bloqueEquipoPara($clave)
  {
      $bloques = [
          'QR y documentacion asociada' => ['Metodo del equipo', [
              'La tabla muestra todos los metodos del equipo, una etiqueta por metodo, con el principal primero. El filtro por tipo de equipamiento y la busqueda siguen funcionando igual.',
          ]],
          'Gestionar internos de fuente' => ['Donde se usa la fuente', [
              'La fuente de un interno de equipo RI o RD se elige entre los internos de fuente cargados aca. Cambiarla queda anotado en el historial de fuentes del interno.',
          ]],
      ];

      return $bloques[$clave] ?? null;
  }

  private function returnAyudaView($viewName, $titulo = "Ayuda", $descripcion = '', array $viewData = [])
  {
      $user = auth()->user();
      $header_titulo = $titulo;
      $header_descripcion = $descripcion;

      return view($viewName, array_merge(
          compact('user', 'header_titulo', 'header_descripcion'),
          $viewData
      ));
  }

  private function returnAyudaIntroView($title, array $summary = [], array $sections = [], array $related = [], array $visuals = [], array $meta = [])
  {
      $user = auth()->user();
      $header_titulo = $title;
      $header_descripcion = '';

      $bloqueEquipo = $this->bloqueEquipoPara($title);
      if ($bloqueEquipo) {
          $sections[] = ['title' => $bloqueEquipo[0], 'paragraphs' => $bloqueEquipo[1]];
          $related[] = ['href' => route('ayuda-equipo-en-informe'), 'label' => 'Como llega un equipo a un informe'];
      }

      return view('ayuda.intro_simple', compact(
          'user',
          'header_titulo',
          'header_descripcion',
          'title',
          'summary',
          'sections',
          'related',
          'visuals',
          'meta'
      ));
  }

  private function functionalSections(array $managedData, array $actions, array $usage, $result, array $checks = [], array $buttons = [], array $dependencies = [], array $demoTables = [], array $routeUsage = [], array $requiredFields = [], array $blockedActions = [])
  {
      $tableItems = [];
      $fieldItems = [];
      $generalItems = [];

      foreach ($managedData as $item) {
          $normalized = mb_strtolower($item);

          if (str_contains($normalized, 'en la tabla') || str_contains($normalized, 'en el listado') || str_contains($normalized, 'la tabla')) {
              $tableItems[] = $item;
          } elseif (str_contains($normalized, 'en el formulario') || str_contains($normalized, 'se cargan') || str_contains($normalized, 'se carga')) {
              $fieldItems[] = $item;
          } else {
              $generalItems[] = $item;
          }
      }

      $sections = [];

      if (!empty($routeUsage)) {
          $sections[] = [
              'title' => 'Ruta de uso',
              'items' => $routeUsage,
          ];
      }

      if (!empty($fieldItems)) {
          $sections[] = [
              'title' => 'Que campos se cargan',
              'items' => $fieldItems,
          ];
      }

      if (!empty($requiredFields)) {
          $sections[] = [
              'title' => 'Campos obligatorios',
              'items' => $requiredFields,
          ];
      }

      if (!empty($generalItems)) {
          $sections[] = [
              'title' => 'Que datos se cargan o gestionan',
              'items' => $generalItems,
          ];
      }

      $sections[] = [
          'title' => 'Que acciones permite',
          'items' => $actions,
      ];

      if (!empty($buttons)) {
          $sections[] = [
              'title' => 'Botones y acciones disponibles',
              'items' => $buttons,
          ];
      }

      if (!empty($blockedActions)) {
          $sections[] = [
              'title' => 'Acciones bloqueadas por estado o permiso',
              'items' => $blockedActions,
          ];
      }

      if (!empty($tableItems)) {
          $sections[] = [
              'title' => 'Que muestra la tabla',
              'items' => $tableItems,
              'demo_table' => $demoTables['Que muestra la tabla'] ?? null,
          ];
      }

      $sections[] = [
          'title' => 'Como se usa en la practica',
          'items' => $usage,
      ];

      if (!empty($dependencies)) {
          $sections[] = [
              'title' => 'De que depende',
              'items' => $dependencies,
          ];
      }

      if (!empty($checks)) {
          $sections[] = [
              'title' => 'Que revisar antes de guardar o cerrar',
              'items' => $checks,
          ];
      }

      $sections[] = [
          'title' => 'Que deja listo',
          'paragraphs' => is_array($result) ? $result : [$result],
      ];

      return $sections;
  }

  private function legacyFunctionalSummary(array $table = [], array $fields = [], array $actions = [], array $buttons = [], array $usage = [], array $dependencies = [], array $checks = [], $result = null, array $demoTables = [], array $routeUsage = [], array $requiredFields = [], array $blockedActions = [])
  {
      $sections = [];

      if (!empty($routeUsage)) {
          $sections[] = [
              'title' => 'Ruta de uso',
              'items' => $routeUsage,
          ];
      }

      if (!empty($fields)) {
          $sections[] = [
              'title' => 'Que campos se cargan',
              'items' => $fields,
          ];
      }

      if (!empty($requiredFields)) {
          $sections[] = [
              'title' => 'Campos obligatorios',
              'items' => $requiredFields,
          ];
      }

      if (!empty($actions)) {
          $sections[] = [
              'title' => 'Que acciones permite',
              'items' => $actions,
          ];
      }

      if (!empty($buttons)) {
          $sections[] = [
              'title' => 'Botones y acciones disponibles',
              'items' => $buttons,
          ];
      }

      if (!empty($blockedActions)) {
          $sections[] = [
              'title' => 'Acciones bloqueadas por estado o permiso',
              'items' => $blockedActions,
          ];
      }

      if (!empty($table)) {
          $sections[] = [
              'title' => 'Que muestra la tabla',
              'items' => $table,
              'demo_table' => $demoTables['Que muestra la tabla'] ?? null,
          ];
      }

      if (!empty($usage)) {
          $sections[] = [
              'title' => 'Como se usa en la practica',
              'items' => $usage,
          ];
      }

      if (!empty($dependencies)) {
          $sections[] = [
              'title' => 'De que depende',
              'items' => $dependencies,
          ];
      }

      if (!empty($checks)) {
          $sections[] = [
              'title' => 'Que revisar antes de guardar o cerrar',
              'items' => $checks,
          ];
      }

      if (!is_null($result)) {
          $sections[] = [
              'title' => 'Que deja listo',
              'paragraphs' => is_array($result) ? $result : [$result],
          ];
      }

      return $sections;
  }

  public function openAyuda(){

    return $this->returnAyudaView('ayuda.ayuda_general', "", "");

  }

  public function cambiarClave()
  {
      return $this->returnAyudaView('ayuda.cambiar_clave', 'Ayuda', '');
  }

  public function BuscarFormularios()
  {
      return $this->returnAyudaView('ayuda.buscar_formularios', 'Ayuda', '');
  }

  public function VisualizarDocOperadores(){

    return $this->returnAyudaView('ayuda.visualizar_doc_operadores', 'Ayuda', '');

  }

  public function VisualizarGestionUsuario()
  {
      return $this->returnAyudaView('ayuda.gestion_usuario', 'Ayuda', '');
  }

  public function visualizarOt(){

    return $this->returnAyudaView('ayuda.visualizar_ot', 'Ayuda', '');

  }

  public function crearOt()
  {
      return $this->returnAyudaView('ayuda.crear_ot', "", "");
  }

  public function asignarOperadores(){

    return $this->returnAyudaView('ayuda.asignar_operadores', 'Ayuda', '');

  }

  public function asignarSoldadoresUsuarios(){

    return $this->returnAyudaView('ayuda.asignar_soldadores_usuarios', 'Ayuda', '');

  }

  public function generarInformes()
  {
      return $this->returnAyudaView('ayuda.generar_informes', 'Ayuda', '');
  }



  public function generarInformesRi()
  {
      return $this->returnAyudaView('ayuda.generar_informes_ri', 'Ayuda', '');
  }

  public function generarInformesUs()
  {
      return $this->returnAyudaView('ayuda.generar_informes_us', 'Ayuda', '');
  }

  public function generarInformesPm()
  {
      return $this->returnAyudaView('ayuda.generar_informes_pm', 'Ayuda', '');
  }

  public function generarInformesLp()
  {
      return $this->returnAyudaView('ayuda.generar_informes_lp', 'Ayuda', '');
  }
  public function asignarVehiculos(){

    return $this->returnAyudaView('ayuda.asignar_vehiculos', 'Ayuda', '');

  }

  public function visualizarVehiculos(){

    return $this->returnAyudaView('ayuda.visualizar_vehiculos', 'Ayuda', '');

  }

  public function AsignarProcedimientos(){

    return $this->returnAyudaView('ayuda.asignar_procedimientos', 'Ayuda', '');

  }

  public function visualizarProcedimientos(){

    return $this->returnAyudaView('ayuda.visualizar_procedimientos', 'Ayuda', '');

  }

  public function creacionRemito()
  {
      return $this->returnAyudaView('ayuda.creacion_remito', 'Ayuda', '');
  }

  public function gestionNormas()
  {
      return $this->returnAyudaView('ayuda.gesiton_normas', 'Ayuda', '');
  }

  public function gestionMedidas()
  {
      return $this->returnAyudaView('ayuda.gestiona_medidas', 'Ayuda', '');
  }

  public function gestionarInternoFuente()
  {
      return $this->returnAyudaIntroView(
          'Gestionar internos de fuente',
          [
              'Esta seccion administra cada fuente individual del sistema, no solo el maestro general. Aqui se controla la unidad concreta que despues se consulta, se documenta o se traza.',
              'La pantalla permite revisar internos ya cargados, crear nuevos, editar datos operativos y eliminar registros cuando corresponde.',
          ],
          $this->functionalSections(
              [
                  'Identificacion unica de cada interno de fuente.',
                  'Vinculo con la fuente base y sus datos tecnicos.',
                  'Informacion util para trazabilidad, documentacion y consulta operativa.',
              ],
              [
                  'Consultar internos existentes en el listado.',
                  'Crear un nuevo interno cuando ingresa una fuente concreta al circuito.',
                  'Editar el interno para actualizar numero, estado o datos asociados.',
                  'Eliminar registros que no deben permanecer activos, segun permisos y relaciones existentes.',
                  'Buscar por identificacion o datos visibles del interno.',
              ],
              [
                  'Primero se verifica si la fuente base ya existe y luego se da de alta el interno individual.',
                  'Desde el listado se localiza cada unidad para corregir datos o revisar su estado antes de usarla en otro circuito.',
                  'La informacion del interno se mantiene actualizada para que QR, documentacion y reportes no queden desalineados.',
              ],
              'Cada fuente individual queda identificada y lista para integrarse con documentacion, trazabilidad y consultas posteriores.',
              [
                  'Que el interno este vinculado a la fuente correcta.',
                  'Que el identificador no se repita con otro registro activo.',
              ],
              [
                  'Nuevo: da de alta un interno de fuente nuevo.',
                  'Editar: actualiza numero, estado o datos operativos del interno.',
                  'Eliminar: quita el interno si ya no debe seguir activo y no tiene relaciones bloqueantes.',
                  'Buscar: localiza rapidamente una fuente individual dentro del listado.',
              ],
              [],
              [
                  'Que muestra la tabla' => [
                      'caption' => 'Ejemplo del listado de internos de fuente.',
                      'columns' => ['Interno', 'Fuente base', 'Estado', 'Trazabilidad', 'Acciones'],
                      'rows' => [
                          [
                              'FTE-08',
                              'Ir-192',
                              ['type' => 'badge', 'text' => 'Activo', 'class' => 'ayuda_demo_badge--success'],
                              'Control vigente',
                              ['type' => 'actions', 'items' => [
                                  ['label' => 'Editar', 'description' => '', 'icon' => 'fa fa-edit', 'class' => 'btn btn-warning btn-sm ayuda_btn_demo', 'mode' => 'icon', 'text' => ''],
                                  ['label' => 'Eliminar', 'description' => '', 'icon' => 'fa fa-trash', 'class' => 'btn btn-enod-danger btn-sm ayuda_btn_demo', 'mode' => 'icon', 'text' => ''],
                              ]],
                          ],
                          [
                              'FTE-12',
                              'Se-75',
                              ['type' => 'badge', 'text' => 'Baja', 'class' => 'ayuda_demo_badge--warning'],
                              'Sin uso',
                              ['type' => 'actions', 'items' => [
                                  ['label' => 'Editar', 'description' => '', 'icon' => 'fa fa-edit', 'class' => 'btn btn-warning btn-sm ayuda_btn_demo', 'mode' => 'icon', 'text' => ''],
                              ]],
                          ],
                      ],
                  ],
              ]
          ),
          [
              ['href' => route('ayuda-gestion-fuentes'), 'label' => 'Gestionar fuentes'],
              ['href' => route('ayuda-qr'), 'label' => 'QR y documentacion asociada'],
              ['href' => route('ayuda-reportes'), 'label' => 'Reportes'],
          ],
          [
              'Captura del listado de internos de fuente.',
              'GIF de alta o edicion del interno.',
          ],
          [
              'audience' => 'Operacion tecnica y trazabilidad',
          ]
      );
  }

  public function gestionCliente()
  {
      return $this->returnAyudaView('ayuda.gestion_cliente', 'Ayuda', '');
  }

  public function gestionComitente()
  {
      return $this->returnAyudaView('ayuda.gestion_comitente', "", "");
  }

  public function gestionDocumentaciones()
  {
      return $this->returnAyudaView('ayuda.gestion_documentaciones', 'Ayuda', '');
  }

  public function gestionEquipos()
  {
      return $this->returnAyudaView('ayuda.gestion_equipos', 'Ayuda', '');
  }

  public function gestionInternoEquipos()
  {
      return $this->returnAyudaView('ayuda.gestion_internoequipos', 'Ayuda', '');
  }

  public function guiaRoles()
  {
      return redirect()->route('ayuda-gestionar-roles');
  }

  public function guiaAccesoUsuario()
  {
      return $this->returnAyudaView('ayuda.guia', 'Ayuda', '', ['entidad' => 'guia-acceso-usuario']);
  }

  public function guiaNoVeo()
  {
      return $this->returnAyudaView('ayuda.guia', 'Ayuda', '', ['entidad' => 'guia-no-veo']);
  }

  public function equipoEnInforme()
  {
      return $this->returnAyudaView('ayuda.equipo_en_informe', 'Ayuda', '');
  }

  public function gestionFuentes()
  {
      return $this->returnAyudaIntroView(
          'Gestionar fuentes',
          [
              'Esta seccion administra el maestro general de fuentes que despues se individualizan mediante internos y se vinculan con documentacion o trazabilidad.',
              'Funciona como catalogo base: desde el listado se consultan fuentes cargadas, se crean nuevas referencias, se editan datos tecnicos y se eliminan registros cuando corresponde.',
          ],
          $this->functionalSections(
              [
                  'En la tabla se muestran codigo y descripcion de cada fuente.',
                  'En el formulario se cargan codigo, descripcion y el valor T 1/2 de la fuente.',
                  'La fuente funciona como catalogo base para despues crear internos de fuente con datos particulares.',
              ],
              [
                  'Consultar el listado de fuentes ya registradas.',
                  'Crear nuevas fuentes cuando hace falta una referencia base para el circuito.',
                  'Editar codigo, descripcion o T 1/2.',
                  'Eliminar fuentes del maestro si no deben seguir activas y no estan bloqueadas por relaciones.',
              ],
              [
                  'Se revisa el maestro para verificar si la fuente ya fue cargada antes de crear otra.',
                  'La referencia base se completa una sola vez y luego se usa para dar de alta internos individuales.',
                  'Cuando cambia la definicion tecnica, se corrige aqui para mantener trazabilidad consistente.',
              ],
              'La fuente queda disponible como base para internos, documentacion y consultas operativas posteriores.',
              [],
              [
                  'Nuevo: abre el modal para cargar codigo, descripcion y T 1/2.',
                  'Editar: corrige datos tecnicos o identificatorios de la fuente.',
                  'Eliminar: quita una fuente del maestro cuando ya no corresponde seguir usandola.',
                  'Buscar: localiza rapidamente una fuente dentro del listado.',
              ],
              [
                  'Los internos de fuente dependen de que la fuente base exista previamente en este maestro.',
                  'QR y documentacion despues usan esa relacion base para mostrar trazabilidad.',
              ],
              [
                  'Que muestra la tabla' => [
                      'caption' => 'Ejemplo del maestro de fuentes base.',
                      'columns' => ['Codigo', 'Descripcion', 'T 1/2', 'Acciones'],
                      'rows' => [
                          [
                              'F-001',
                              'Iridio 192',
                              '74 dias',
                              ['type' => 'actions', 'items' => [
                                  ['label' => 'Editar', 'description' => '', 'icon' => 'fa fa-edit', 'class' => 'btn btn-warning btn-sm ayuda_btn_demo', 'mode' => 'icon', 'text' => ''],
                                  ['label' => 'Eliminar', 'description' => '', 'icon' => 'fa fa-trash', 'class' => 'btn btn-enod-danger btn-sm ayuda_btn_demo', 'mode' => 'icon', 'text' => ''],
                              ]],
                          ],
                          [
                              'F-002',
                              'Selenio 75',
                              '120 dias',
                              ['type' => 'actions', 'items' => [
                                  ['label' => 'Editar', 'description' => '', 'icon' => 'fa fa-edit', 'class' => 'btn btn-warning btn-sm ayuda_btn_demo', 'mode' => 'icon', 'text' => ''],
                              ]],
                          ],
                      ],
                  ],
              ]
          ),
          [
              ['href' => route('ayuda-gestion-interno-fuente'), 'label' => 'Gestionar internos de fuente'],
              ['href' => route('ayuda-qr'), 'label' => 'QR y documentacion asociada'],
              ['href' => route('ayuda-reportes'), 'label' => 'Reportes'],
          ],
          [
              'Captura del listado de fuentes.',
              'GIF de alta o edicion del maestro.',
          ],
          [
              'audience' => 'Operacion tecnica y trazabilidad',
          ]
      );
  }

  public function gestionMateriales()
  {
      return $this->returnAyudaView('ayuda.gestion_materiales', 'Ayuda', '');
  }

  public function gestionProductos()
  {
      return $this->returnAyudaView('ayuda.gestion_productos', 'Ayuda', '');
  }

  public function gestionServicios()
  {
      return $this->returnAyudaView('ayuda.gestion_servicios', 'Ayuda', '');
  }

  public function gestionSoldadores()
  {
      return $this->returnAyudaView('ayuda.gestion_soldadores', 'Ayuda', '');
  }

  public function gestionUnidadesDeMedida()
  {
      return $this->returnAyudaView('ayuda.gestion_unidadesdemedida', 'Ayuda', '');
  }

  public function gestionarRoles()
  {
      return $this->returnAyudaView('ayuda.guia', 'Ayuda', '', ['entidad' => 'gestionar-roles']);
  }

  public function visualizarInformes()
  {
      return $this->returnAyudaView('ayuda.visualizacion_infomres', 'Ayuda', '');
  }

  public function crearParteDiario()
  {
      return $this->returnAyudaView('ayuda.crear_parte_diario', 'Ayuda', '', [
          'functionalSummaryTitle' => 'Resumen funcional',
          'functionalSummarySections' => $this->legacyFunctionalSummary(
              [
                  'Durante la carga se muestran tablas internas para informes pendientes, responsables, vehiculos y servicios de la jornada.',
              ],
              [
                  'OT, obra, fecha, tipo de servicio, horario y observaciones.',
                  'Responsables, vehiculos, servicios adicionales e informes pendientes del contexto.',
              ],
              [
                  'Crear partes diarios normales o manuales.',
                  'Consolidar la jornada a partir de informes e informacion complementaria.',
                  'Guardar el parte para PDF y futura certificacion.',
              ],
              [
                  'Nuevo: inicia un parte diario o parte manual desde la OT.',
                  'Guardar: registra el parte diario.',
                  'PDF: abre la salida del parte ya guardado.',
              ],
              [
                  'Se define la jornada, se revisan informes pendientes y luego se completa el complemento operativo antes de guardar.',
              ],
              [
                  'Depende de una OT existente, informes ya cargados y operadores/vehiculos disponibles para la jornada.',
              ],
              [
                  'Que fecha, obra e informes asociados correspondan a la jornada correcta.',
              ],
              'La jornada queda consolidada en un parte diario listo para PDF, consulta y certificacion.',
              [
                  'Que muestra la tabla' => [
                      'caption' => 'Ejemplo de la tabla de informes pendientes que se consolida dentro del parte.',
                      'columns' => ['Tipo', 'Numero', 'Fecha', 'Estado', 'Accion'],
                      'rows' => [
                          [
                              'RI',
                              'RI-00452',
                              '18/03/2026',
                              ['type' => 'badge', 'text' => 'Pendiente', 'class' => 'ayuda_demo_badge--warning'],
                              ['type' => 'actions', 'items' => [
                                  ['label' => 'Incluir', 'style' => 'default', 'icon' => 'fa fa-check-square-o'],
                              ]],
                          ],
                          [
                              'PM',
                              'PM-00118',
                              '18/03/2026',
                              ['type' => 'badge', 'text' => 'Pendiente', 'class' => 'ayuda_demo_badge--warning'],
                              ['type' => 'actions', 'items' => [
                                  ['label' => 'Incluir', 'style' => 'default', 'icon' => 'fa fa-check-square-o'],
                              ]],
                          ],
                      ],
                  ],
              ],
              [
                  'OT > Partes > Nuevo / Parte manual.',
              ],
              [
                  'Fecha, obra, tipo de servicio y la jornada a consolidar con sus informes asociados.',
              ],
              [
                  'Guardar puede quedar bloqueado si faltan datos de jornada o si no hay contexto suficiente para consolidar el parte.',
              ]
          )
      ]);
  }

  public function visualizarParteDiario()
  {
      return $this->returnAyudaView('ayuda.visualizar_parte_diario', "", "");
  }

  public function crearCertificados()
  {
      return $this->returnAyudaView('ayuda.crear_certificados', 'Ayuda', '');
  }

  public function visualizarCertificados()
  {
      return $this->returnAyudaView('ayuda.visualizar_certificados', "", "");
  }

  public function perfil()
  {
      return $this->returnAyudaView('ayuda.perfil', 'Ayuda', '');
  }

  public function gestionProveedores()
  {
      return $this->returnAyudaView('ayuda.gestion_proveedores', 'Ayuda', '');
  }

  public function gestionFrentes()
  {
      return $this->returnAyudaView('ayuda.gestion_frentes', "", "");
  }

  public function gestionVehiculos()
  {
      return $this->returnAyudaView('ayuda.gestion_vehiculos', 'Ayuda', '');
  }

  public function gestionPlantas()
  {
      return $this->returnAyudaView('ayuda.gestion_plantas', 'Ayuda', '');
  }

  public function gestionContratistas()
  {
      return $this->returnAyudaView('ayuda.gestion_comitente', "", "");
  }

  public function gestionPermisos()
  {
      return $this->returnAyudaView('ayuda.gestion_permisos', "", "");
  }

  public function gestionStock()
  {
      return $this->returnAyudaView('ayuda.stock', "", "");
  }

  public function asistencia()
  {
      return $this->returnAyudaIntroView(
          'Control de asistencia',
          [
              'Esta seccion administra la asistencia vinculada a personas, contratistas, horas o servicios segun el circuito operativo disponible.',
              'La pantalla permite registrar asistencia, consultar registros existentes, editarlos, copiarlos, resumir informacion y emitir salidas documentales cuando corresponde.',
          ],
          $this->functionalSections(
              [
                  'Registros de asistencia por persona, contratista, servicio o cantidad de horas.',
                  'Datos necesarios para resumenes, pagos y controles posteriores.',
                  'Historial o listados de asistencia cargada.',
              ],
              [
                  'Consultar registros existentes.',
                  'Crear asistencia nueva.',
                  'Editar o copiar asistencia cuando el circuito lo permite.',
                  'Revisar resumenes o pagos asociados.',
                  'Emitir PDF u otras salidas disponibles.',
              ],
              [
                  'Se carga asistencia en el momento operativo o en cortes periodicos segun el uso del modulo.',
                  'Si un registro quedo mal o debe repetirse una base similar, se usa edicion o copia para ahorrar carga manual.',
                  'Despues se consulta el resumen para control interno y salida administrativa.',
              ],
              'La asistencia queda registrada con suficiente detalle para control interno, resumenes y seguimiento administrativo.',
              [],
              [
                  'Nuevo: crea un registro de asistencia.',
                  'Editar: corrige una asistencia ya cargada.',
                  'Copiar: reutiliza una base similar cuando la pantalla lo permite.',
                  'Buscar y filtrar: localiza registros por fecha, persona o servicio.',
                  'PDF o resumen: genera salidas documentales y de control cuando corresponden.',
              ]
          ),
          [
              ['href' => route('ayuda-gestion-contratistas'), 'label' => 'Gestionar contratistas'],
              ['href' => route('ayuda-epp'), 'label' => 'Asignacion de EPP'],
              ['href' => route('ayuda-reportes'), 'label' => 'Reportes'],
          ],
          [
              'GIF de alta, edicion y copia de asistencia.',
              'Captura de resumenes, pagos y PDF.',
          ]
      );
  }

  public function epp()
  {
      return $this->returnAyudaIntroView(
          'Asignacion de EPP',
          [
              'Esta seccion administra la asignacion de elementos de proteccion personal y deja trazabilidad por operador, remito o carga manual.',
              'El modulo permite consultar entregas existentes, cargar nuevas asignaciones y reconstruir que se entrego, a quien y bajo que referencia operativa.',
          ],
          $this->functionalSections(
              [
                  'Asignaciones de elementos de proteccion por operador o referencia operativa.',
                  'Productos o elementos entregados y su cantidad.',
                  'Vinculo con remitos cuando la entrega nace desde ese circuito.',
              ],
              [
                  'Consultar asignaciones existentes.',
                  'Crear entregas nuevas desde remito, operador o carga manual segun el flujo disponible.',
                  'Revisar historial o resumen de entregas.',
              ],
              [
                  'Se define primero el origen de la asignacion y luego se cargan los elementos entregados.',
                  'El modulo se usa para dejar evidencia operativa de la entrega y para poder consultarla despues sin registros externos.',
              ],
              'Cada entrega queda registrada y luego puede consultarse en reportes, resumenes o controles internos.',
              [],
              [
                  'Nueva asignacion: registra una entrega de EPP por operador, remito o carga manual.',
                  'Consultar historial: revisa entregas ya realizadas.',
                  'Buscar: ayuda a localizar entregas por operador o referencia disponible.',
              ]
          ),
          [
              ['href' => route('ayuda-creacion-remito'), 'label' => 'Remitos'],
              ['href' => route('ayuda-gestion-usuario'), 'label' => 'Gestionar usuarios'],
              ['href' => route('ayuda-stock'), 'label' => 'Gestion de stock'],
          ],
          [
              'GIF de asignacion por remito y por operador.',
              'Captura del resumen o historial de EPP.',
          ]
      );
  }

  public function dosimetriaOperador()
  {
      return $this->returnAyudaView('ayuda.dosimetria_operador', 'Ayuda', '');
  }

  public function dosimetriaRx()
  {
      return $this->returnAyudaView('ayuda.dosimetria_rx', 'Ayuda', '');
  }

  public function dosimetriaEstados()
  {
      return $this->returnAyudaView('ayuda.dosimetria_estados', 'Ayuda', '');
  }

  public function dosimetriaResumen()
  {
      return $this->returnAyudaView('ayuda.dosimetria_resumen', 'Ayuda', '');
  }

  public function historialOperadores()
  {
      return $this->returnAyudaIntroView(
          'Historial de operadores',
          [
              'Esta seccion permite reconstruir informacion historica vinculada a cada operador dentro del modulo de dosimetria.',
              'Se usa cuando el resumen general no alcanza y hace falta rastrear antecedentes, periodos o evolucion individual.',
          ],
          $this->functionalSections(
              [
                  'Historial por operador.',
                  'Consultas por periodo o criterio disponible.',
                  'Base para rastrear antecedentes y compararlos con el resumen general.',
              ],
              [
                  'Buscar por operador.',
                  'Consultar antecedentes por periodo.',
                  'Cruzar la lectura con resumenes o datos complementarios.',
              ],
              [
                  'Se usa al investigar antecedentes o validar informacion previa a una decision operativa.',
              ],
              'El usuario puede reconstruir el recorrido historico del operador sin depender de registros manuales externos.',
              [],
              [
                  'Buscar: localiza el operador dentro del historial.',
                  'Filtrar por periodo: acota la consulta al tramo que se necesita revisar.',
              ]
          ),
          [
              ['href' => route('ayuda-dosimetria-operador'), 'label' => 'Dosimetria de operador'],
              ['href' => route('ayuda-dosimetria-resumen'), 'label' => 'Resumen de dosimetria'],
          ],
          [
              'GIF de busqueda por operador y consulta por periodo.',
          ]
      );
  }

  public function reportes()
  {
      return $this->returnAyudaView('ayuda.reportes', "", "");
  }

  public function reportesEstadisticasSoldaduras()
  {
      return $this->returnAyudaView('ayuda.reportes.estadisticas_soldaduras', "", "");
  }

  public function reportesCosturas()
  {
      return $this->returnAyudaView('ayuda.reportes.costuras', "", "");
  }

  public function reportesPartes()
  {
      return $this->returnAyudaView('ayuda.reportes.partes', "", "");
  }

  public function reportesCertificados()
  {
      return $this->returnAyudaView('ayuda.reportes.certificados', "", "");
  }

  public function qr()
  {
      return $this->returnAyudaView('ayuda.qr', "", "");
  }

  public function multimediaGestion()
  {
      return $this->returnAyudaIntroView(
          'Gestion de multimedia',
          [
              'La gestion de multimedia concentra la administracion del contenido que luego se publica para consulta de usuarios.',
              'Incluye la organizacion por categorias o subcategorias y la carga de piezas disponibles para visualizacion.',
          ],
          $this->functionalSections(
              [
                  'Categorias, subcategorias y contenido multimedia publicado.',
                  'Estructura de navegacion que despues ve el usuario final.',
                  'Piezas disponibles para visualizacion posterior.',
              ],
              [
                  'Consultar contenido y estructura publicada.',
                  'Crear o reorganizar categorias y subcategorias.',
                  'Dar de alta, retirar o reordenar contenido multimedia.',
              ],
              [
                  'Se usa cuando hace falta cargar material nuevo o reorganizar la forma en que se presenta.',
              ],
              'El contenido queda clasificado y listo para su posterior consulta desde la vista de visualizacion.',
              [],
              [
                  'Nuevo: crea categorias, subcategorias o contenido nuevo.',
                  'Editar o reordenar: ajusta estructura y posicion del contenido publicado.',
                  'Eliminar: retira material que ya no debe quedar visible.',
              ]
          ),
          [
              ['href' => route('ayuda-multimedia-visualizacion'), 'label' => 'Visualizacion de multimedia'],
              ['href' => route('ayuda-modelos-3d'), 'label' => 'Modelos 3D'],
          ],
          [
              'GIF de alta y organizacion de contenido multimedia.',
              'Captura de categorias y subcategorias.',
          ]
      );
  }

  public function multimediaVisualizacion()
  {
      return $this->returnAyudaIntroView(
          'Visualizacion de multimedia',
          [
              'Esta vista permite recorrer el contenido multimedia ya publicado y consumido por el usuario final.',
              'A diferencia de la gestion, aqui el foco esta en navegar, filtrar y abrir contenido disponible.',
          ],
          $this->functionalSections(
              [
                  'Contenido multimedia ya publicado.',
                  'Categorias y subcategorias para navegar el material.',
                  'Piezas disponibles para apertura y consulta.',
              ],
              [
                  'Consultar el listado de contenido disponible.',
                  'Navegar por categoria o subcategoria.',
                  'Abrir y recorrer el material publicado.',
              ],
              [
                  'Se usa cuando un usuario necesita encontrar material ya cargado sin entrar al modulo de administracion.',
              ],
              'El usuario llega al contenido correcto sin depender del modulo de administracion.',
              [],
              [
                  'Buscar o navegar: recorre contenido por categoria o subcategoria.',
                  'Abrir: muestra el material multimedia publicado.',
              ]
          ),
          [
              ['href' => route('ayuda-multimedia-gestion'), 'label' => 'Gestion de multimedia'],
              ['href' => route('ayuda-modelos-3d'), 'label' => 'Modelos 3D'],
          ],
          [
              'GIF de navegacion por categorias y apertura del detalle.',
          ]
      );
  }

  public function notificaciones()
  {
      return $this->returnAyudaIntroView(
          'Notificaciones y alarmas',
          [
              'Esta seccion agrupa los avisos del sistema, las alarmas configuradas y los receptores que participan del circuito de notificacion.',
              'Su objetivo es que el usuario entienda que eventos requieren seguimiento y como se distribuyen esas alertas.',
          ],
          $this->functionalSections(
              [
                  'Notificaciones recibidas, alarmas activas y destinatarios relacionados.',
                  'Eventos del sistema que requieren lectura o seguimiento.',
                  'Base de consulta para entender el circuito de avisos.',
              ],
              [
                  'Consultar avisos pendientes.',
                  'Revisar alarmas o configuraciones relacionadas.',
                  'Entender quien recibe una alerta y por que motivo.',
              ],
              [
                  'Se usa cuando aparece una notificacion, cuando hace falta investigar una alerta o cuando se valida la distribucion de avisos.',
              ],
              'El usuario comprende que eventos debe seguir y que configuraciones sostienen ese circuito de avisos.',
              [],
              [
                  'Ver notificacion: abre el aviso o contexto relacionado.',
                  'Consultar alarmas: revisa el origen y estado de una alerta.',
              ]
          ),
          [
              ['href' => route('ayuda-perfil'), 'label' => 'Perfil de usuario'],
              ['href' => route('ayuda-gestion-usuario'), 'label' => 'Gestionar usuarios'],
          ],
          [
              'Captura del listado de notificaciones y alarmas.',
              'GIF de lectura o seguimiento de una alerta.',
          ]
      );
  }

  public function modelos3d()
  {
      return $this->returnAyudaIntroView(
          'Modelos 3D',
          [
              'El modulo de modelos 3D permite gestionar o consultar representaciones visuales dentro del sistema.',
              'Su documentacion tiene sentido separada porque mezcla carga de contenido con visualizacion interactiva.',
          ],
          $this->functionalSections(
              [
                  'Listado de modelos disponibles.',
                  'Acceso al visualizador 3D.',
                  'Material o referencia asociada al modelo cuando aplica.',
              ],
              [
                  'Consultar modelos disponibles.',
                  'Abrir el visualizador 3D.',
                  'Usar el modulo como apoyo visual o tecnico segun el contenido publicado.',
              ],
              [
                  'Se usa para localizar una representacion visual y abrirla sin depender de rutas internas del sistema.',
              ],
              'El usuario puede localizar el modelo correcto y abrir su visualizacion sin depender de rutas internas no documentadas.',
              [],
              [
                  'Consultar listado: permite revisar los modelos disponibles.',
                  'Abrir visualizador: muestra el modelo 3D seleccionado.',
              ]
          ),
          [
              ['href' => route('ayuda-multimedia-gestion'), 'label' => 'Gestion de multimedia'],
              ['href' => route('ayuda-multimedia-visualizacion'), 'label' => 'Visualizacion de multimedia'],
          ],
          [
              'Captura del listado de modelos.',
              'GIF del acceso al visualizador 3D.',
          ]
      );
  }

}





