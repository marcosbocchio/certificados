@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Compras y Stock</h1>
        <p>
            El menú <strong>STOCK</strong> tiene dos pantallas. <strong>Compras</strong> registra los remitos de compra de productos, y al guardar suma esas cantidades al stock.
            <strong>Stock</strong> muestra cuánto hay de cada producto, permite ajustarlo a mano y consultar sus movimientos.
        </p>
        @can('S_compras_acceder')
            <p style="margin-top: 14px;">
                <a href="{{ route('stock-table') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir a Compras
                </a>
            </p>
        @endcan
        @can('S_stock_acceder')
            <p style="margin-top: 14px;">
                <a href="{{ route('stock-total') }}" class="ayuda_ir_reporte_btn">
                    <i class="fa fa-external-link"></i> Ir a Stock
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
                <li>Registrar una compra a un proveedor, con su número de remito y los productos recibidos.</li>
                <li>Anular una compra, o volver a activarla, con el ajuste correspondiente del stock.</li>
                <li>Ver el stock actual de cada producto, ajustarlo y revisar su historial de movimientos.</li>
                <li>Exportar el stock y los movimientos en PDF.</li>
            </ul>
            <p>Solo se controlan los productos que tienen tildada la opción <strong>STOCK</strong> en <strong>MAESTROS &gt; Productos</strong>.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>STOCK</strong> y elegí <strong>Compras</strong> o <strong>Stock</strong>.</p>
            <p>
                Cada pantalla se habilita por separado. Quienes además pueden modificar ven activos los botones de acción
                (<strong>Nuevo</strong>, <strong>Anular</strong>, <strong>Desanular</strong> y el lápiz de ajuste). Quienes solo pueden consultar los ven en gris.
            </p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>
            <h3>Compras</h3>

            <h4>1. Ubicar una compra</h4>
            <p>
                La tabla muestra <strong>Fecha</strong>, <strong>Proveedor</strong>, <strong>Número Remito</strong> y una columna <strong>anulado</strong> con un tilde en las compras anuladas.
                Al abrir la pantalla se ven las compras de los últimos 30 días. Cambiá <strong>Mostrar desde</strong> y <strong>Hasta</strong> para ver otro período,
                o escribí en <strong>Buscar...</strong> y hacé clic en la lupa (o Enter).
            </p>

            <h4>2. Registrar una compra</h4>
            <ul>
                <li>Hacé clic en <strong>Nuevo</strong>. Se abre el formulario de la compra.</li>
                <li><strong>Fecha *:</strong> la fecha del remito. Viene con la de hoy.</li>
                <li><strong>Prefijo N° *</strong> y <strong>Remito N° *:</strong> el número del remito del proveedor. Al salir del campo se completan con ceros (4 y 8 dígitos).</li>
                <li><strong>Proveedor *:</strong> elegilo de la lista.</li>
                <li><strong>Observaciones:</strong> opcional, hasta 200 caracteres.</li>
                <li>En <strong>Productos</strong> elegí el producto, indicá la <strong>Cant.</strong> y hacé clic en el botón <strong>+</strong>. Se suma a la tabla de abajo. Repetí con cada producto. Con el signo <strong>−</strong> sacás uno de la tabla.</li>
                <li>Hacé clic en <strong>Guardar</strong>. Volvés a la lista de Compras con el aviso «Compra guardada con éxito».</li>
            </ul>

            <h4>3. Ver una compra</h4>
            <p>Hacé clic en el ojo de la fila (<strong>Ver Compra</strong>). Se abre el remito en pantalla de solo lectura, con sus productos y cantidades.</p>

            <h4>4. Anular o desanular una compra</h4>
            <ul>
                <li>En una compra activa, hacé clic en el botón <strong>Anular</strong> (cruz). Se abre una confirmación con el número de remito.</li>
                <li>En una compra anulada, el mismo lugar muestra <strong>Desanular</strong> (tilde), que la vuelve a dejar activa.</li>
            </ul>

            <h3>Stock</h3>

            <h4>1. Ubicar un producto</h4>
            <p>
                La tabla muestra <strong>Código</strong>, <strong>Descripción</strong> y <strong>Stock</strong>, ordenados por código y de a 10 por página.
                Podés escribir en <strong>Buscar...</strong> (busca por código o descripción) y usar <strong>Filtros</strong>: <em>Rel. placa</em>, <em>Es Placa</em> o un grupo de productos.
            </p>

            <h4>2. Ajustar el stock</h4>
            <ul>
                <li>En la fila del producto, hacé clic en el lápiz (<strong>Editar</strong>).</li>
                <li><strong>Fecha:</strong> es la de hoy y no se puede cambiar.</li>
                <li><strong>Cantidad de Ajuste *:</strong> cuánto sumar o restar al stock. Para restar, escribí un número negativo.</li>
                <li><strong>Stock Actual:</strong> no se escribe; se calcula solo y muestra cómo va a quedar el stock con el ajuste.</li>
                <li><strong>Observaciones:</strong> opcional, hasta 200 caracteres. Conviene dejar el motivo del ajuste.</li>
                <li>Hacé clic en <strong>Ajustar Stock</strong>. Aparece «Ajuste guardado con éxito» y volvés a la lista de Stock.</li>
            </ul>

            <h4>3. Consultar los movimientos de un producto</h4>
            <ul>
                <li>En la fila del producto, hacé clic en el botón de la lista (<strong>Ver Detalles</strong>).</li>
                <li>La pantalla muestra <strong>Fecha</strong>, <strong>Movimiento</strong>, <strong>Observaciones</strong>, <strong>Usuario</strong>, <strong>Cantidad</strong> y <strong>Stock</strong> resultante.</li>
                <li>Por defecto se ven los últimos 30 días. Cambiá <strong>Mostrar a partir de</strong> para ir más atrás.</li>
            </ul>

            <h4>4. Exportar en PDF</h4>
            <ul>
                <li>En la lista de Stock, <strong>Exportar PDF</strong> abre en otra pestaña el stock de todos los productos que coinciden con la búsqueda y los filtros que tengas aplicados.</li>
                <li>En los movimientos de un producto, <strong>Exportar PDF</strong> abre sus movimientos desde la fecha elegida.</li>
                <li>Si no hay datos, el botón aparece desactivado.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li><strong>Guardar una compra</strong> suma al stock de cada producto la cantidad cargada y deja un movimiento que empieza con «Remito compra N°».</li>
                <li><strong>Anular una compra</strong> resta esas cantidades del stock y deja un movimiento «Anul. remito de compra N°».</li>
                <li><strong>Desanular</strong> las vuelve a sumar y deja un movimiento «Desanul. remito de compra N°».</li>
                <li><strong>Ajustar el stock</strong> deja un movimiento «Ajuste stock» con la cantidad, el usuario y el stock resultante.</li>
            </ul>
            <ayuda-callout tipo="irreversible" titulo="Las compras no se editan ni se borran">
                Una compra guardada no se puede modificar ni eliminar desde estas pantallas. Si cargaste mal los datos, anulala y registrá una nueva. Los ajustes de stock tampoco se deshacen: si te equivocaste, hacé otro ajuste que lo corrija.
            </ayuda-callout>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>
            <h3>Por favor completa todos los campos requeridos.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> falta la fecha, el prefijo, el número de remito o el proveedor.</li>
                <li><strong>Qué hacer:</strong> completá esos cuatro datos y volvé a hacer clic en <strong>Guardar</strong>.</li>
            </ul>

            <h3>Selecciona un producto. / El producto ya ha sido agregado. / La cantidad debe ser mayor a cero.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> hiciste clic en <strong>+</strong> sin elegir producto, el producto ya está en la tabla, o la cantidad es cero o negativa.</li>
                <li><strong>Qué hacer:</strong> elegí el producto, poné una cantidad mayor a cero y, si ya estaba cargado, sacalo con <strong>−</strong> antes de agregarlo de nuevo.</li>
            </ul>

            <h3>El stock no puede ser negativo.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el ajuste que restaste es mayor que el stock disponible.</li>
                <li><strong>Qué hacer:</strong> revisá la <strong>Cantidad de Ajuste</strong>; en <strong>Stock Actual</strong> ves cómo quedaría.</li>
            </ul>

            <h3>Error al anular la compra</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> al anular se restan las cantidades, y alguno de los productos no tiene stock suficiente (quedaría en negativo). En ese caso la anulación no se aplica a ningún producto.</li>
                <li><strong>Qué hacer:</strong> revisá el stock de los productos de esa compra en <strong>STOCK &gt; Stock</strong> y consultá con Sistemas antes de insistir.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>STOCK</strong> en el menú, o falta <strong>Compras</strong> o <strong>Stock</strong>, tu usuario no tiene habilitada esa pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si <strong>Nuevo</strong>, <strong>Anular</strong>, <strong>Desanular</strong> o el lápiz están en gris, tu usuario puede consultar pero no modificar.</li>
                <li>Si no encontrás un producto en la lista de Stock o al armar una compra, revisá que tenga tildada la opción <strong>STOCK</strong> en <strong>MAESTROS &gt; Productos</strong>.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>
            <h3>¿Cuál es la diferencia entre Compras y Stock?</h3>
            <p>Compras registra los remitos que llegan de los proveedores. Stock muestra el total que hay de cada producto, que cambia con las compras y con los ajustes.</p>

            <h3>¿Puedo cargar un egreso desde acá?</h3>
            <p>No hay una pantalla de egresos en este menú. Lo que se puede hacer desde acá es registrar compras, anularlas y ajustar el stock a mano.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-gestion-productos') }}">Gestionar productos</a></li>
                <li><a href="{{ route('ayuda-gestion-proveedores') }}">Gestionar proveedores</a></li>
                <li><a href="{{ route('ayuda-creacion-remito') }}">Remitos</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
