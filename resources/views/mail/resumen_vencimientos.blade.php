@extends('mail.layouts.enod')

@section('titulo', $subject)

@section('contenido')
<h1 style="margin:0 0 6px; font-size:22px; line-height:28px; font-weight:bold; color:#202020;">Resumen de vencimientos</h1>
<p style="margin:0 0 24px; font-size:14px; line-height:20px; color:#535353;">{{ ucfirst(\Carbon\Carbon::now()->locale('es')->isoFormat('dddd D [de] MMMM [de] YYYY')) }} · {{ $cantidad }} {{ $cantidad == 1 ? 'documento' : 'documentos' }}</p>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
    <tr>
        @foreach($totales as $total)
        @php
            $fondo = $total['tono'] == 'vencido' ? '#FDECEA' : ($total['tono'] == 'pronto' ? '#FFF6E0' : '#F6F6F4');
            $borde = $total['tono'] == 'vencido' ? '#F3C5C2' : ($total['tono'] == 'pronto' ? '#F0D9A8' : '#DADAD6');
            $color = $total['tono'] == 'vencido' ? '#B42318' : ($total['tono'] == 'pronto' ? '#7A4B00' : '#202020');
        @endphp
        @if(!$loop->first)<td width="12" style="width:12px;">&nbsp;</td>@endif
        <td valign="top" style="background-color:{{ $fondo }}; border:1px solid {{ $borde }}; padding:14px 16px;">
            <div style="font-size:28px; line-height:32px; font-weight:bold; color:{{ $color }};">{{ $total['cantidad'] }}</div>
            <div style="font-size:13px; line-height:18px; font-weight:bold; color:{{ $color }};">{{ $total['texto'] }}</div>
        </td>
        @endforeach
    </tr>
</table>

@foreach($secciones as $seccion)
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
    <tr>
        <td colspan="3" style="padding-bottom:8px; border-bottom:2px solid #202020;">
            <span style="font-size:15px; font-weight:bold; color:#202020;">{{ $seccion['titulo'] }}</span>
            <span style="font-size:12px; color:#535353;">&nbsp;·&nbsp;{{ $seccion['cantidad'] }} {{ $seccion['cantidad'] == 1 ? 'documento' : 'documentos' }}</span>
        </td>
    </tr>
    @foreach($seccion['filas'] as $fila)
    <tr>
        <td valign="top" style="padding:11px 12px 11px 0; border-bottom:1px solid #E6E6E2; font-size:13px; line-height:18px;">
            <strong style="color:#202020;">{{ $fila['documento'] }}</strong><br>
            <span style="font-size:12px; color:#535353;">Vence {{ $fila['fecha'] }}</span>
        </td>
        <td valign="top" style="padding:11px 12px 11px 0; border-bottom:1px solid #E6E6E2; font-size:13px; line-height:18px; color:#3D3D3D;">{{ $fila['detalle'] }}</td>
        <td valign="top" align="right" style="padding:11px 0; border-bottom:1px solid #E6E6E2; font-size:13px; line-height:18px;">
            @include('mail.partials.estado_vencimiento', ['dias' => $fila['dias']])
        </td>
    </tr>
    @endforeach
    <tr>
        <td colspan="3" style="padding-top:10px; font-size:13px;">
            <a href="{{ $seccion['url'] }}" style="color:#202020; font-weight:bold;">{{ $seccion['restantes'] > 0 ? 'Ver los ' . $seccion['restantes'] . ' restantes en SIGO' : 'Ver en SIGO' }} &rarr;</a>
        </td>
    </tr>
</table>
@endforeach

<table role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
        <td style="background-color:#FFCC00;">
            <a href="{{ route('documentaciones') }}" style="display:inline-block; padding:14px 24px; font-size:14px; font-weight:bold; color:#000000; text-decoration:none;">Abrir documentación en SIGO</a>
        </td>
    </tr>
</table>
<p style="margin:10px 0 0; font-size:12px; color:#535353;">Para ver los archivos tenés que haber iniciado sesión en SIGO.</p>
@endsection

@section('pie')
Recibís este resumen porque sos receptor de alarmas de vencimiento de documentación. Los avisos se configuran en Maestros › Alarmas.
@endsection
