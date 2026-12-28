<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;

/**
 * Feriados de un año como lista de fechas 'Y-m-d'.
 * Hasta 2026 salen de public/feriados/feriados.json (no corregir: hay meses ya pagados).
 * Desde 2027 salen de la API ArgentinaDatos, y el JSON queda como último respaldo.
 */
class FeriadosService
{
    const URL_API = 'https://api.argentinadatos.com/v1/feriados/';
    const ANIO_INICIO_API = 2027;
    const ANIO_MAXIMO_API = 2100;
    const HORAS_VIGENCIA = 24;
    const MINUTOS_ESPERA_FALLA = 10;

    public function getFeriados($year)
    {
        $anio = (string) $year;

        // Un año no numérico o absurdo nunca llega a la URL de la API
        if (!preg_match('/^\d{4}\z/', $anio) || $anio < self::ANIO_INICIO_API || $anio > self::ANIO_MAXIMO_API) {
            return $this->desdeJson($year);
        }

        try {
            $fechas = $this->desdeApi((int) $anio);
        } catch (\Exception $e) {
            Log::warning('Feriados ' . $anio . ': ' . $e->getMessage());
            $fechas = null;
        }

        return $fechas !== null ? $fechas : $this->desdeJson($anio);
    }

    /** Copia vigente, API o última copia buena. Null si no hay ninguna. */
    private function desdeApi($anio)
    {
        $claveCopia = 'feriados.copia.' . $anio;
        $claveFalla = 'feriados.falla.' . $anio;
        $copia = Cache::get($claveCopia);

        if ($copia && $copia['vence'] > Carbon::now()->getTimestamp()) {
            return $copia['fechas'];
        }

        // Después de una falla se espera antes de volver a consultar
        if (!Cache::has($claveFalla)) {
            try {
                $fechas = $this->consultarApi($anio);
                Cache::forever($claveCopia, [
                    'fechas' => $fechas,
                    'vence' => Carbon::now()->addHours(self::HORAS_VIGENCIA)->getTimestamp(),
                ]);

                return $fechas;
            } catch (\Exception $e) {
                Cache::put($claveFalla, true, Carbon::now()->addMinutes(self::MINUTOS_ESPERA_FALLA));
                Log::warning('No se pudieron consultar los feriados ' . $anio . ': ' . $e->getMessage());
            }
        }

        return $copia ? $copia['fechas'] : null;
    }

    /** Consulta y valida la respuesta. Lanza una excepción si no sirve. */
    private function consultarApi($anio)
    {
        list($estado, $cuerpo) = $this->descargar(static::URL_API . $anio);

        if ($estado !== 200) {
            throw new \RuntimeException('respuesta HTTP ' . $estado);
        }

        $feriados = json_decode($cuerpo, true);
        if (!is_array($feriados) || empty($feriados)) {
            throw new \RuntimeException('respuesta vacía o que no es una lista');
        }

        $fechas = [];
        foreach ($feriados as $feriado) {
            $fecha = isset($feriado['fecha']) ? $feriado['fecha'] : null;

            if (!is_string($fecha)
                || !preg_match('/^(\d{4})-(\d{2})-(\d{2})\z/', $fecha, $partes)
                || (int) $partes[1] !== $anio
                || !checkdate((int) $partes[2], (int) $partes[3], $anio)) {
                throw new \RuntimeException('respuesta con una fecha inválida');
            }

            $fechas[] = $fecha;
        }

        // Entran todos los tipos, puentes incluidos
        $fechas = array_values(array_unique($fechas));
        sort($fechas);

        return $fechas;
    }

    /** GET con la verificación TLS por defecto. Devuelve [estado, cuerpo]. */
    protected function descargar($url)
    {
        if (!function_exists('curl_init')) {
            throw new \RuntimeException('falta la extensión curl');
        }

        $curl = curl_init($url);
        curl_setopt_array($curl, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 3,
            CURLOPT_TIMEOUT => 5,
            CURLOPT_HTTPHEADER => ['Accept: application/json'],
        ]);

        $cuerpo = curl_exec($curl);
        $estado = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $error = curl_error($curl);
        curl_close($curl);

        if ($cuerpo === false) {
            throw new \RuntimeException($error);
        }

        return [$estado, $cuerpo];
    }

    private function desdeJson($year)
    {
        $path = public_path('feriados/feriados.json');
        if (!File::exists($path)) {
            return [];
        }

        $data = json_decode(File::get($path), true);

        // Verificar si el año existe en el JSON
        if (!isset($data[$year])) {
            return [];
        }

        return array_map(function ($feriado) use ($year) {
            return Carbon::create($year, $feriado['mes'], $feriado['dia'])->toDateString();
        }, $data[$year]);
    }
}
