@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>QR de equipos y vehículos</h1>
        <p>
            Estas pantallas generan e imprimen etiquetas con un código QR para cada interno de equipo y para cada vehículo.
            No leen códigos: al escanear la etiqueta con un celular se abre la documentación cargada de ese equipo o vehículo.
        </p>
        @can('QR_interno_equipos')
            <p style="margin-top: 14px;">
                <a href="{{ route('qr-interno-equipos') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir a Interno equipos
                </a>
            </p>
        @endcan
        @can('QR_interno_equipos')
            <p style="margin-top: 14px;">
                <a href="{{ route('qr-vehiculos') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir a Vehículos
                </a>
            </p>
        @endcan
    </div>

    <style>
        .ayuda_ir_reporte_btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 16px;
            background: #d99000;
            color: #fff !important;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none !important;
            transition: all 0.15s ease;
        }
        .ayuda_ir_reporte_btn:hover,
        .ayuda_ir_reporte_btn:focus {
            background: #b57400;
            color: #fff !important;
            box-shadow: 0 3px 10px rgba(217, 144, 0, 0.3);
        }
    </style>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>¿Para qué sirve?</h2>
            <ul>
                <li>Imprimir en PDF las etiquetas QR de los internos de equipos y de los vehículos.</li>
                <li>Pegar la etiqueta en el equipo o vehículo para llegar rápido a su documentación con el celular.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>QR CODE</strong> y elegí <strong>Interno equipos</strong> o <strong>Vehiculos</strong>.</p>
            <p>Solo ven este menú las personas que tienen habilitada la pantalla.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>
            <h3>Etiquetas de internos de equipos</h3>
            <ul>
                <li>Al abrir la pantalla la lista está vacía. A la izquierda, elegí un <strong>Tipo Equipamiento</strong> (opcional) y/o escribí en <strong>Buscar...</strong>, y hacé clic en <strong>Buscar</strong>. Sin ningún filtro se listan todos.</li>
                <li>Solo aparecen los internos activos. La tabla muestra <strong>Método</strong>, <strong>N° Int</strong>, <strong>N° serie</strong>, <strong>Equipo</strong> y <strong>Tipo equipamiento</strong>, de a 10 por página.</li>
                <li>Tildá la casilla de cada fila que quieras imprimir, o la casilla del encabezado para tildar todas. El tilde de todas alcanza también a las otras páginas.</li>
                <li>Hacé clic en <strong>Exportar QR</strong>. Se descarga el archivo <strong>a4.pdf</strong>.</li>
            </ul>

            <h3>Etiquetas de vehículos</h3>
            <ul>
                <li>La lista se carga sola al abrir la pantalla, con <strong>N° Int</strong>, <strong>Marca</strong>, <strong>Modelo</strong> y <strong>Patente</strong>. No tiene buscador ni filtros.</li>
                <li>Tildá los vehículos que quieras, o la casilla del encabezado para todos, y hacé clic en <strong>Exportar QR</strong>.</li>
            </ul>

            <h3>Cómo queda el PDF</h3>
            <ul>
                <li>Cada etiqueta lleva el código QR y, debajo, <strong>N° Int</strong> y <strong>N° Serie</strong> (equipos) o <strong>N° Int</strong> y <strong>Patente</strong> (vehículos), dentro de un recuadro punteado para recortar.</li>
                <li>Entran 12 etiquetas por hoja A4, en 3 columnas.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa cuando se escanea la etiqueta</h2>
            <ul>
                <li>El QR abre una página con el <strong>N° Int</strong> y el <strong>N° Serie</strong> del equipo (o el <strong>N° Int</strong> y la <strong>Patente</strong> del vehículo) y la lista de su documentación. Cada documento se abre en una pestaña nueva.</li>
                <li>En el caso de los equipos, si el equipo tiene una fuente asociada, también se listan los documentos de la fuente.</li>
                <li>Quien escanea tiene que haber iniciado sesión en el sistema. Si no, se le pide el ingreso primero.</li>
                <li>Si no hay documentación cargada, la página lo avisa («No se encontró documentación…»).</li>
            </ul>
            <p>Los documentos que se ven al escanear son los que tiene cargados cada equipo o vehículo. <a href="{{ route('ayuda-gestion-documentaciones') }}">Ver la ayuda de documentaciones</a>.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al exportar</h2>
            <ul>
                <li>Se genera y descarga el PDF en tu equipo. No se guarda nada en el sistema.</li>
                <li>El código QR contiene la dirección de la página de documentación de ese equipo o vehículo, armada con el sitio desde el que exportás.</li>
            </ul>
            <ayuda-callout tipo="warning" titulo="Tildá antes de exportar">
                Si no tildás ninguna fila, el PDF se descarga igual pero sin etiquetas. Verificá la selección antes de hacer clic en <strong>Exportar QR</strong>.
            </ayuda-callout>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>
            <h3>No hay datos para mostrar</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> en Interno equipos, la búsqueda no encontró internos activos con ese tipo o texto. En Vehiculos aparece si no hay vehículos cargados.</li>
                <li><strong>Qué hacer:</strong> probá sin el tipo de equipamiento o con otro texto.</li>
            </ul>

            <h3>No se encontró documentación para el equipo (en vehículos: «No se encontro documentacion para el vehiculo»)</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el equipo o el vehículo no tiene documentos vinculados.</li>
                <li><strong>Qué hacer:</strong> pedile a quien administra el sistema que los cargue.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>QR CODE</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», es lo mismo.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>
            <h3>¿Esta pantalla escanea códigos QR?</h3>
            <p>No. Sirve para imprimir las etiquetas. El escaneo se hace con la cámara del celular.</p>

            <h3>¿Por qué no veo un equipo en la lista?</h3>
            <p>Esta pantalla solo muestra internos activos.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-gestion-interno-equipos') }}">Gestionar internos de equipos</a></li>
                <li><a href="{{ route('ayuda-gestion-vehiculos') }}">Gestionar vehículos</a></li>
                <li><a href="{{ route('ayuda-gestion-documentaciones') }}">Gestionar documentaciones</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
