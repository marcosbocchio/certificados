<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class FacturaEstados extends Model
{
    protected $table = "factura_estados";

    protected $fillable = ['nombre'];

    public function facturas()
    {
        return $this->hasMany('App\CertificadoFacturas', 'factura_estado_id');
    }
}
