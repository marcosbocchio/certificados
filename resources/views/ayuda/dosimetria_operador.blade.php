@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Operador</h1>
        <p>
            Esta pantalla sirve para cargar, día por día, la medición de un operador y una observación opcional.
            Cada fila del mes es un día y se guarda con el botón <strong>Actualizar</strong>.
        </p>
        <p>
            Está dentro del menú <strong>DOSIMETRIA</strong>.
        </p>
        @can('D_operador')
            <p style="margin-top: 14px;">
                <a href="{{ route('dosimetria-operador') }}" class="ayuda_ir_reporte_btn">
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
                <li>Cargar la medición (en <strong>μSv</strong>) de cada día del mes para un operador.</li>
                <li>Dejar una observación de hasta 100 caracteres en cada día.</li>
                <li>Corregir una medición ya cargada o borrarla.</li>
                <li>Revisar lo cargado en meses anteriores.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>DOSIMETRIA</strong> y luego a <strong>Operador</strong>.</p>
            <p>
                Qué ves depende de tu perfil. Quienes administran la dosimetría pueden elegir cualquier operador y corregir cargas de cualquier día.
                Para el resto de los usuarios, la lista <strong>Operadores</strong> aparece bloqueada con su propio nombre y solo pueden modificar lo que cargaron el mismo día.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Elegir operador, año y mes</h3>
            <ul>
                <li>En <strong>Operadores</strong> aparecen los operadores que tienen film cargado, con su nombre y el número de film.</li>
                <li>En <strong>Año</strong> hay opciones desde 2019 hasta el año actual. En <strong>Mes</strong> se ofrecen los meses del año elegido; en el año actual, hasta el mes en curso.</li>
                <li>Cuando están elegidos los tres datos, aparece la tabla del mes con las columnas <strong>Día</strong>, <strong>μSv</strong> y <strong>Observaciones</strong>, con una fila por cada día.</li>
                <li>Si cambiás de operador, se borran el año y el mes: volvé a elegirlos.</li>
            </ul>

            <h3>2. Cargar o corregir un día</h3>
            <ul>
                <li>Hacé clic en la fila del día. Las celdas de <strong>μSv</strong> y <strong>Observaciones</strong> se convierten en campos para escribir.</li>
                <li>En <strong>μSv</strong> escribí el valor (número, no puede ser negativo). En <strong>Observaciones</strong> podés escribir un texto de hasta 100 caracteres.</li>
                <li>En el mes en curso solo se pueden cargar el día de hoy y los anteriores: las filas de días que todavía no llegaron no se abren.</li>
                <li>Si el campo aparece deshabilitado, ese día ya tenía un valor cargado en otra fecha y tu perfil no permite cambiarlo (ver «Si no ves una opción»).</li>
            </ul>

            <h3>3. Guardar</h3>
            <ul>
                <li>Hacé clic en <strong>Actualizar</strong>, debajo de la tabla. Se guardan de una vez todos los días que tocaste.</li>
                <li>Vas a ver el aviso verde «dosimetría actualizado con éxito» y la tabla se vuelve a cargar con lo guardado.</li>
            </ul>

            <h3>4. Borrar la medición de un día</h3>
            <ul>
                <li>Hacé clic en la fila, vaciá el campo <strong>μSv</strong> y hacé clic en <strong>Actualizar</strong>. El día queda sin medición.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>Día:</strong> el número de día del mes, sobre fondo celeste.</li>
                <li><strong>μSv:</strong> la medición del día. Si no hay medición, la celda queda vacía.</li>
                <li><strong>Observaciones:</strong> el texto que dejaste para ese día.</li>
                <li>Esta pantalla no tiene buscador, botón <strong>Nuevo</strong> ni botón <strong>Eliminar</strong>: todo se hace sobre la tabla del mes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li>Un día se guarda solo si tiene valor en <strong>μSv</strong>. Una observación sin medición no se guarda.</li>
                <li>Si un día ya tenía medición y lo dejás con <strong>μSv</strong> vacío, esa medición se borra al hacer clic en <strong>Actualizar</strong>.</li>
                <li>Los cambios que hiciste en pantalla y no guardaste se pierden si cambiás de operador, de año o de mes.</li>
            </ul>
            <ayuda-callout tipo="warning" titulo="Antes de cambiar de mes o de operador">
                Hacé clic en <strong>Actualizar</strong> antes de elegir otro operador, año o mes. Si no, lo que escribiste no se guarda.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>Ocurrió un error al procesar la solicitud.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo guardar los datos.</li>
                <li><strong>Qué hacer:</strong> volvé a hacer clic en <strong>Actualizar</strong> y, si se repite, consultá con Sistemas.</li>
            </ul>

            <h3>Un día no se abre para escribir</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> es un día del mes en curso que todavía no llegó.</li>
                <li><strong>Qué hacer:</strong> esperá a ese día. Los días anteriores y el de hoy sí se pueden cargar.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>DOSIMETRIA &gt; Operador</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si la lista <strong>Operadores</strong> no se puede cambiar, es lo esperado: tu perfil solo ve su propia dosimetría.</li>
                <li>Si los campos de un día ya cargado aparecen deshabilitados, tu perfil solo puede modificar lo que cargó el mismo día. Pedile la corrección a quien administra la dosimetría.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», pedí la habilitación a quien administra los accesos.</li>
                <li>Si no ves a un operador en la lista, puede que todavía no tenga el film cargado en su usuario.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>¿Dónde veo lo que cargué?</h3>
            <p>En esta misma tabla, eligiendo operador, año y mes. La pantalla <a href="{{ route('ayuda-dosimetria-resumen') }}">Resumen</a> muestra el año completo.</p>

            <h3>¿Puedo cargar un mes de otro año?</h3>
            <p>Sí. Elegí el año en la lista <strong>Año</strong> (desde 2019) y después el mes.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-dosimetria-rx') }}">RX</a></li>
                <li><a href="{{ route('ayuda-dosimetria-estados') }}">Estados</a></li>
                <li><a href="{{ route('ayuda-dosimetria-resumen') }}">Resumen</a></li>
                <li><a href="{{ route('ayuda-historial-operadores') }}">Historial de operadores</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
