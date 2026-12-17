<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateCertificadoFacturasTable extends Migration
{
    /**
     * Run the migrations.
     * Es idempotente: si la tabla ya se creó a mano en la base, no hace nada.
     *
     * @return void
     */
    public function up()
    {
        if (Schema::hasTable('certificado_facturas')) {
            return;
        }

        Schema::create('certificado_facturas', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->bigInteger('certificado_id')->unsigned();
            $table->bigInteger('factura_estado_id')->unsigned();
            $table->string('numero_factura', 14);
            $table->timestamps();

            $table->index('certificado_id', 'idx_cf_certificado');
            $table->index('factura_estado_id', 'idx_cf_estado');

            $table->foreign('certificado_id', 'fk_cf_certificado')
                  ->references('id')->on('certificados')
                  ->onDelete('cascade');
            $table->foreign('factura_estado_id', 'fk_cf_estado')
                  ->references('id')->on('factura_estados');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('certificado_facturas');
    }
}
