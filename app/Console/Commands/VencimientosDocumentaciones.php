<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;
use App\Mail\ResumenVencimientosMailable;
use App\Mail\ResumenVencimientosUsuarioMailable;

use App\Documentaciones;
use App\Alarmas;
use App\AlarmaReceptor;
use App\TiposDocumentosUsuarios;
use App\TipoEquipamiento;
Use App\User;

class VencimientosDocumentaciones extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'command:VencimientosDocumentaciones
                            {--simular : No envia mails ni notificaciones ni actualiza alarmas, solo informa cuantos saldrian}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Envía un mail resumen a receptores y usuarios con las documentaciones próximas a vencer (días parametrizables)';

    private $simular = false;
    private $cantidadMails = 0;
    private $cantidadWeb = 0;

    // email => ['nombre' => ..., 'secciones' => [titulo => ['url' => ..., 'filas' => [...]]]]
    private $resumenReceptores = [];
    // email => ['nombre' => ..., 'filas' => [...]]
    private $resumenUsuarios = [];
    private $receptoresPorTipo = [];

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
        DB::enableQueryLog();
        $this->simular = (bool) $this->option('simular');
        Log::debug("Se ejecutó la tarea" . ($this->simular ? ' (simulacion)' : ''));
        $alarmas = Alarmas::all();

        /* USUARIOS */
        $tipos_doc_usuarios = TiposDocumentosUsuarios::all();

        foreach ($tipos_doc_usuarios as $tipo_doc) {

            $alarma =  (new \App\Http\Controllers\AlarmasController)->BuscarAlarma($alarmas,$tipo_doc->codigo_alarma);
            if($alarma->activo_sn){

                $this->marcarEjecucion($alarma);
                $usuarios_vencidos = $this->VencimientosUsuarios($alarma);
                $this->agregarUsuarios($alarma, $usuarios_vencidos);
                Log::debug("Documentacion usuario: " . $usuarios_vencidos);
                $this->resumen($alarma->tipo, $usuarios_vencidos);

            }

        }

        /* GENERALES */
        $alarma =  (new \App\Http\Controllers\AlarmasController)->BuscarAlarma($alarmas,'GENERAL');
        if($alarma->activo_sn){

            $this->marcarEjecucion($alarma);
            $general_vencidos = $this->VencimientosGeneral($alarma->aviso1,$alarma->aviso2);
            $this->agregarParaReceptores($general_vencidos, 'GENERAL', 'Documentación institucional', route('documentaciones'), function ($item) {
                return 'Institucional';
            });
            Log::debug("Documentacion general: " . $general_vencidos);
            $this->resumen('GENERAL', $general_vencidos);
        }

        /* FUENTES */
        $alarma =  (new \App\Http\Controllers\AlarmasController)->BuscarAlarma($alarmas,'FUENTES');
        if($alarma->activo_sn){

            $this->marcarEjecucion($alarma);
            $fuentes_vencidos = $this->VencimientosFuentes($alarma->aviso1,$alarma->aviso2);
            $this->agregarParaReceptores($fuentes_vencidos, 'FUENTES', 'Fuentes', route('Interno-fuentes'), function ($item) {
                return $item->codigo . ' · Serie ' . $item->nro_serie;
            });
            Log::debug("Documentacion fuentes: " . $fuentes_vencidos);
            $this->resumen('FUENTES', $fuentes_vencidos);
        }


        /* EQUIPOS (TIPO EQUIPAMIENTO)*/
        $tipo_equipamientos = TipoEquipamiento::all();
        foreach ($tipo_equipamientos as $item) {

            $alarma =  (new \App\Http\Controllers\AlarmasController)->BuscarAlarma($alarmas,$item->codigo);
            if($alarma->activo_sn){

                $this->marcarEjecucion($alarma);
                $equipos_vencidos = $this->VencimientosEquipos($alarma);
                $this->agregarParaReceptores($equipos_vencidos, $item->codigo, 'Equipos · ' . $item->codigo, route('Interno-equipos'), function ($doc) {
                    return 'Int. ' . $doc->nro_interno . ' · Serie ' . $doc->nro_serie . ' · ' . $doc->codigo . ($doc->name ? ' · asignado a ' . $doc->name : '');
                });
                Log::debug("Documentacion equipos: " . $equipos_vencidos);
                $this->resumen($item->codigo, $equipos_vencidos);
            }
        }

        /* PROCEDIMIENTOS */
        $alarma =  (new \App\Http\Controllers\AlarmasController)->BuscarAlarma($alarmas,'PROCEDIMIENTOS');
        if($alarma->activo_sn){

            $this->marcarEjecucion($alarma);
            $procedimientos_vencidos = $this->VencimientosProcedimientos($alarma->aviso1,$alarma->aviso2);
            $this->agregarParaReceptores($procedimientos_vencidos, 'PROCEDIMIENTOS', 'Procedimientos generales', route('documentaciones'), function ($item) {
                return 'Procedimiento general';
            });
            Log::debug("Documentacion procedimientos: " . $procedimientos_vencidos);
            $this->resumen('PROCEDIMIENTOS', $procedimientos_vencidos);
        }

       /* VEHICULOS */
       $alarma =  (new \App\Http\Controllers\AlarmasController)->BuscarAlarma($alarmas,'VEHICULOS');
       if($alarma->activo_sn){

           $this->marcarEjecucion($alarma);
           $vehiculos_vencidos = $this->VencimientosVehiculos($alarma->aviso1,$alarma->aviso2);
           $this->agregarParaReceptores($vehiculos_vencidos, 'VEHICULOS', 'Vehículos', route('vehiculos'), function ($item) {
               return trim($item->patente . ' · ' . $item->marca . ' ' . $item->modelo);
           });
           Log::debug("Documentacion vehiculos: " . $vehiculos_vencidos);
           $this->resumen('VEHICULOS', $vehiculos_vencidos);
        }

        $this->enviarResumenes();

        $this->info(($this->simular ? 'Saldrian ' : 'Enviados: ') . $this->cantidadMails . ' mails y ' . $this->cantidadWeb . ' notificaciones web.');
    }

    /*
     * Documentos de usuarios: un resumen al usuario (si tiene activado el mail) y la seccion
     * correspondiente en el resumen de cada receptor de la alarma.
     */
    private function agregarUsuarios($alarma, $documentos)
    {
        foreach ($documentos as $item) {

            Log::debug("Usuarios con documentacion vencida: " . $item->tipo_doc_usuario . ' - DOCUMENTO:' . $item->tipo . '->' . $item->titulo);

            if($item->notificar_por_mail_sn){
                if (!isset($this->resumenUsuarios[$item->email])) {
                    $this->resumenUsuarios[$item->email] = ['nombre' => $item->name, 'filas' => []];
                }
                $this->resumenUsuarios[$item->email]['filas'][] = $this->fila($item, $item->tipo_doc_usuario);
            }

            if($item->notificar_por_web_sn){
                $this->notificarWeb($item->user_id,$item);
            }

            foreach ($this->receptores($alarma->tipo) as $receptor) {

                Log::debug("Usuarios receptor: " . $receptor->name . ' - DOCUMENTO:' . $item->tipo . '->' . $item->titulo);
                if($receptor->notificar_por_mail_sn){
                    $this->agregarFila($receptor, $alarma->tipo, route('documentaciones'), $this->fila($item, $item->name));
                }
                if($receptor->notificar_por_web_sn){
                    $this->notificarWeb($receptor->id,$item);
                }
            }
        }
    }

    /*
     * Documentos que solo se avisan a los receptores de la alarma (institucional, fuentes, equipos,
     * procedimientos, vehiculos).
     */
    private function agregarParaReceptores($documentos, $tipo, $titulo, $url, $detalle)
    {
        foreach ($documentos as $item) {

            foreach ($this->receptores($tipo) as $receptor) {

                Log::debug($tipo ." receptor: " . $receptor->name . ' - DOCUMENTO:' . $item->tipo . '->' . $item->titulo);
                $this->agregarFila($receptor, $titulo, $url, $this->fila($item, $detalle($item)));
                $this->notificarWeb($receptor->id,$item,$tipo);
            }
        }
    }

    private function agregarFila($receptor, $titulo, $url, $fila)
    {
        if (!isset($this->resumenReceptores[$receptor->email])) {
            $this->resumenReceptores[$receptor->email] = ['nombre' => $receptor->name, 'secciones' => []];
        }
        if (!isset($this->resumenReceptores[$receptor->email]['secciones'][$titulo])) {
            $this->resumenReceptores[$receptor->email]['secciones'][$titulo] = ['url' => $url, 'filas' => []];
        }
        $this->resumenReceptores[$receptor->email]['secciones'][$titulo]['filas'][] = $fila;
    }

    private function fila($item, $detalle)
    {
        $vence = strtotime(date('Y-m-d', strtotime($item->fecha_caducidad)));
        return [
            'documento' => $item->titulo,
            'detalle'   => $detalle,
            'fecha'     => date('d/m/Y', $vence),
            'dias'      => (int) round(($vence - strtotime(date('Y-m-d'))) / 86400),
        ];
    }

    private function receptores($tipo)
    {
        if (!isset($this->receptoresPorTipo[$tipo])) {
            $this->receptoresPorTipo[$tipo] = (new \App\Http\Controllers\AlarmaReceptorController)->BuscarReceptores($tipo);
        }
        return $this->receptoresPorTipo[$tipo];
    }

    private function enviarResumenes()
    {
        foreach ($this->resumenReceptores as $email => $resumen) {
            $this->enviarMail($email, new ResumenVencimientosMailable($resumen['nombre'], $resumen['secciones']));
            Log::debug("mandó resumen de vencimientos a receptor: " . $resumen['nombre']);
        }

        foreach ($this->resumenUsuarios as $email => $resumen) {
            $this->enviarMail($email, new ResumenVencimientosUsuarioMailable($resumen['nombre'], $resumen['filas']));
            Log::debug("mandó resumen de vencimientos a usuario: " . $resumen['nombre']);
        }
    }

    /*
     * Documentos que vencen justo en aviso1 o aviso2 dias.
     */
    private function condicionFecha()
    {
        return '(DATEDIFF(documentaciones.fecha_caducidad,DATE(now())) = ? or DATEDIFF(documentaciones.fecha_caducidad,DATE(now())) = ?)';
    }

    private function marcarEjecucion($alarma)
    {
        if (!$this->simular) {
            (new \App\Http\Controllers\AlarmasController)->setFechaEjecucion($alarma);
        }
    }

    private function enviarMail($email, $mailable)
    {
        $this->cantidadMails++;
        if (!$this->simular) {
            $envio = Mail::to($email);
            $copia = config('cron.mail_copia_vencimientos');
            if ($copia && strcasecmp(trim($copia), trim($email)) !== 0) {
                $envio->bcc(trim($copia));
            }
            $envio->send($mailable);
            sleep(10);
        }
    }

    private function notificarWeb(...$parametros)
    {
        $this->cantidadWeb++;
        if (!$this->simular) {
            (new \App\Http\Controllers\NotificacionesController)->store(...$parametros);
        }
    }

    private function resumen($categoria, $documentos)
    {
        $this->line('Documentacion ' . $categoria . ': ' . count($documentos));
    }


    public function VencimientosUsuarios($alarma){

        return Documentaciones::join('usuario_documentaciones','documentaciones.id','=','usuario_documentaciones.documentacion_id')
                                ->join('tipos_documentaciones_usuarios','tipos_documentaciones_usuarios.id','=','usuario_documentaciones.tipo_documentacion_usuario_id')
                                ->join('users','users.id','=','usuario_documentaciones.user_id')
                                ->whereRaw('users.habilitado_sn = 1 and users.notificar_doc_vencida_sn = 1 and tipos_documentaciones_usuarios.codigo_alarma = ?  and ' . $this->condicionFecha(),[$alarma->tipo,$alarma->aviso1,$alarma->aviso2])
                                ->select('users.id as user_id',
                                            'users.name',
                                            'documentaciones.tipo',
                                            'tipos_documentaciones_usuarios.codigo as tipo_doc_usuario',
                                            'documentaciones.titulo',
                                            'users.email',
                                            'users.notificar_por_web_sn',
                                            'users.notificar_por_mail_sn',
                                            'documentaciones.fecha_caducidad',
                                            'documentaciones.id as documentacion_id')
                                ->get();

    }

    public function VencimientosGeneral($aviso1,$aviso2){

        return Documentaciones::whereRaw('tipo = "INSTITUCIONAL"   and ' . $this->condicionFecha(),[$aviso1,$aviso2])
                                ->select('documentaciones.tipo','documentaciones.titulo','documentaciones.fecha_caducidad','documentaciones.id as documentacion_id')
                                ->get();

    }

    public function VencimientosFuentes($aviso1,$aviso2){

        return Documentaciones::join('interno_fuente_documentaciones','documentaciones.id','=','interno_fuente_documentaciones.documentacion_id')
                                ->join('interno_fuentes','interno_fuentes.id','=','interno_fuente_documentaciones.interno_fuente_id')
                                ->join('fuentes','fuentes.id','=','interno_fuentes.fuente_id')
                                ->where('interno_fuentes.activo_sn',1)
                                ->whereRaw($this->condicionFecha(),[$aviso1,$aviso2])
                                ->select('interno_fuentes.nro_serie','fuentes.codigo','documentaciones.tipo','documentaciones.titulo','documentaciones.fecha_caducidad','documentaciones.id as documentacion_id')
                                ->get();

    }

    public function VencimientosEquipos($alarma) {

        return Documentaciones::join('interno_equipo_documentaciones','documentaciones.id','=','interno_equipo_documentaciones.documentacion_id')
                                ->join('interno_equipos','interno_equipos.id','=','interno_equipo_documentaciones.interno_equipo_id')
                                ->join('equipos','equipos.id','=','interno_equipos.equipo_id')
                                ->join('tipos_equipamiento','tipos_equipamiento.id','=','equipos.tipo_equipamiento_id')
                                ->leftJoin('users','users.id','=','interno_equipo_documentaciones.interno_equipo_user_id')
                                ->where('interno_equipos.activo_sn',1)
                                ->whereRaw('tipos_equipamiento.codigo = ? and ' . $this->condicionFecha(),[$alarma->tipo,$alarma->aviso1,$alarma->aviso2])
                                ->select('interno_equipos.nro_serie','interno_equipos.nro_interno','equipos.codigo','documentaciones.tipo','documentaciones.titulo','documentaciones.fecha_caducidad','documentaciones.id as documentacion_id','users.id as user_id','users.name')
                                ->get();

    }

    public function VencimientosProcedimientos($aviso1,$aviso2){

        return Documentaciones::whereRaw('tipo = "PROCEDIMIENTO GENERAL"   and ' . $this->condicionFecha(),[$aviso1,$aviso2])
                                ->select('documentaciones.tipo','documentaciones.titulo','documentaciones.fecha_caducidad','documentaciones.id as documentacion_id')
                                ->get();

    }

    public function VencimientosVehiculos($aviso1,$aviso2){

        return Documentaciones::join('vehiculo_documentaciones','documentaciones.id','=','vehiculo_documentaciones.documentacion_id')
                                ->join('vehiculos','vehiculos.id','=','vehiculo_documentaciones.vehiculo_id')
                                ->where('vehiculos.habilitado_sn',1)
                                ->whereRaw($this->condicionFecha(),[$aviso1,$aviso2])
                                ->select('vehiculos.patente','vehiculos.marca','vehiculos.modelo','vehiculos.tipo as tipo_vehiculo','documentaciones.tipo','documentaciones.descripcion','documentaciones.titulo','documentaciones.fecha_caducidad','documentaciones.id as documentacion_id')
                                ->get();

    }

}
