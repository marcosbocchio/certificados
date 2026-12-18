@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Estados</h1>
        <p>
            Esta pantalla sirve para registrar, mes por mes y operador por operador, la <strong>Fecha envío</strong> del film,
            su <strong>Estado</strong> y la <strong>Fecha devolución</strong>. No es un listado de consulta: se edita y se guarda con <strong>Actualizar</strong>.
        </p>
        @can('D_estados')
            <p style="margin-top: 14px;">
                <a href="{{ route('dosimetria-estados') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir a la pantalla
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
                <li>Anotar cuándo se envió el film de cada operador.</li>
                <li>Elegir el estado del film y anotar cuándo se devolvió.</li>
                <li>Corregir los datos de un mes ya cargado.</li>
                <li>Buscar un operador por nombre o por número de film dentro del mes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>DOSIMETRIA</strong> y luego a <strong>Estados</strong>.</p>
            <p>Solo ven esta opción las personas que tienen habilitada la pantalla.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Elegir el año y el mes</h3>
            <ul>
                <li>Al entrar, <strong>Año</strong> y <strong>Mes</strong> ya vienen con el mes actual. Para otro mes, elegí el año (desde 2019) y después el mes.</li>
                <li>Aparece la tabla con las columnas <strong>Operador</strong>, <strong>Film</strong>, <strong>Fecha envío</strong>, <strong>Estado</strong> y <strong>Fecha devolución</strong>.</li>
                <li>Para ubicar a alguien, escribí su nombre o su film en <strong>Operador / Film</strong>.</li>
            </ul>

            <h3>2. Editar una fila</h3>
            <ul>
                <li>Hacé clic en la fila del operador. Las tres columnas de la derecha se convierten en campos.</li>
                <li><strong>Fecha envío:</strong> elegí la fecha en el calendario.</li>
                <li><strong>Estado:</strong> elegí uno de la lista desplegable.</li>
                <li>
                    <strong>Fecha devolución:</strong> al elegir un estado, el sistema completa esta fecha con la de hoy.
                    Si corresponde otra, cambiala en el calendario.
                </li>
            </ul>

            <h3>3. Guardar</h3>
            <ul>
                <li>Hacé clic en <strong>Actualizar</strong>, debajo de la tabla.</li>
                <li>Vas a ver el aviso verde «Estados actualizado con éxito» y la tabla se vuelve a cargar.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>Operador y Film:</strong> el nombre del operador y su número de film, sobre fondo celeste.</li>
                <li><strong>Fecha envío y Fecha devolución:</strong> se muestran como dd/mm/aaaa. Si no hay dato, la celda queda vacía.</li>
                <li><strong>Estado:</strong> el estado elegido para ese mes.</li>
                <li>La lista de estados disponibles no se modifica desde esta pantalla: solo se elige uno de los existentes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li>Al hacer clic en <strong>Actualizar</strong>, lo cargado para el mes elegido se reemplaza por lo que tenés en la tabla.</li>
                <li>Solo se guardan las filas que tienen <strong>Fecha envío</strong> o <strong>Estado</strong>. La <strong>Fecha devolución</strong> se guarda únicamente si la fila tiene estado.</li>
                <li>Algunos estados están marcados como de baja. Si guardás una fila con uno de ellos, el sistema también anota la baja del operador en su último período de alta, con fecha del día 1 de ese mes.</li>
                <li>Los cambios que no guardes se pierden si cambiás de año o de mes.</li>
            </ul>
            <ayuda-callout tipo="warning" titulo="Un estado de baja modifica el alta del operador">
                Antes de elegir un estado que implique baja, confirmá que sea el correcto: además del cambio en esta pantalla, queda registrada la baja del operador.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>La fecha de envío es obligatoria en los estados</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> hay una fila con <strong>Estado</strong> pero sin <strong>Fecha envío</strong>.</li>
                <li><strong>Qué hacer:</strong> completá la fecha de envío en esa fila y volvé a hacer clic en <strong>Actualizar</strong>.</li>
            </ul>

            <h3>Ocurrió un error al procesar la solicitud.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo guardar los datos.</li>
                <li><strong>Qué hacer:</strong> volvé a intentarlo y, si se repite, consultá con Sistemas.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>DOSIMETRIA &gt; Estados</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», es lo mismo: pedí la habilitación.</li>
                <li>Si la tabla no aparece, el mes elegido no tiene operadores para mostrar. Probá con otro mes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>¿Dónde veo lo que cargué?</h3>
            <p>En esta misma tabla. En el <a href="{{ route('ayuda-dosimetria-resumen') }}">Resumen</a> del año, la columna <strong>E</strong> de cada mes muestra el estado y, al pasar el mouse, las fechas de envío y devolución.</p>

            <h3>¿Puedo agregar un estado nuevo a la lista?</h3>
            <p>No desde esta pantalla. Si falta uno, consultá con Sistemas.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-dosimetria-operador') }}">Operador</a></li>
                <li><a href="{{ route('ayuda-dosimetria-rx') }}">RX</a></li>
                <li><a href="{{ route('ayuda-dosimetria-resumen') }}">Resumen</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
