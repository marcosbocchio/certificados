<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class CertificadoFacturas extends Model
{
    protected $table = "certificado_facturas";

    protected $fillable = ['certificado_id', 'factura_estado_id', 'numero_factura'];

    public function certificado()
    {
        return $this->belongsTo('App\Certificados', 'certificado_id');
    }

    public function estado()
    {
        return $this->belongsTo('App\FacturaEstados', 'factura_estado_id');
    }
}
