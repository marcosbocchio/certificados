<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

class OptimizeInformesRiElementosView extends Migration
{
    /**
     * Redefine la vista informes_ri_elementos_view con las mismas columnas y los mismos resultados.
     *
     * La definición anterior unía dos subconsultas agrupadas sobre las tablas completas (posicion y
     * pasadas_junta), que MySQL armaba enteras en cada consulta aunque se pidiera un solo informe.
     * Ahora pos_final y cantidad_pasadas se calculan por junta, así al filtrar por informe_id solo
     * se leen las juntas de ese informe. La usa el PDF de RI ducto (max de cantidad_pasadas) y los
     * procedimientos AnalisisSoldadurasDefectosSoldador y AnalisisSoldadurasDetalleDefectosSoldador.
     */
    public function up()
    {
        DB::unprepared("
CREATE OR REPLACE VIEW informes_ri_elementos_view AS
SELECT informes.id   AS informe_id,
       juntas.id     AS junta_id,
       juntas.codigo AS junta_codigo,
       COALESCE((SELECT MAX(EXTRAERENTERO(posicion.codigo, '-', 'DER'))
                   FROM posicion
                  WHERE posicion.junta_id = juntas.id
                    AND LOCATE('-', posicion.codigo) > 0), 'INDEFINIDO') AS pos_final,
       (SELECT COUNT(0)
          FROM pasadas_junta
         WHERE pasadas_junta.junta_id = juntas.id) AS cantidad_pasadas
  FROM informes
  JOIN informes_ri ON informes_ri.informe_id = informes.id
  JOIN juntas      ON juntas.informe_ri_id = informes_ri.id
 WHERE informes.ultima_revision_sn = 1
        ");
    }

    /**
     * Vuelve a la definición anterior.
     */
    public function down()
    {
        DB::unprepared("
CREATE OR REPLACE VIEW informes_ri_elementos_view AS
SELECT informes.id   AS informe_id,
       juntas.id     AS junta_id,
       juntas.codigo AS junta_codigo,
       COALESCE(MAX_POS.pos_final_val, 'INDEFINIDO') AS pos_final,
       COALESCE(PJ_COUNT.cantidad_pasadas, 0)        AS cantidad_pasadas
  FROM informes
  JOIN informes_ri ON informes_ri.informe_id = informes.id
  JOIN juntas      ON juntas.informe_ri_id = informes_ri.id
  LEFT JOIN (SELECT posicion.junta_id AS junta_id,
                    MAX(EXTRAERENTERO(posicion.codigo, '-', 'DER')) AS pos_final_val
               FROM posicion
              WHERE LOCATE('-', posicion.codigo) > 0
              GROUP BY posicion.junta_id) MAX_POS ON MAX_POS.junta_id = juntas.id
  LEFT JOIN (SELECT pasadas_junta.junta_id AS junta_id,
                    COUNT(0) AS cantidad_pasadas
               FROM pasadas_junta
              GROUP BY pasadas_junta.junta_id) PJ_COUNT ON PJ_COUNT.junta_id = juntas.id
 WHERE informes.ultima_revision_sn = 1
        ");
    }
}
