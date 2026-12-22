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
      return $this->returnAyudaView('ayuda.gestionar_internofuente', 'Ayuda', '');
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
      return $this->returnAyudaView('ayuda.gestion_fuentes', 'Ayuda', '');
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
      return $this->returnAyudaView('ayuda.asistencia', 'Ayuda', '');
  }

  public function epp()
  {
      return $this->returnAyudaView('ayuda.epp', 'Ayuda', '');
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
      return $this->returnAyudaView('ayuda.historial_operadores', 'Ayuda', '');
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
      return $this->returnAyudaView('ayuda.multimedia_gestion', 'Ayuda', '');
  }

  public function multimediaVisualizacion()
  {
      return $this->returnAyudaView('ayuda.multimedia_visualizacion', 'Ayuda', '');
  }

  public function notificaciones()
  {
      return $this->returnAyudaView('ayuda.notificaciones', 'Ayuda', '');
  }

  public function modelos3d()
  {
      return $this->returnAyudaView('ayuda.modelos_3d', 'Ayuda', '');
  }

}





