<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Certificados extends Model
{
    protected $table = "certificados";

    public function facturas()
    {
        return $this->hasMany('App\CertificadoFacturas', 'certificado_id');
    }
}
