<?php

namespace App\Http\Controllers;

use App\Certificados;
use App\CertificadoFacturas;
use App\FacturaEstados;
use Illuminate\Http\Request;

class CertificadoFacturasController extends Controller
{
    /* Solo quien edita certificados (o Sistemas) puede modificar la facturación */
    private function puedeEditar()
    {
        $user = auth()->user();
        return $user && ($user->hasRole('Sistemas') || $user->can('T_certif_edita'));
    }

    private function sinPermiso()
    {
        return response()->json(['message' => 'No tiene permiso para modificar la facturación'], 403);
    }

    /* Estado de facturación del certificado + sus facturas, para refrescar la fila del reporte */
    private function resumen($certificado_id)
    {
        $facturas = CertificadoFacturas::with('estado')
            ->where('certificado_id', $certificado_id)
            ->orderBy('id')
            ->get();

        $lista = $facturas->map(function ($f) {
            return [
                'id' => $f->id,
                'numero_factura' => $f->numero_factura,
                'factura_estado_id' => $f->factura_estado_id,
                'estado' => $f->estado ? $f->estado->nombre : '',
                'fecha' => $f->created_at ? $f->created_at->format('d/m/Y') : '',
            ];
        })->values();

        $ultima = $facturas->last();

        return [
            'certificado_id' => (int) $certificado_id,
            'facturado' => $ultima && $ultima->estado ? $ultima->estado->nombre : 'No',
            'factura_estado_id' => $ultima ? $ultima->factura_estado_id : null,
            'facturas' => $facturas->pluck('numero_factura')->implode(', '),
            'lista' => $lista,
        ];
    }

    public function estados()
    {
        return FacturaEstados::orderBy('id')->get(['id', 'nombre']);
    }

    public function index($certificado_id)
    {
        Certificados::findOrFail($certificado_id);
        return $this->resumen($certificado_id);
    }

    public function store(Request $request, $certificado_id)
    {
        if (!$this->puedeEditar()) {
            return $this->sinPermiso();
        }

        $certificado = Certificados::findOrFail($certificado_id);

        $this->validate($request, [
            'factura_estado_id' => 'required|exists:factura_estados,id',
            'numero_factura' => 'required|string|max:14',
        ]);

        if ($certificado->firma === null) {
            return response()->json(['message' => 'Solo se puede facturar un certificado firmado'], 422);
        }

        CertificadoFacturas::create([
            'certificado_id' => $certificado->id,
            'factura_estado_id' => $request->input('factura_estado_id'),
            'numero_factura' => trim($request->input('numero_factura')),
        ]);

        return $this->resumen($certificado->id);
    }

    public function destroy($id)
    {
        if (!$this->puedeEditar()) {
            return $this->sinPermiso();
        }

        $factura = CertificadoFacturas::findOrFail($id);
        $certificado_id = $factura->certificado_id;
        $factura->delete();

        return $this->resumen($certificado_id);
    }

    public function destroyTodas($certificado_id)
    {
        if (!$this->puedeEditar()) {
            return $this->sinPermiso();
        }

        Certificados::findOrFail($certificado_id);
        CertificadoFacturas::where('certificado_id', $certificado_id)->delete();

        return $this->resumen($certificado_id);
    }
}
