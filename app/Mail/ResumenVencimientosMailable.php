<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

/*
 * Un solo mail por receptor con todos los documentos de sus alarmas, agrupados por seccion.
 */
class ResumenVencimientosMailable extends Mailable
{
    use Queueable, SerializesModels;

    // Filas que se muestran por seccion; el resto queda en el enlace a SIGO
    const FILAS_POR_SECCION = 15;

    public $subject;
    public $nombre;
    public $secciones;
    public $totales;
    public $cantidad;

    public function __construct($nombre, array $secciones)
    {
        $this->nombre = $nombre;
        $this->secciones = [];
        $filas = [];

        foreach ($secciones as $titulo => $seccion) {
            usort($seccion['filas'], function ($a, $b) { return $a['dias'] - $b['dias']; });
            $filas = array_merge($filas, $seccion['filas']);
            $this->secciones[] = [
                'titulo'   => $titulo,
                'url'      => $seccion['url'],
                'cantidad' => count($seccion['filas']),
                'filas'    => array_slice($seccion['filas'], 0, self::FILAS_POR_SECCION),
                'restantes'=> max(0, count($seccion['filas']) - self::FILAS_POR_SECCION),
            ];
        }

        $this->cantidad = count($filas);
        $this->totales = self::totales($filas);
        $this->subject = 'Vencimientos de documentación: ' . $this->cantidad . ($this->cantidad == 1 ? ' documento' : ' documentos');
    }

    /*
     * Contadores del encabezado: vencidos y un grupo por cada plazo de aviso (ej. "Vencen en 30 días").
     */
    public static function totales(array $filas)
    {
        $grupos = [];
        foreach ($filas as $fila) {
            $clave = $fila['dias'] < 0 ? -1 : $fila['dias'];
            $grupos[$clave] = ($grupos[$clave] ?? 0) + 1;
        }
        ksort($grupos);

        $totales = [];
        foreach ($grupos as $dias => $cantidad) {
            if ($dias < 0) {
                $totales[] = ['cantidad' => $cantidad, 'texto' => $cantidad == 1 ? 'Vencido' : 'Vencidos', 'tono' => 'vencido'];
            } elseif ($dias == 0) {
                $totales[] = ['cantidad' => $cantidad, 'texto' => 'Vencen hoy', 'tono' => 'pronto'];
            } else {
                $totales[] = ['cantidad' => $cantidad, 'texto' => 'Vencen en ' . $dias . ($dias == 1 ? ' día' : ' días'), 'tono' => $dias <= 15 ? 'pronto' : 'normal'];
            }
        }
        return array_slice($totales, 0, 4);
    }

    public function build()
    {
        return $this->view('mail.resumen_vencimientos');
    }
}
