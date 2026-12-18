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
     * Ahora pos_final y cantidad_pasadas se calculan por junta, así solo se leen las juntas pedidas.
     *
     * ALGORITHM=MERGE es necesario: sin él MySQL no fusiona una vista con subconsultas en el SELECT y
     * la arma completa cuando se la une por informe_id/junta_id, que es como la usan los procedimientos
     * AnalisisSoldadurasDefectosSoldador y AnalisisSoldadurasDetalleDefectosSoldador.
     *
     * pos_final tiene que conservar la collation utf8mb4_0900_ai_ci con prioridad de literal, como
     * antes: esos procedimientos la comparan contra columnas utf8mb4_unicode_ci y, si no, MySQL
     * corta con "Illegal mix of collations". Para eso están el CAST(... AS SIGNED) sobre la
     * subconsulta (sin él la columna pasa a tener prioridad de columna) y el _utf8mb4 del literal
     * (para no depender de la conexión con la que se corra la migración). No quitarlos.
     *
     * También la usa el PDF de RI ducto (PdfInformesRiController, max de cantidad_pasadas).
     */
    public function up()
    {
        DB::unprepared("
CREATE OR REPLACE ALGORITHM=MERGE VIEW informes_ri_elementos_view AS
SELECT informes.id   AS informe_id,
       juntas.id     AS junta_id,
       juntas.codigo AS junta_codigo,
       COALESCE(CAST((SELECT MAX(EXTRAERENTERO(posicion.codigo, '-', 'DER'))
                        FROM posicion
                       WHERE posicion.junta_id = juntas.id
                         AND LOCATE('-', posicion.codigo) > 0) AS SIGNED), _utf8mb4'INDEFINIDO') AS pos_final,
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
