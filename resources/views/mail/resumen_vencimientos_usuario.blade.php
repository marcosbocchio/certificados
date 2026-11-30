@extends('mail.layouts.enod')

@section('titulo', $subject)

@section('contenido')
<h1 style="margin:0 0 8px; font-size:22px; line-height:28px; font-weight:bold; color:#202020;">Hola {{ $nombre }},</h1>
<p style="margin:0 0 20px; font-size:15px; line-height:23px; color:#3D3D3D;">Tenés documentación próxima a vencer. Renovala y cargala en SIGO para seguir habilitado en las OT.</p>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;">
    @foreach($filas as $fila)
    <tr>
        <td style="padding-bottom:10px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E0E0DC;">
                <tr>
                    <td style="padding:14px 16px; font-size:15px; line-height:20px;">
                        <strong style="color:#202020;">{{ $fila['documento'] }}</strong><br>
                        <span style="font-size:13px; color:#535353;">{{ $fila['detalle'] }} · Vence {{ $fila['fecha'] }}</span>
                    </td>
                    <td align="right" style="padding:14px 16px;">
                        @include('mail.partials.estado_vencimiento', ['dias' => $fila['dias']])
                    </td>
                </tr>
            </table>
        </td>
    </tr>
    @endforeach
</table>

<table role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
        <td style="background-color:#FFCC00;">
            <a href="{{ url('/') }}" style="display:inline-block; padding:14px 24px; font-size:14px; font-weight:bold; color:#000000; text-decoration:none;">Ingresar a SIGO</a>
        </td>
    </tr>
</table>
<p style="margin:10px 0 0; font-size:12px; color:#535353;">Si ya la renovaste, avisale a quien administra la documentación para que actualice la fecha.</p>
@endsection

@section('pie')
Recibís este aviso porque tenés activada la notificación de documentación vencida en tu usuario.
@endsection
