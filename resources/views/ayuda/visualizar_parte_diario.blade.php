@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Partes de una OT</h1>
        <p>
            Esta pantalla lista los partes de una OT (orden de trabajo). Desde acá podés abrir el PDF de cada parte, editarlo, subir sus
            informes escaneados y firmarlo. También es el lugar desde donde se crean los partes nuevos.
        </p>
    </div>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>¿Para qué sirve?</h2>
            <ul>
                <li>Ver los partes de una OT, con su número, tipo de servicio, usuario que lo cargó y fecha.</li>
                <li>Buscar un parte por número, tipo de servicio, usuario o fecha.</li>
                <li>Crear un parte nuevo con el botón <strong>Nuevo</strong>.</li>
                <li>Abrir el PDF de un parte y editarlo.</li>
                <li>Subir o descargar los informes escaneados de un parte.</li>
                <li>Firmar un parte.</li>
                <li>Seleccionar varios partes y exportarlos a un archivo de Excel.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Antes de empezar</h2>
            <ul>
                <li>
                    Tiene que existir la OT y tu usuario tiene que tener acceso a ella. Si en el tablero no ves ninguna OT, puede que
                    todavía no estés asignado: pedí que te asignen.
                    <a href="{{ route('ayuda-crear-ot') }}">Ver cómo se crea una OT</a>.
                </li>
                <li>
                    Para cargar un parte nuevo, mirá <a href="{{ route('ayuda-crear-parte-diario') }}">Creación de partes diarios</a>.
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>
                Desde el menú lateral, entrá a <strong>TABLERO PRINCIPAL</strong>. Hacé clic en la fila de la OT que te interesa (queda resaltada) y
                después en el cuadro <strong>PARTES</strong>. La pantalla se llama <strong>Partes</strong> y, junto al título, muestra el cliente y el
                número de la OT.
            </p>
            <p>
                Si hacés clic en el cuadro sin haber elegido una OT, aparece el aviso «No tiene órdenes de trabajo asignadas. Solicite que lo
                asignen a una OT para acceder.».
            </p>
            <p>
                Pueden entrar al cuadro <strong>PARTES</strong> las personas que tienen habilitados los partes. Quienes además pueden modificar
                partes ven activos los botones <strong>Nuevo</strong>, <strong>Editar</strong>, <strong>Informe original</strong>,
                <strong>Informes escaneados</strong> y <strong>Firmar</strong>. Quienes solo pueden consultar no ven <strong>Nuevo</strong> ni
                <strong>Informe original</strong>, y ven grises los botones <strong>Editar</strong>, <strong>Informes escaneados</strong> y
                <strong>Firmar</strong>.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Buscar un parte (opcional)</h3>
            <p>
                Escribí en el campo <strong>Buscar...</strong> y presioná Enter o hacé clic en la lupa amarilla. La búsqueda mira el número del parte,
                el tipo de servicio, el nombre del usuario y la fecha. El listado se muestra de a 10 filas, con el paginado debajo de la tabla.
            </p>

            <ayuda-demo-tabla-partes></ayuda-demo-tabla-partes>

            <h3>2. Abrir el PDF de un parte</h3>
            <p>
                En la fila del parte, hacé clic en el botón con ícono de PDF. <strong>Informe</strong> abre el PDF del parte en una pestaña nueva.
                <strong>Informe original</strong> abre otro PDF del mismo parte y solo lo ven quienes pueden modificar partes.
            </p>

            <h3>3. Editar un parte</h3>
            <p>Hacé clic en el botón amarillo con un lápiz (<strong>Editar</strong>). Se abre el formulario del parte para corregirlo.</p>

            <h3>4. Subir o descargar informes escaneados</h3>
            <p>
                Hacé clic en el botón con una nube (<strong>Informes escaneados</strong>). Se abre un listado con los documentos cargados
                para ese parte (descripción, usuario y fecha), que se pueden descargar. Con el botón <strong>Nuevo</strong> de esa pantalla
                sumás otro documento.
            </p>

            <h3>5. Firmar un parte</h3>
            <p>
                Hacé clic en el botón con un lápiz gris (<strong>Firmar</strong>). Aparece la pregunta «Está seguro de firmar el parte N° …?».
                Elegí <strong>Continuar</strong> para firmar o <strong>Cancelar</strong> para dejarlo como estaba. Al firmar, aparece el aviso
                «El Parte N° … fue firmado con éxito» y el botón se reemplaza por el ícono de firma.
            </p>

            <h3>6. Exportar partes a Excel</h3>
            <p>
                Cada fila tiene una casilla al inicio para seleccionar ese parte. La casilla que está antes del título
                <strong>Partes asignados a la orden de trabajo</strong> selecciona todos los partes que coinciden con lo escrito en <strong>Buscar...</strong> (si el campo está vacío, todos los de la OT), incluso los que están
                en otras páginas del listado; si hay solo algunos elegidos, se ve con un guion. La selección se mantiene al cambiar de página y se borra cuando
                hacés una búsqueda distinta.
            </p>
            <p>
                El botón amarillo <strong>Exportar Excel</strong>, a la izquierda del campo <strong>Buscar...</strong>, se habilita cuando seleccionás al menos
                un parte; sin ninguno seleccionado queda gris. Al hacer clic se descarga un archivo con los partes elegidos, llamado
                <strong>partes-ot-</strong> seguido del número de OT y la fecha (por ejemplo, <strong>partes-ot-702-21-12-2026.xlsx</strong>). Tiene el mismo formato
                que el del reporte de partes: encabezado con el cliente y el número de OT, y una tabla con Fecha, Parte, Cliente, Generador, Obra, Ot y N°Certificado.
            </p>
            <p>
                Por ejemplo, si escribís el nombre de un usuario en <strong>Buscar...</strong>, presionás Enter y marcás la casilla general, quedan elegidos todos los partes
                que coinciden con esa búsqueda (aunque estén en otras páginas) y ninguno de los que no coinciden. Si después cambiás el texto de búsqueda, la selección se borra.
                Lo mismo pasa si cambiás de OT.
            </p>
            <p>
                Los partes manuales se exportan aparte, desde la sección <strong>Parte manual</strong>: tiene su propia casilla antes del título, una casilla por
                fila (la selección es independiente de la de los partes comunes) y su propio botón <strong>Exportar Excel</strong>, en la misma fila que
                <strong>Nuevo</strong> pero alineado a la derecha, que también se habilita con uno o más seleccionados. La casilla general marca todos los partes manuales de la OT. El archivo se
                llama <strong>partes-manuales-ot-</strong> seguido del número de OT y la fecha, y trae Fecha, Parte, Usuario alta, Obra y Ot (no lleva certificado).
            </p>

            <ayuda-demo-tabla-partes manual></ayuda-demo-tabla-partes>

            <h3>7. Crear un parte nuevo</h3>
            <p>Hacé clic en <strong>Nuevo</strong> (arriba a la izquierda de la tabla). Se abre el formulario para cargar el parte de esta OT.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>N°:</strong> número del parte, con 8 dígitos.</li>
                <li><strong>Tipo Servicio:</strong> el tipo de servicio que se eligió al cargar el parte. Las opciones del formulario son Diurno y Nocturno.</li>
                <li><strong>Usuario alta:</strong> la persona que cargó el parte.</li>
                <li><strong>Fecha:</strong> fecha del parte, en formato día/mes/año.</li>
                <li><strong>Casillas de selección:</strong> la primera columna permite elegir partes para exportarlos a Excel.</li>
                <li>
                    <strong>Botón Firmar o ícono de firma:</strong> si el parte no está firmado se ve el botón <strong>Firmar</strong>; si ya está
                    firmado se ve el ícono de firma (al pasar el mouse dice <strong>Firmado</strong>).
                </li>
            </ul>

            <h3>Sección «Parte manual»</h3>
            <p>
                En algunas OT, arriba del listado de partes aparece otra sección llamada <strong>Parte manual</strong>, con su propio botón
                <strong>Nuevo</strong> y una tabla con <strong>Número</strong>, <strong>Usuario alta</strong> y <strong>Fecha</strong>. Cada fila tiene
                tres botones: editar, informes escaneados y PDF; la primera columna tiene casillas para elegir partes manuales y exportarlos a Excel. El recuadro <strong>Parte manual</strong> siempre muestra su encabezado; mientras la OT no tenga partes manuales queda comprimido, sin tabla, y la tabla aparece cuando hay al menos uno. Con el botón <strong>Nuevo</strong> creás el primero.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al exportar</h2>
            <ul>
                <li>Se descarga un archivo de Excel en tu equipo; los partes no se modifican ni se firman.</li>
                <li>El Excel de partes comunes lleva el logo, el título, la fecha, el cliente y la OT, y una tabla con <strong>Fecha</strong>, <strong>Parte</strong>, <strong>Cliente</strong>, <strong>Generador</strong>, <strong>Obra</strong>, <strong>Ot</strong> y <strong>N°Certificado</strong>.</li>
                <li>El Excel de partes manuales se llama <strong>Partes manuales</strong> y trae <strong>Fecha</strong>, <strong>Parte</strong>, <strong>Usuario alta</strong>, <strong>Obra</strong> y <strong>Ot</strong>, sin certificado.</li>
                <li>Los nombres de archivo son <strong>partes-ot-</strong> o <strong>partes-manuales-ot-</strong>, más el número de OT y la fecha de hoy.</li>
                <li>Si hubo un problema, aparece el aviso «Ocurrió un error al exportar el Excel»: intentá de nuevo.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al firmar</h2>
            <ul>
                <li>El parte pasa a mostrarse con el ícono de firma en lugar del botón <strong>Firmar</strong>.</li>
                <li>No hay un botón para deshacer la firma desde esta pantalla.</li>
                <li>La firma no bloquea la edición: el botón <strong>Editar</strong> sigue disponible en los partes firmados.</li>
            </ul>
            <ayuda-callout tipo="warning" titulo="Revisá antes de firmar">
                Como la firma no se puede deshacer desde esta pantalla, revisá el parte antes de confirmar.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>No tiene órdenes de trabajo asignadas. Solicite que lo asignen a una OT para acceder.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> hiciste clic en el cuadro PARTES sin elegir antes una OT en el tablero, o no tenés OT asignadas.</li>
                <li><strong>Qué hacer:</strong> volvé al tablero, hacé clic en la fila de una OT y después en PARTES. Si no ves ninguna OT, pedí que te asignen a una.</li>
            </ul>

            <h3>Ocurrió un error al procesar la solicitud</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo firmar el parte.</li>
                <li><strong>Qué hacer:</strong> recargá la pantalla y revisá si el parte quedó firmado. Si no, intentá de nuevo. Si se repite, avisá a quien administra el sistema.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>
                    <strong>No podés entrar al cuadro PARTES del tablero, o la pantalla muestra «No tenés acceso a esta pantalla»:</strong> tu usuario no
                    tiene habilitados los partes. Pedile a quien administra los accesos que lo revise.
                </li>
                <li>
                    <strong>No ves el botón Nuevo ni Informe original:</strong> tu usuario puede consultar los partes pero no modificarlos.
                </li>
                <li>
                    <strong>Los botones Editar, Informes escaneados y Firmar están grises:</strong> es lo mismo. Podés ver, pero no modificar.
                </li>
                <li>
                    <strong>El botón Exportar Excel está gris:</strong> hace falta seleccionar al menos un parte con las casillas. Cada grupo cuenta por separado:
                    los partes comunes habilitan el botón de la tabla principal y los manuales, el del recuadro <strong>Parte manual</strong>.
                </li>
                <li>
                    <strong>No ves el botón Exportar Excel:</strong> tu usuario no tiene habilitado el acceso a los partes. Pedile a quien administra los accesos que lo revise.
                </li>
                <li><strong>No ves la sección Parte manual:</strong> solo aparece cuando la OT tiene al menos un parte manual cargado. Para cargar el primero usá el botón <strong>Nuevo</strong> que está arriba, siempre que tu usuario pueda crear partes.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>No encuentro un parte en el listado</h3>
            <p>Revisá que estés en la OT correcta (el título muestra el cliente y el número de OT) y que el campo <strong>Buscar...</strong> esté vacío o tenga un dato que figure en el parte.</p>

            <h3>Marqué «seleccionar todos» y no se eligieron todos los partes de la OT</h3>
            <p>
                La casilla general respeta la búsqueda: elige solo los partes que coinciden con lo escrito en <strong>Buscar...</strong>. Borrá el texto, buscá de nuevo
                y volvé a marcarla para elegir todos los de la OT.
            </p>

            <h3>Seleccioné partes y al buscar se borró la selección</h3>
            <p>Es lo esperado: la selección se borra cuando hacés una búsqueda distinta o cambiás de OT. Se mantiene al cambiar de página.</p>

            <h3>¿Los partes manuales salen en el mismo Excel que los demás?</h3>
            <p>No. Los partes manuales tienen su propia selección y su propio botón <strong>Exportar Excel</strong> junto al recuadro <strong>Parte manual</strong>, que solo aparece cuando la OT tiene al menos un parte manual.</p>

            <h3>¿Dónde veo los partes de todas las OT juntas?</h3>
            <p>En el reporte de partes, que lista los partes por cliente, OT, obra y fechas. Está en <strong>Reportes &gt; Partes</strong>.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-crear-parte-diario') }}">Creación de partes diarios</a></li>
                <li><a href="{{ route('ayuda-visualizar-certificados') }}">Certificados de una OT</a></li>
                <li><a href="{{ route('ayuda-reportes-partes') }}">Reporte de partes</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
