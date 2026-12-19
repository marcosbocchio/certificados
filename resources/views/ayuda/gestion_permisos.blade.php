@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Permisos</h1>
        <p>
            Esta pantalla lista los permisos que existen en el sistema y permite crear, editar y eliminar permisos.
            Está pensada para quienes administran los accesos (Sistemas): un permiso es lo que habilita una pantalla o un botón, y se reparte a las personas a través de los roles.
        </p>
        @can('M_permisos')
            <p style="margin-top: 14px;">
                <a href="{{ route('permisos') }}" class="ayuda_ir_reporte_btn">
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
                <li>Ver la lista de permisos del sistema, con su nombre y su <strong>Guard</strong>.</li>
                <li>Crear un permiso nuevo con el botón <strong>Nuevo</strong>.</li>
                <li>Cambiar el nombre o el <strong>Guard</strong> de un permiso con el botón de lápiz.</li>
                <li>Eliminar un permiso con el botón de tacho.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Antes de tocar nada</h2>
            <p>
                Las pantallas y los botones del sistema reconocen cada permiso por su <strong>nombre exacto</strong>, que está escrito en el sistema.
                Por eso esta pantalla no es para uso diario:
            </p>
            <ul>
                <li>Si <strong>cambiás el nombre</strong> de un permiso existente, las pantallas y botones que lo usan dejan de reconocerlo.</li>
                <li>Si <strong>eliminás</strong> un permiso, el registro se borra de la lista y no hay forma de recuperarlo desde esta pantalla.</li>
                <li>Un permiso <strong>nuevo</strong> no habilita nada por sí solo: sirve únicamente si el sistema ya tiene una pantalla o un botón preparado para ese nombre.</li>
            </ul>
            <p>Ante cualquier duda, consultá con Sistemas antes de crear, cambiar o borrar un permiso.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>MAESTROS</strong> y luego a <strong>Permisos</strong>.</p>
            <p>
                Solo ven esta opción las personas que tienen habilitada la pantalla de permisos. Quienes además pueden modificarla ven activos los botones
                <strong>Nuevo</strong>, el lápiz y el tacho. Quienes solo pueden consultar los ven en gris.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Ubicar el permiso</h3>
            <p>
                La pantalla muestra una tabla con las columnas <strong>Nombre</strong> y <strong>Guard</strong>, ordenada alfabéticamente por nombre,
                de a 10 permisos por página. Para ver los demás usá el paginado que está debajo de la tabla.
                Esta pantalla no tiene buscador: si buscás un permiso puntual, recorré las páginas.
            </p>

            <h3>2. Crear un permiso</h3>
            <ul>
                <li>Hacé clic en <strong>Nuevo</strong>. Se abre la ventana <strong>Crear</strong>.</li>
                <li><strong>Nombre *:</strong> obligatorio, hasta 50 caracteres.</li>
                <li><strong>Guard *:</strong> obligatorio. Se elige de una lista desplegable con dos opciones: <em>web</em> y <em>api</em>.</li>
                <li>Hacé clic en <strong>Guardar</strong>. La ventana se cierra y aparece un aviso de confirmación. Para cerrarla sin guardar, usá <strong>Cancelar</strong>.</li>
            </ul>

            <h3>3. Editar un permiso</h3>
            <ul>
                <li>En la fila del permiso, hacé clic en el botón amarillo con un lápiz (al pasar el mouse dice <strong>Editar</strong>).</li>
                <li>En la ventana <strong>Editar</strong> cambiá el <strong>Nombre</strong> o el <strong>Guard</strong> y hacé clic en <strong>Guardar</strong>.</li>
            </ul>

            <h3>4. Eliminar un permiso</h3>
            <ul>
                <li>En la fila del permiso, hacé clic en el botón rojo con un tacho (al pasar el mouse dice <strong>Eliminar</strong>).</li>
                <li>Se abre la ventana <strong>Advertencia</strong> con la pregunta de si estás seguro de eliminar el registro. En este caso el texto no muestra el nombre del permiso (aparece entre comillas, vacío), así que fijate en la fila que elegiste antes de aceptar.</li>
                <li>Hacé clic en <strong>Aceptar</strong> para eliminar o en <strong>Cancelar</strong> para volver sin cambios.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>Nombre:</strong> el nombre del permiso. Es el mismo que ves como casilla cuando tildás permisos en <strong>MAESTROS &gt; Roles</strong>.</li>
                <li><strong>Guard:</strong> el valor elegido al crear el permiso (<em>web</em> o <em>api</em>).</li>
                <li><strong>Botones de cada fila:</strong> lápiz para editar y tacho para eliminar.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li>Al crear o editar un permiso, la lista se actualiza sola y aparece un aviso de confirmación. El sistema también renueva la memoria de permisos para que el cambio se tenga en cuenta.</li>
                <li>Las demás personas notan un cambio de permisos al recargar la pantalla; no hace falta cerrar la sesión.</li>
                <li>Al eliminar, la lista se actualiza y aparece el aviso «Registro eliminado con éxito.». No hay botón para deshacerlo.</li>
            </ul>
            <ayuda-callout tipo="irreversible" titulo="Eliminar no se puede deshacer">
                Un permiso eliminado se borra de la lista. Para recuperarlo hay que crearlo de nuevo con el mismo nombre.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>Aviso rojo al guardar</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> falta completar el <strong>Nombre</strong> o el <strong>Guard</strong>, o el nombre supera los 50 caracteres.</li>
                <li><strong>Qué hacer:</strong> revisá los dos campos y volvé a hacer clic en <strong>Guardar</strong>. La ventana queda abierta con lo que escribiste.</li>
            </ul>

            <h3>Registro seleccionado no se pudo eliminar.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo borrar ese permiso.</li>
                <li><strong>Qué hacer:</strong> recargá la pantalla para ver si el permiso sigue en la lista y, si el aviso se repite, consultá con Sistemas.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>MAESTROS &gt; Permisos</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si <strong>Nuevo</strong>, el lápiz y el tacho están en gris, tu usuario puede ver la lista pero no modificarla.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», es lo mismo: pedí la habilitación a quien administra los accesos.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-gestionar-roles') }}">Gestionar roles</a></li>
                <li><a href="{{ route('ayuda-gestion-usuario') }}">Gestionar usuarios</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
