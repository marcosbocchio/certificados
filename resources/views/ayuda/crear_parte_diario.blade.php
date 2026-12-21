@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <enod-back-button fallback-url="/ayuda_general"></enod-back-button>

    <div class="ayuda_enod">
        <div class="ayuda_hero">
            <h1>Crear parte diario</h1>
            <p>Como cargar un parte diario con los operarios y sus horas trabajadas.</p>
        </div>

        @include('ayuda.partials.functional_summary')

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Asi se ve la pantalla</h2>
                <p>Vista de ejemplo con datos de muestra (no son datos reales).</p>
                <ayuda-demo-form-parte></ayuda-demo-form-parte>
                <ayuda-demo-tabla-operarios-horas></ayuda-demo-tabla-operarios-horas>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Seleccionar partes y exportarlos a Excel</h2>
                <p>
                    Esta ayuda también se abre desde la pantalla <strong>Partes</strong> de una OT. Ahí podés elegir partes y bajarlos a Excel
                    (el detalle completo está en <a href="{{ route('ayuda-visualizar-parte-diario') }}">Partes de una OT</a>).
                </p>
                <h3>Partes comunes</h3>
                <ol>
                    <li>Marcá la casilla de cada fila, o la casilla que está antes del título <strong>Partes asignados a la orden de trabajo</strong> para elegir todos los que coinciden con lo escrito en <strong>Buscar...</strong> (en todas las páginas).</li>
                    <li>Con uno o más partes elegidos, el botón amarillo <strong>Exportar Excel</strong> (a la izquierda de <strong>Buscar...</strong>) se habilita. Sin ninguno elegido queda gris.</li>
                    <li>Hacé clic en <strong>Exportar Excel</strong>: se descarga el archivo <strong>partes-ot-</strong> seguido del número de OT y la fecha.</li>
                </ol>
                <h3>Partes manuales</h3>
                <p>
                    Arriba ves el recuadro <strong>Parte manual</strong>: comprimido (solo el encabezado) mientras la OT no tenga partes manuales, y con la tabla cuando ya hay al menos uno. Con datos tiene su propia selección
                    (independiente de la de los partes comunes) y su propio botón <strong>Exportar Excel</strong>, en la misma fila que <strong>Nuevo</strong>, alineado a la derecha. Se habilita
                    con uno o más elegidos y descarga <strong>partes-manuales-ot-</strong> seguido del número de OT y la fecha.
                </p>
                <p>
                    Para exportar los partes de varias OT juntas, usá el <a href="{{ route('ayuda-reportes-partes') }}">Reporte de partes</a>.
                </p>
            </div>
        </section>
    </div>
</div>

@endsection
