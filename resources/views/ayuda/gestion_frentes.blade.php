@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Frentes</h1>
        <p>
            Esta pantalla lista los frentes cargados en el sistema y permite crearlos, editarlos y definir qué usuarios están asociados a cada uno.
            No se pueden eliminar desde acá.
        </p>
        @can('M_frentes')
            <p style="margin-top: 14px;">
                <a href="{{ route('frentesAsignacion') }}" class="ayuda_ir_reporte_btn">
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
                <li>Ver los frentes cargados, con su descripción y sus horas laborables.</li>
                <li>Crear un frente nuevo y corregir los datos de uno existente.</li>
                <li>Indicar qué usuarios están asociados a cada frente.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>MAESTROS</strong> y luego a <strong>Frentes</strong>. El título de la pantalla es <strong>Frentes</strong>.</p>
            <p>Solo ven esta opción las personas que tienen habilitada la pantalla. Quienes solo pueden consultar ven el botón <strong>Nuevo</strong> en gris.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>
            <h3>1. Ubicar el frente</h3>
            <p>
                La tabla muestra las columnas <strong>Frente</strong> (el código), <strong>Descripción</strong> y <strong>Horas Laborables</strong>,
                ordenadas por código y de a 10 por página. Para ver los demás usá el paginado de abajo. Esta pantalla no tiene buscador.
            </p>

            <h3>2. Crear un frente</h3>
            <ul>
                <li>Hacé clic en <strong>Nuevo</strong>. Se abre la ventana <strong>Nuevo Frente de Asignación</strong>.</li>
                <li><strong>Código *:</strong> obligatorio. Es el nombre con el que vas a ver el frente en las demás pantallas.</li>
                <li><strong>Horas Laborales *:</strong> obligatorio. Acepta números con un decimal (por ejemplo 8 u 8,5).</li>
                <li><strong>Descripción:</strong> opcional.</li>
                <li>
                    <strong>Centro de Distribución:</strong> casilla para marcar el frente que funciona como centro de distribución.
                    Solo puede haber uno: si ya existe, la casilla aparece desactivada.
                </li>
                <li><strong>Control de Horas Extras:</strong> casilla para indicar que en ese frente se controlan las horas extras.</li>
                <li>Hacé clic en <strong>Guardar</strong>. La ventana se cierra, la lista se actualiza y aparece el aviso «Frente Guardado». Para salir sin guardar, usá <strong>Cancelar</strong>.</li>
            </ul>

            <h3>3. Editar un frente</h3>
            <ul>
                <li>En la fila del frente, hacé clic en el botón amarillo con un lápiz (al pasar el mouse dice <strong>Editar</strong>).</li>
                <li>En la ventana <strong>Editar Frente de Asignación</strong> corregí los datos. Los campos son los mismos que al crear.</li>
                <li>Hacé clic en <strong>Guardar</strong>. La ventana se cierra y no aparece un aviso de confirmación. Si no ves reflejado el cambio en la tabla, recargá la página.</li>
            </ul>

            <h3>4. Asociar usuarios a un frente</h3>
            <ul>
                <li>En la fila del frente, hacé clic en el botón celeste con un muñeco (al pasar el mouse dice <strong>Usuarios</strong>). Se abre la ventana <strong>Usuarios del Frente</strong> con el código del frente.</li>
                <li>La lista de abajo muestra los usuarios que ya están asociados.</li>
                <li>Para sumar uno, elegilo en <strong>Agregar Usuario</strong> y hacé clic en el botón con el signo <strong>+</strong>. Se ofrecen usuarios habilitados que no pertenecen a un cliente.</li>
                <li>Para sacar uno, hacé clic en el signo <strong>−</strong> de su fila.</li>
                <li>Hacé clic en <strong>Guardar</strong> para confirmar. Los cambios recién se aplican en ese momento: si cerrás la ventana con la <strong>×</strong>, se descartan.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>Frente:</strong> el código del frente.</li>
                <li><strong>Descripción y Horas Laborables:</strong> si no se cargaron, se ve un guion (-).</li>
                <li><strong>Botones de cada fila:</strong> lápiz para editar y muñeco para ver y modificar los usuarios. No hay botón para eliminar.</li>
                <li><strong>Centro de Distribución y Control de Horas Extras:</strong> no figuran en la tabla; se ven al editar.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Dónde se usa el frente</h2>
            <ul>
                <li>En los remitos se elige un <strong>Frente origen</strong> y un <strong>Frente destino</strong>. <a href="{{ route('ayuda-creacion-remito') }}">Ver cómo se crea un remito</a>.</li>
                <li>En el control de asistencia, cada carga se hace sobre un <strong>Frente</strong>. <a href="{{ route('ayuda-asistencia') }}">Ver la ayuda de asistencia</a>.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li>Al crear, la lista se actualiza sola y aparece el aviso «Frente Guardado».</li>
                <li>Al editar, la ventana se cierra sin aviso.</li>
                <li>Al guardar los usuarios, aparece «Usuarios asociados correctamente.» y la ventana se cierra.</li>
            </ul>
            <ayuda-callout tipo="irreversible" titulo="Los frentes no se eliminan desde acá">
                No existe un botón para borrar un frente. Si cargaste uno por error, corregí su código y su descripción con <strong>Editar</strong> o consultá con Sistemas.
            </ayuda-callout>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>
            <h3>Los campos Código y Horas Laborales son obligatorios.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> dejaste vacío el código o las horas al hacer clic en <strong>Guardar</strong>.</li>
                <li><strong>Qué hacer:</strong> completá los dos campos. Al crear se ve como aviso rojo; al editar, como un cartel del navegador.</li>
            </ul>

            <h3>No se han seleccionado usuarios.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> la lista de usuarios está vacía al hacer clic en <strong>Guardar</strong>. La ventana no permite guardar un frente sin usuarios asociados.</li>
                <li><strong>Qué hacer:</strong> agregá al menos un usuario con el botón <strong>+</strong>.</li>
            </ul>

            <h3>El usuario ya fue asignado al frente.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> hiciste clic en <strong>+</strong> sin elegir un usuario, o el usuario elegido ya está en la lista.</li>
                <li><strong>Qué hacer:</strong> elegí otro usuario en <strong>Agregar Usuario</strong>.</li>
            </ul>

            <h3>Error al asociar usuarios.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo guardar la lista.</li>
                <li><strong>Qué hacer:</strong> volvé a intentarlo y, si se repite, consultá con Sistemas.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>MAESTROS &gt; Frentes</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si <strong>Nuevo</strong> está en gris, tu usuario puede ver la lista pero no crear frentes.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», es lo mismo: pedí la habilitación a quien administra los accesos.</li>
            </ul>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>
            <h3>¿Puedo borrar un frente?</h3>
            <p>No. Esta pantalla no tiene esa opción.</p>

            <h3>¿Para qué sirve el botón Usuarios?</h3>
            <p>Para dejar indicado qué usuarios están asociados al frente. Lo que cada persona ve después en las demás pantallas depende de esa asociación.</p>

            <h3>¿Puede haber más de un Centro de Distribución?</h3>
            <p>No. Cuando ya hay uno cargado, la casilla queda desactivada en los demás frentes.</p>
        </div>
    </section>
    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-creacion-remito') }}">Remitos</a></li>
                <li><a href="{{ route('ayuda-asistencia') }}">Asistencia</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>

</div>
</div>

@endsection
