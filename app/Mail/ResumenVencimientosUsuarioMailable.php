<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

/*
 * Un solo mail por usuario con su propia documentacion por vencer.
 */
class ResumenVencimientosUsuarioMailable extends Mailable
{
    use Queueable, SerializesModels;

    public $subject;
    public $nombre;
    public $filas;

    public function __construct($nombre, array $filas)
    {
        usort($filas, function ($a, $b) { return $a['dias'] - $b['dias']; });
        $this->nombre = $nombre;
        $this->filas = $filas;
        $cantidad = count($filas);
        $this->subject = 'Tu documentación: ' . $cantidad . ($cantidad == 1 ? ' documento por vencer' : ' documentos por vencer');
    }

    public function build()
    {
        return $this->view('mail.resumen_vencimientos_usuario');
    }
}
