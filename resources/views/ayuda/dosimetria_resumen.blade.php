@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Resumen</h1>
        <p>
            Esta pantalla muestra, para un año completo, una fila por operador con tres columnas por mes (<strong>OP</strong>, <strong>RX</strong> y <strong>E</strong>)
            y dos acumulados. Es una pantalla de consulta: no se edita nada acá. Desde acá también se exporta el PDF.
        </p>
        @can('D_resumen')
            <p style="margin-top: 14px;">
                <a href="{{ route('dosimetria-resumen') }}" class="ayuda_ir_reporte_btn">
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
                <li>Ver de un vistazo los doce meses del año de cada operador.</li>
                <li>Detectar los valores que superan el máximo mensual y las diferencias grandes entre <strong>OP</strong> y <strong>RX</strong>.</li>
                <li>Ver el estado del film de cada mes y sus fechas de envío y devolución.</li>
                <li>Consultar los períodos de alta y baja de un operador.</li>
                <li>Exportar el resumen a PDF, para uno o varios operadores.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Antes de empezar</h2>
            <p>
                Lo que se ve acá se carga en las otras pantallas de <strong>DOSIMETRIA</strong>. Por ejemplo, la columna <strong>E</strong> muestra lo que se registró en
                <a href="{{ route('ayuda-dosimetria-estados') }}">Estados</a>.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>DOSIMETRIA</strong> y luego a <strong>Resumen</strong>.</p>
            <p>
                Quienes administran la dosimetría ven a todos los operadores. Para el resto de los usuarios, la tabla muestra solamente su propia fila.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Elegir el año</h3>
            <ul>
                <li>Al entrar, la lista <strong>Año</strong> ya viene con el año actual y la tabla se carga sola. Para otro año, elegilo en la lista (desde 2019).</li>
                <li>Mientras carga, aparece una animación en pantalla. Cuando termina, ves la tabla.</li>
            </ul>

            <h3>2. Ver el detalle de un operador</h3>
            <ul>
                <li>Hacé clic en el nombre del operador: se abre un cuadro con sus períodos de <strong>Alta</strong> y <strong>Baja</strong>.</li>
                <li>Pasá el mouse sobre el estado de la columna <strong>E</strong> de un mes: aparecen <strong>Fecha Envío</strong> y <strong>Fecha Devolución</strong>.</li>
            </ul>

            <h3>3. Exportar a PDF</h3>
            <ul>
                <li>Al cargarse la tabla, todos los operadores quedan incluidos para exportar. Con la casilla de cada fila elegís cuáles incluir. La casilla de la cabecera tilda o destilda a todos.</li>
                <li>Si querés elegir qué meses salen, tildá <strong>Exportar resumen cliente</strong>. Entonces se habilitan las casillas que están junto al nombre de cada mes, y podés destildar los que no querés.</li>
                <li>Hacé clic en <strong>Exportar PDF</strong>. El archivo se abre en una pestaña nueva del navegador.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la tabla</h2>
            <ul>
                <li><strong>OPERADOR, DNI y FILM:</strong> los datos de cada operador.</li>
                <li><strong>ENERO a DICIEMBRE:</strong> cada mes tiene tres columnas, <strong>OP</strong>, <strong>RX</strong> y <strong>E</strong>.</li>
                <li><strong>OP y RX:</strong> son los dos valores que el resumen compara mes a mes.</li>
                <li><strong>E:</strong> el estado del film en ese mes, según lo cargado en la pantalla Estados. Su color lo define el sistema.</li>
                <li><strong>ACUMULADO:</strong> dos columnas finales, <strong>OP</strong> y <strong>RX</strong>.</li>
                <li><strong>Valor en rojo:</strong> en <strong>OP</strong> o <strong>RX</strong>, el valor de ese mes supera el máximo mensual de RX definido en el sistema.</li>
                <li><strong>Valor subrayado:</strong> la diferencia entre <strong>OP</strong> y <strong>RX</strong> de ese mes supera el máximo permitido definido en el sistema. Se subrayan las dos celdas del mes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al exportar</h2>
            <ul>
                <li>Esta pantalla solo consulta: nada de lo que hacés acá cambia los datos.</li>
                <li>El PDF incluye los operadores tildados, para el año elegido y con los meses que tengas tildados.</li>
                <li>Si destildás <strong>Exportar resumen cliente</strong>, todos los meses vuelven a quedar tildados.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>DOSIMETRIA &gt; Resumen</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si ves una sola fila, es lo esperado: tu perfil solo ve su propio resumen.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», pedí la habilitación a quien administra los accesos.</li>
                <li>Si la tabla no aparece, el año elegido no tiene datos para mostrar. Probá con otro año.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>¿Puedo corregir un valor desde el Resumen?</h3>
            <p>No. Los valores se corrigen en las pantallas <a href="{{ route('ayuda-dosimetria-operador') }}">Operador</a>, <a href="{{ route('ayuda-dosimetria-rx') }}">RX</a> y <a href="{{ route('ayuda-dosimetria-estados') }}">Estados</a>.</p>

            <h3>¿Dónde veo el recorrido histórico de un operador?</h3>
            <p>En <a href="{{ route('ayuda-historial-operadores') }}">Historial de operadores</a>, que está en el mismo menú.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-dosimetria-operador') }}">Operador</a></li>
                <li><a href="{{ route('ayuda-dosimetria-rx') }}">RX</a></li>
                <li><a href="{{ route('ayuda-dosimetria-estados') }}">Estados</a></li>
                <li><a href="{{ route('ayuda-historial-operadores') }}">Historial de operadores</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
