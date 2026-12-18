@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Comitente</h1>
        <p>
            Esta pantalla lista los comitentes cargados en el sistema y permite crear, editar y eliminar comitentes, con su razón social y su logo.
            Después se elige el comitente al crear una OT (orden de trabajo) y su nombre sale en los PDF de la OT, los partes, los certificados y los informes.
        </p>
        <p>
            Esta misma ayuda se abre desde dos enlaces del índice, <em>Gestionar comitentes</em> y <em>Gestionar contratistas</em>, porque es una sola pantalla.
        </p>
        @can('M_contratistas')
            <p style="margin-top: 14px;">
                <a href="{{ route('contratistas') }}" class="ayuda_ir_reporte_btn">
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
                <li>Ver la lista de comitentes cargados.</li>
                <li>Crear un comitente nuevo con su nombre, su razón social y, si querés, su logo.</li>
                <li>Corregir los datos o cambiar el logo de un comitente.</li>
                <li>Eliminar un comitente que ya no se usa.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>Desde el menú lateral, entrá a <strong>MAESTROS</strong> y luego a <strong>Comitente</strong>. En el menú y en el título de la pantalla se llama <strong>Comitente</strong>.</p>
            <p>
                Solo ven esta opción las personas que tienen habilitada la pantalla. Quienes además pueden modificarla ven activos los botones
                <strong>Nuevo</strong>, el lápiz y el tacho. Quienes solo pueden consultar los ven en gris.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Ubicar el comitente</h3>
            <p>
                La pantalla muestra una tabla con una sola columna, <strong>Nombre</strong>, ordenada alfabéticamente y de a 10 por página.
                Para ver los demás usá el paginado que está debajo de la tabla. Esta pantalla no tiene buscador.
            </p>

            <h3>2. Crear un comitente</h3>
            <ul>
                <li>Hacé clic en <strong>Nuevo</strong>. Se abre la ventana <strong>Crear</strong>.</li>
                <li><strong>Nombre *:</strong> obligatorio, hasta 15 caracteres. Es el nombre corto que vas a ver al elegir el comitente en la OT y el que sale en los PDF.</li>
                <li><strong>Razon Social*:</strong> el campo lleva asterisco, pero el sistema solo exige el nombre. Conviene completarlo igual.</li>
                <li><strong>Logo:</strong> opcional. Elegí un archivo de imagen en formato JPG, PNG o BMP, de hasta 150 KB. Mientras se sube se ve una barra de avance y, al terminar, una vista previa del logo.</li>
                <li>Hacé clic en <strong>Guardar</strong>. La ventana se cierra, la lista se actualiza y aparece el aviso «Contratista creado con éxito». Para salir sin guardar, usá <strong>Cancelar</strong>.</li>
            </ul>

            <h3>3. Editar un comitente</h3>
            <ul>
                <li>En la fila del comitente, hacé clic en el botón amarillo con un lápiz (al pasar el mouse dice <strong>Editar</strong>).</li>
                <li>En la ventana <strong>Editar</strong> corregí el nombre, la razón social o el logo. Si ya tenía logo, lo ves en miniatura y, al hacer clic sobre él, se agranda.</li>
                <li>Hacé clic en <strong>Guardar</strong>. Aparece el aviso «Contratista editado con éxito».</li>
            </ul>

            <h3>4. Eliminar un comitente</h3>
            <ul>
                <li>En la fila del comitente, hacé clic en el botón rojo con un tacho (al pasar el mouse dice <strong>Eliminar</strong>).</li>
                <li>Se abre la ventana <strong>Advertencia</strong> con el nombre del comitente. Hacé clic en <strong>Aceptar</strong> para eliminarlo o en <strong>Cancelar</strong> para volver sin cambios.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>Nombre:</strong> el nombre del comitente. La razón social y el logo se ven al editar, no en la tabla.</li>
                <li><strong>Botones de cada fila:</strong> lápiz para editar y tacho para eliminar.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Dónde se usa el comitente</h2>
            <ul>
                <li>
                    Al crear o editar una OT, el campo <strong>Comitente</strong> ofrece esta lista, y junto a él hay una casilla <strong>Mostrar logo</strong>.
                    <a href="{{ route('ayuda-crear-ot') }}">Ver cómo se crea una OT</a>.
                </li>
                <li>En los PDF de la OT, de los partes, de los certificados y de los informes figura <strong>COMITENTE:</strong> con el nombre elegido. En general, el logo sale solo si en la OT se tildó <strong>Mostrar logo</strong> y el comitente tiene uno cargado.</li>
                <li>No tiene relación con el control de asistencia: en esa pantalla las empresas se eligen entre los clientes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>
            <ul>
                <li>Al crear o editar, la lista se actualiza sola y aparece un aviso de confirmación.</li>
                <li>El logo se sube en cuanto elegís el archivo, antes de hacer clic en <strong>Guardar</strong>. Si cerrás la ventana con <strong>Cancelar</strong>, el comitente no cambia.</li>
                <li>Al eliminar, la lista se actualiza y aparece el aviso «Registro eliminado con éxito.». No hay botón para deshacerlo.</li>
            </ul>
            <ayuda-callout tipo="irreversible" titulo="Eliminar no se puede deshacer">
                Un comitente eliminado desaparece de la lista y ya no se puede elegir en las OT. Si hay que recuperarlo, hay que cargarlo de nuevo.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>El tipo de archivo no es aceptado</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el logo no es JPG, PNG ni BMP.</li>
                <li><strong>Qué hacer:</strong> guardá la imagen en uno de esos formatos y elegila de nuevo.</li>
            </ul>

            <h3>Archivo demasiado grande. (Max 150 KB)</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el logo pesa más de 150 KB.</li>
                <li><strong>Qué hacer:</strong> reducí el tamaño de la imagen y elegila de nuevo.</li>
            </ul>

            <h3>Aviso rojo al guardar</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> falta el nombre o tiene más de 15 caracteres.</li>
                <li><strong>Qué hacer:</strong> corregí el campo <strong>Nombre</strong> y volvé a hacer clic en <strong>Guardar</strong>. La ventana queda abierta con lo que escribiste.</li>
            </ul>

            <h3>Registro seleccionado no se pudo eliminar.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo borrar ese comitente.</li>
                <li><strong>Qué hacer:</strong> recargá la pantalla para ver si sigue en la lista y, si el aviso se repite, consultá con Sistemas.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>Si no aparece <strong>MAESTROS &gt; Comitente</strong> en el menú, tu usuario no tiene habilitada esta pantalla. Pedile a quien administra los accesos que lo revise.</li>
                <li>Si <strong>Nuevo</strong>, el lápiz y el tacho están en gris, tu usuario puede ver la lista pero no modificarla.</li>
                <li>Si aparece «No tenés acceso a esta pantalla», es lo mismo: pedí la habilitación a quien administra los accesos.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>¿El comitente es lo mismo que el cliente?</h3>
            <p>No. Son dos listas distintas: los clientes se cargan en <strong>MAESTROS &gt; Clientes</strong> y los comitentes, acá. En la OT hay un campo para cada uno.</p>

            <h3>¿Tengo que cargar un comitente para crear una OT?</h3>
            <p>No es obligatorio: en la OT el campo <strong>Comitente</strong> no figura entre los datos que el sistema exige.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-crear-ot') }}">Cómo crear una OT</a></li>
                <li><a href="{{ route('ayuda-gestion-cliente') }}">Gestionar clientes</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
