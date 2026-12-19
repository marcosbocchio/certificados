<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateFacturaEstadosTable extends Migration
{
    /**
     * Run the migrations.
     * Es idempotente: si la tabla ya se creó a mano en la base, no la vuelve a crear.
     *
     * @return void
     */
    public function up()
    {
        if (!Schema::hasTable('factura_estados')) {
            Schema::create('factura_estados', function (Blueprint $table) {
                $table->bigIncrements('id');
                $table->string('nombre', 50);
                $table->timestamps();
            });
        }

        foreach (['Total', 'Parcial'] as $nombre) {
            if (!DB::table('factura_estados')->where('nombre', $nombre)->exists()) {
                DB::table('factura_estados')->insert([
                    'nombre' => $nombre,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('factura_estados');
    }
}
