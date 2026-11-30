<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Ots;
use App\Clientes;
use \stdClass;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Input;
use Illuminate\Support\Facades\Log;

class ElementosController extends Controller
{

    public function __construct()
    {

          $this->middleware(['role_or_permission:Sistemas|R_elementos'],['only' => ['callView']]);

    }

    public function callView($ot_id){

        $this->autorizarOtCliente($ot_id);
        $user = auth()->user();
        $ot_prop = Ots::with('cliente')->find($ot_id);
        $header_titulo = "Reporte";
        $header_descripcion ="Seguimiento de elementos / Plano-isométrico";
        return view('elementos.elementos',compact('user','ot_prop','header_titulo','header_descripcion'));

    }

    public function  getElementos($ot_id,$plano,$elemento,$obra,$componente){

        $obra = $obra == 'null' ? '' : str_replace('--','/',$obra);
        $componente = $componente == 'null' ? '' : str_replace('--','/',$componente);
        $plano = $plano == 'null' ? '' : str_replace('--','/',$plano);
        $elemento = $elemento == 'null' ? '' : str_replace('--','/',$elemento);
        $page = Input::get('page', 1);
        $paginate = 10;
        $data = DB::select(DB::raw('CALL ReporteElementos(?,?,?,?,?)'), array($ot_id, $plano, $elemento, $obra, $componente));

        $fecha_desde = Input::get('fecha_desde');
        $fecha_hasta = Input::get('fecha_hasta');
        if ($fecha_desde || $fecha_hasta) {
            $data = array_values(array_filter($data, function ($item) use ($fecha_desde, $fecha_hasta) {
                $fecha = $this->fechaElemento($item);
                if (!$fecha) return false;
                if ($fecha_desde && $fecha < $fecha_desde) return false;
                if ($fecha_hasta && $fecha > $fecha_hasta) return false;
                return true;
            }));
        }

        if (Input::get('todos')) {
            return $data;
        }

        $offSet = ($page * $paginate) - $paginate;

        $itemsForCurrentPage = array_slice($data, $offSet, $paginate, true);
        $data = new \Illuminate\Pagination\LengthAwarePaginator(array_values($itemsForCurrentPage), count($data), $paginate, $page);
        return $data;

    }

    // Devuelve la fecha del registro en formato Y-m-d (el SP devuelve fecha_formateada dd/mm/YYYY)
    private function fechaElemento($item)
    {
        if (!empty($item->fecha) && preg_match('/^\d{4}-\d{2}-\d{2}/', $item->fecha)) {
            return substr($item->fecha, 0, 10);
        }
        if (!empty($item->fecha_formateada)) {
            $partes = preg_split('/[\/\-]/', $item->fecha_formateada);
            if (count($partes) == 3) {
                $anio = strlen($partes[2]) == 2 ? '20' . $partes[2] : $partes[2];
                return sprintf('%04d-%02d-%02d', $anio, $partes[1], $partes[0]);
            }
        }
        return null;
    }
}
