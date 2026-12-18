@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>RX</h1>
        <p>
            Esta pantalla sirve para cargar, mes por mes, un valor en <strong>mSv</strong> para cada operador y asignarle el
            <strong>Período</strong> al que corresponde. Se guarda todo junto con el botón <strong>Actualizar</strong>.
        </p>
        @can('D_rx')
            <p style="margin-top: 14px;">
                <a href="{{ route('dosimetria-rx') }}" class="ayuda_ir_reporte_btn">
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
                <li>Cargar el valor en <strong>mSv</strong> de cada operador para el mes elegido.</li>
                <li>Indicar a qué <strong>Período</strong> (mes y año) corresponde cada valor.</li>
                <li>Asignar o quitar el período de varias filas a la vez.</li>
                <li>Buscar un operador por nombre o por número de film dentro del mes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>DOSIMETRIA</strong> y luego a <strong>RX</strong>.</p>
            <p>Solo ven esta opción las personas que tienen habilitada la pantalla. La pantalla muestra a todos los operadores del mes que arma el sistema.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Elegir el año y el mes</h3>
            <ul>
                <li>Al entrar, <strong>Año</strong> y <strong>Mes</strong> ya vienen con el mes actual. Para otro mes, elegí el año (desde 2019) y después el mes.</li>
                <li>Cuando hay un mes elegido, aparece la tabla con las columnas <strong>Operador</strong>, <strong>Film</strong>, <strong>mSv</strong> y <strong>Período</strong>.</li>
            </ul>

            <h3>2. Elegir el Período</h3>
            <ul>
                <li>En el campo <strong>Período</strong> (arriba, con un calendario) elegí el mes y el año al que corresponden los valores que vas a cargar.</li>
                <li>Sin período elegido, la columna <strong>mSv</strong> solo se puede leer, no se puede escribir.</li>
            </ul>

            <h3>3. Cargar los valores</h3>
            <ul>
                <li>Hacé clic en la fila del operador. La celda de <strong>mSv</strong> se convierte en un campo numérico con dos decimales (por ejemplo <em>0,25</em>).</li>
                <li>Al escribir el valor, la fila toma el período que elegiste y lo ves en la columna <strong>Período</strong> con el formato mes-año.</li>
                <li>Con la tecla <strong>Enter</strong> pasás a la fila siguiente.</li>
                <li>Para ubicar a un operador, escribí su nombre o su film en <strong>Operador / Film</strong>. La tabla muestra solo las filas que coinciden.</li>
            </ul>

            <h3>4. Asignar o quitar el período a varias filas</h3>
            <ul>
                <li>Tildá las filas con la casilla de su derecha. La casilla de la cabecera tilda o destilda todas.</li>
                <li>Botón del lápiz (<strong>Setear Períodos</strong>): le asigna a las filas tildadas el período elegido arriba. Solo lo aplica a las filas que ya tienen un valor en <strong>mSv</strong>.</li>
                <li>Botón de la papelera (<strong>Borrar Períodos</strong>): deja sin período a las filas tildadas.</li>
                <li>Estos dos botones cambian la tabla en pantalla. Nada queda guardado hasta que hagas clic en <strong>Actualizar</strong>.</li>
            </ul>

            <h3>5. Guardar</h3>
            <ul>
                <li>Hacé clic en <strong>Actualizar</strong>, debajo de la tabla.</li>
                <li>Vas a ver el aviso verde «dosimetría actualizado con éxito».</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>Operador y Film:</strong> el nombre del operador y su número de film, sobre fondo celeste.</li>
                <li><strong>mSv:</strong> el valor cargado para el mes. Queda vacío si todavía no se cargó.</li>
                <li><strong>Período:</strong> el mes y el año asignados, en formato mes-año (por ejemplo <em>12-2026</em>).</li>
                <li>La tabla aparece solo si el mes tiene filas para mostrar. Esta pantalla no tiene botones <strong>Nuevo</strong> ni <strong>Eliminar</strong>.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li>Al hacer clic en <strong>Actualizar</strong>, lo cargado para el mes elegido se reemplaza por lo que tenés en la tabla.</li>
                <li>Las filas que tienen <strong>mSv</strong> se guardan, junto con su período. Las filas sin valor en <strong>mSv</strong> no se guardan.</li>
                <li>Si vaciás el <strong>mSv</strong> de una fila que ya estaba guardada y hacés clic en <strong>Actualizar</strong>, ese valor se elimina.</li>
            </ul>
            <ayuda-callout tipo="warning" titulo="Revisá toda la tabla antes de guardar">
                Como se reemplaza todo el mes, revisá que no haya filas con valores de más ni con valores borrados, y que cada fila con <strong>mSv</strong> tenga su <strong>Período</strong>. Los cambios que no guardes se pierden si cambiás de año o de mes.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>El campo período es obligatorio para esta operación</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> hiciste clic en <strong>Setear Períodos</strong> sin haber elegido el campo <strong>Período</strong>.</li>
                <li><strong>Qué hacer:</strong> elegí el período arriba y volvé a hacer clic en el lápiz.</li>
            </ul>

            <h3>Ocurrió un error al procesar la solicitud.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo guardar los datos.</li>
                <li><strong>Qué hacer:</strong> volvé a hacer clic en <strong>Actualizar</strong> y, si se repite, consultá con Sistemas.</li>
            </ul>

            <h3>No puedo escribir en la celda de mSv</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> no elegiste el <strong>Período</strong> o no hiciste clic en la fila del operador.</li>
                <li><strong>Qué hacer:</strong> elegí el período y hacé clic en la fila.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>DOSIMETRIA &gt; RX</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», es lo mismo: pedí la habilitación.</li>
                <li>Si la tabla no aparece, el mes elegido no tiene operadores para mostrar. Probá con otro mes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>¿Cuál es la diferencia entre el mes y el Período?</h3>
            <p>
                <strong>Año</strong> y <strong>Mes</strong> eligen qué mes de carga estás viendo y guardando.
                <strong>Período</strong> es el mes y el año que se anota en cada fila.
            </p>

            <h3>¿Puedo buscar un operador?</h3>
            <p>Sí, con el campo <strong>Operador / Film</strong>. Filtra solo lo que ves en pantalla: no cambia lo que se guarda.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-dosimetria-operador') }}">Operador</a></li>
                <li><a href="{{ route('ayuda-dosimetria-estados') }}">Estados</a></li>
                <li><a href="{{ route('ayuda-dosimetria-resumen') }}">Resumen</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
