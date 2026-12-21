@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<div class="ayuda_enod">
    <div class="ayuda_hero">
        <h1>Reporte de Certificados</h1>
        <p>
            Este reporte permite listar los certificados por cliente, OT, obra, generador y fechas, abrir el PDF de cada
            certificado y llevar el estado de facturacion de los certificados firmados.
        </p>
        
        @can('R_certificados_partes')
            <p style="margin-top: 14px;">
                <a href="{{ route('reporte-certificados') }}" class="ayuda_ir_reporte_btn">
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
                <li>Listar los certificados filtrando por cliente, OT, obra, generador y rango de fechas.</li>
                <li>Abrir el PDF del certificado con un clic.</li>
                <li>Registrar si un certificado firmado esta facturado (total o parcial) y con que numero de factura.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Como entrar</h2>
            <p>Desde el menu lateral, ingresa a <strong>Reportes</strong> y luego a <strong>Certificados</strong>.</p>
            <p>
                Si no aparece esta opcion en tu menu, tu usuario no tiene el permiso necesario. Consulta con un administrador
                para que te habilite el permiso <em>R_certificados_partes</em>.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Como usarlo paso a paso</h2>

            <h3>1. Elegir los filtros</h3>
            <ul>
                <li><strong>Cliente:</strong> empresa de los certificados.</li>
                <li><strong>OT:</strong> orden de trabajo.</li>
                <li><strong>Obra:</strong> obra dentro de la OT.</li>
                <li><strong>Generador:</strong> usuario que genero el certificado.</li>
                <li><strong>Desde / Hasta:</strong> rango de fechas de los certificados.</li>
            </ul>

            <ayuda-demo-certificados-filtros></ayuda-demo-certificados-filtros>

            <h3>2. Presionar Buscar</h3>
            <p>El sistema arma el listado y lo muestra paginado de a 10 filas. El paginado queda debajo de la tabla.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Como leer la tabla de resultados</h2>
            <ul>
                <li><strong>Fecha:</strong> fecha del certificado.</li>
                <li><strong>Certificado:</strong> numero del certificado. Es un <strong>link</strong> que abre el PDF.</li>
                <li><strong>Cliente, Obra, Ot, Fst:</strong> datos de la orden de trabajo.</li>
                <li>
                    <strong>Facturado:</strong> en los certificados firmados muestra solo un boton para gestionar la facturacion
                    (el estado y los numeros de factura se consultan en la ventana que abre). Los certificados sin firmar muestran
                    un guion porque todavia no estan cerrados.
                </li>
                <li>
                    <strong>Colores de la celda Facturado:</strong> <strong>verde</strong> si esta facturado al 100% (Total),
                    <strong>amarillo</strong> si esta facturado en forma parcial y <strong>rojo</strong> si todavia no se facturo.
                    Cambia solo cuando guardas o borras una factura.
                </li>
            </ul>

            <ayuda-demo-tabla-reporte-certificados></ayuda-demo-tabla-reporte-certificados>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Facturacion de certificados</h2>
            <p>
                En los certificados <strong>firmados</strong> la columna Facturado tiene un boton
                (<em>Gestionar facturacion</em>) que abre una ventana donde se ve el estado (<strong>No</strong>, <strong>Total</strong> o
                <strong>Parcial</strong>), los numeros de factura cargados y se gestiona todo. La tabla no muestra el estado ni los numeros.
            </p>
            <ul>
                <li>La ventana muestra el estado del pago y permite elegir otro estado.</li>
                <li>
                    <strong>Total o Parcial:</strong> pide el numero de factura (hasta 14 caracteres, por ejemplo 00001-00012345).
                    Podes sumar otra factura aunque el estado no cambie.
                </li>
                <li>La ventana lista las facturas ya cargadas, con su numero, estado y fecha, y permite borrar una.</li>
                <li><strong>No:</strong> al elegirlo, la ventana avisa cuantas facturas se van a eliminar; al tocar Guardar se borran todas las facturas cargadas del certificado.</li>
                <li>Si cerras o cancelas la ventana, no se cambia nada.</li>
            </ul>
            <p>
                Solo los usuarios con el permiso <em>T_certif_edita</em> pueden gestionar la facturacion. Sin ese permiso se ve el estado
                como texto, sin el boton.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>No puedo cambiar el estado de un certificado</h3>
            <p>Solo se puede facturar un certificado firmado, y hace falta el permiso <em>T_certif_edita</em>.</p>

            <h3>Un certificado no aparece en el listado</h3>
            <p>Revisa los filtros, en especial el rango de fechas (Desde / Hasta).</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Articulos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-visualizar-certificados') }}">Visualizar certificados</a></li>
                <li><a href="{{ route('ayuda-reportes-partes') }}">Reporte de partes</a></li>
                <li><a href="{{ route('ayuda-reportes') }}">Volver al indice de reportes</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
