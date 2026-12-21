@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<div class="ayuda_enod">
    <div class="ayuda_hero">
        <h1>Reporte de Partes</h1>
        @if($user->hasRole('Cliente'))
        <p>
            Desde este reporte puede consultar los partes diarios de sus ordenes de trabajo, ver cuales ya fueron
            certificados y abrir el PDF del parte o del certificado.
        </p>
        <p>
            Su empresa ya viene seleccionada automaticamente. Elija la OT u obra que quiere revisar y presione Buscar.
        </p>
        @else
        <p>
            Este reporte permite listar los partes diarios por cliente, OT, obra, generador y fechas, ver cuales todavia
            no tienen certificado y exportar el resultado a PDF o Excel.
        </p>
        @endif
        @can('R_certificados_partes')
            <p style="margin-top: 14px;">
                <a href="{{ route('reporte-partes') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir al reporte real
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
            <h2>¿Para que sirve?</h2>
            <ul>
                <li>Listar los partes diarios filtrando por cliente, OT, obra, generador y rango de fechas.</li>
                <li>Ver cuales partes todavia no tienen certificado (casilla "Solo sin certificado").</li>
                <li>Abrir el PDF del parte y el PDF del certificado con un clic.</li>
                <li>Exportar el resultado a PDF (todos los resultados) o a Excel (los partes seleccionados).</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Como entrar</h2>
            <p>Desde el menu lateral, ingresa a <strong>Reportes</strong> y luego a <strong>Partes</strong>.</p>
            <p>
                Si no aparece esta opcion en tu menu, tu usuario no tiene el permiso necesario. Pedile a quien administra los accesos
                que te habilite el reporte de partes.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Como usarlo paso a paso</h2>

            <h3>1. Elegir los filtros</h3>
            <ul>
                <li><strong>Cliente:</strong> empresa de los partes.</li>
                <li><strong>OT:</strong> orden de trabajo.</li>
                <li><strong>Obra:</strong> obra dentro de la OT.</li>
                <li><strong>Generador:</strong> usuario que genero el parte.</li>
                <li><strong>Solo sin certificado:</strong> muestra unicamente los partes que aun no fueron certificados.</li>
                <li><strong>Desde / Hasta:</strong> rango de fechas de los partes.</li>
            </ul>
            @if($user->hasRole('Cliente'))
            <p>Como usuario Cliente, el sistema usa siempre su empresa: no hace falta elegirla.</p>
            @endif

            <ayuda-demo-partes-filtros></ayuda-demo-partes-filtros>

            <h3>2. Presionar Buscar</h3>
            <p>
                El sistema arma el listado y lo muestra paginado de a 10 filas. Los filtros de esta búsqueda son los que usan después
                la casilla de seleccionar todos, el paginado y los botones de exportar.
            </p>

            <h3>3. Seleccionar partes</h3>
            <ul>
                <li>La casilla del encabezado de la tabla (primera columna, seleccionar todos) marca todos los resultados de la ultima busqueda (la del boton Buscar), en todas las paginas.</li>
                <li>
                    Si cambias un filtro y no presionas Buscar de nuevo, "seleccionar todos" y los botones de exportar siguen usando los filtros de la ultima busqueda, que son los que se ven en la tabla.
                    Por ejemplo: buscaste del 01-05-2026 al 31-05-2026 y despues cambiaste "Hasta" al 15-05-2026 sin apretar Buscar. La tabla sigue mostrando mayo completo, y
                    "seleccionar todos" y los exportables tambien. Para que tomen el nuevo rango, presiona Buscar.
                </li>
                <li>Las casillas de cada fila permiten elegir los partes de a uno.</li>
                <li>La seleccion se mantiene al cambiar de pagina y se borra al hacer una busqueda nueva.</li>
                <li>Si destildas una fila, la casilla "todos" queda a medias.</li>
            </ul>

            <h3>4. Exportar</h3>
            <p>Los botones <strong>Exportar PDF</strong> y <strong>Exportar Excel</strong> estan arriba del box <strong>Detalle</strong>.</p>
            <ul>
                <li><strong>PDF:</strong> exporta todos los resultados de la ultima busqueda.</li>
                <li>
                    <strong>Excel:</strong> exporta solo los partes seleccionados, con el mismo encabezado que el PDF:
                    logo, titulo, fecha, filtros usados y la tabla.
                </li>
            </ul>
            <p>
                Este reporte lista los partes comunes; <strong>no incluye los partes manuales</strong>. Esos se exportan aparte, desde la pantalla
                de partes de cada OT (ver <a href="{{ route('ayuda-visualizar-parte-diario') }}">Partes de una OT</a>).
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Como leer la tabla de resultados</h2>
            <ul>
                <li><strong>Fecha:</strong> fecha del parte.</li>
                <li><strong>Parte:</strong> numero del parte. Es un <strong>link</strong> que abre el PDF del parte.</li>
                <li><strong>Cliente:</strong> empresa a la que pertenece.</li>
                <li><strong>Generador:</strong> usuario que genero el parte.</li>
                <li><strong>Obra:</strong> obra del parte.</li>
                <li><strong>Ot:</strong> orden de trabajo.</li>
                <li>
                    <strong>N° Certificado:</strong> link que abre el PDF del certificado. Queda vacio si el parte aun
                    no fue certificado.
                </li>
            </ul>
            <p>El paginado queda debajo de la tabla.</p>

            <ayuda-demo-tabla-reporte-partes></ayuda-demo-tabla-reporte-partes>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>El boton Excel esta deshabilitado</h3>
            <p>No hay ningun parte seleccionado. Marca "Seleccionar todos" o elegi filas individuales.</p>

            <h3>Cambie un filtro y el Excel o "seleccionar todos" no lo tomaron</h3>
            <p>Presiona <strong>Buscar</strong> de nuevo: la seleccion y la exportacion usan siempre los filtros de la ultima busqueda.</p>

            <h3>No encuentro los partes manuales en el reporte</h3>
            <p>El reporte no los incluye. Se seleccionan y exportan desde la pantalla de partes de la OT, en el recuadro <strong>Parte manual</strong>.</p>

            <h3>Un parte no aparece en el listado</h3>
            <p>
                Revisa los filtros de fecha (Desde / Hasta) y la casilla "Solo sin certificado": si esta marcada,
                los partes ya certificados no se muestran.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Articulos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-visualizar-parte-diario') }}">Visualizar parte diario</a></li>
                <li><a href="{{ route('ayuda-crear-parte-diario') }}">Crear parte diario</a></li>
                <li><a href="{{ route('ayuda-visualizar-certificados') }}">Visualizar certificados</a></li>
                <li><a href="{{ route('ayuda-reportes') }}">Volver al indice de reportes</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
