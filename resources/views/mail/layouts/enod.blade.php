<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('titulo')</title>
</head>
<body style="margin:0; padding:0; background-color:#EDEDEA;">
{{-- Mail con tablas y estilos en linea: Outlook y Gmail ignoran gran parte del CSS --}}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#EDEDEA;">
    <tr>
        <td align="center" style="padding:24px 12px;">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; font-family:Arial, Helvetica, sans-serif; color:#202020;">
                <tr>
                    <td style="background-color:#FFFFFF; border-bottom:4px solid #FFCC00; padding:20px 28px;">
                        <a href="{{ url('/') }}" style="text-decoration:none;">
                            <img src="{{ asset('img/logo-enod-web.jpg') }}" alt="ENOD Ensayos No Destructivos" height="48" style="display:block; height:48px; width:auto; border:0;">
                        </a>
                    </td>
                </tr>
                <tr>
                    <td style="background-color:#FFFFFF; padding:28px;">
                        @yield('contenido')
                    </td>
                </tr>
                <tr>
                    <td style="padding:20px 28px; font-size:12px; line-height:18px; color:#535353;">
                        @yield('pie')
                        <br><strong style="color:#3D3D3D;">ENOD · Ensayos No Destructivos</strong>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
