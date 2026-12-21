@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <enod-back-button fallback-url="/ayuda_general"></enod-back-button>

    <div class="ayuda_enod">
        <div class="ayuda_hero">
            <h1>Partes de una OT: crear y gestionar partes</h1>
            <p>
                Esta ayuda explica la pantalla <strong>Partes</strong> de una OT (orden de trabajo): cómo cargar un parte diario con sus operarios y
                horas, y cómo gestionar los partes ya cargados (editar, abrir el PDF, subir informes escaneados, firmar y exportar a Excel).
            </p>
        </div>

        @include('ayuda.partials.functional_summary')

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>¿Para qué sirve?</h2>
                <ul>
                    <li>Crear un parte diario nuevo para la OT.</li>
                    <li>Crear partes manuales, en las OT de clientes que los tienen habilitados.</li>
                    <li>Ver los partes de la OT y buscarlos por número, tipo de servicio, usuario o fecha.</li>
                    <li>Editar un parte y abrir sus PDF.</li>
                    <li>Subir informes escaneados de un parte y firmarlo.</li>
                    <li>Seleccionar partes y exportarlos a Excel.</li>
                </ul>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Antes de empezar</h2>
                <ul>
                    <li>
                        Tiene que existir la OT y tu usuario tiene que tener acceso a ella.
                        <a href="{{ route('ayuda-crear-ot') }}">Ver cómo se crea una OT</a>.
                    </li>
                    <li>Para cargar un parte conviene tener a mano los operarios, los vehículos y los informes de la jornada.</li>
                </ul>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Cómo entrar y quién puede verlo</h2>
                <p>
                    Desde el menú lateral, entrá a <strong>TABLERO PRINCIPAL</strong>, hacé clic en la fila de la OT que te interesa y después en el cuadro
                    <strong>PARTES</strong>. La pantalla muestra el cuadro <strong>PARTES</strong> con la cantidad de partes de la OT y, abajo, el listado.
                    Esta misma ayuda se abre con el botón <strong>Ayuda</strong> de la pantalla.
                </p>
                <p>
                    Pueden entrar las personas que tienen habilitados los partes. Quienes además pueden modificar partes ven activos los botones
                    <strong>Nuevo</strong>, <strong>Editar</strong>, <strong>Informe original</strong>, <strong>Informes escaneados</strong> y <strong>Firmar</strong>.
                    Quienes solo pueden consultar no ven <strong>Nuevo</strong> ni <strong>Informe original</strong>, y ven grises <strong>Editar</strong>,
                    <strong>Informes escaneados</strong> y <strong>Firmar</strong>. El botón <strong>Exportar Excel</strong> lo ven quienes tienen habilitados los partes.
                </p>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Cómo usarlo paso a paso</h2>

                <h3>1. Mirar la tabla de partes</h3>
                <p>
                    La tabla <strong>Partes asignados a la orden de trabajo</strong> lista los partes de la OT, de a 10 por página, con el paginado debajo.
                    Arriba tiene el botón <strong>Nuevo</strong> (a la izquierda) y, a la derecha, el botón <strong>Exportar Excel</strong> y el campo
                    <strong>Buscar...</strong>. Para buscar, escribí y presioná Enter o hacé clic en la lupa amarilla: la búsqueda mira el número, el tipo de servicio,
                    el usuario y la fecha.
                </p>
                <ayuda-demo-tabla-partes></ayuda-demo-tabla-partes>

                <h3>2. Crear un parte diario</h3>
                <p>
                    Hacé clic en <strong>Nuevo</strong>, arriba a la izquierda de la tabla de partes. Se abre el formulario del parte de esta OT.
                    Completá la fecha, el tipo de servicio (Diurno o Nocturno) y el horario, y cargá los operarios con sus horas, los vehículos y los informes
                    que corresponden a la jornada. Cuando termines, hacé clic en <strong>Guardar</strong>.
                </p>
                <ayuda-demo-form-parte></ayuda-demo-form-parte>
                <ayuda-demo-tabla-operarios-horas></ayuda-demo-tabla-operarios-horas>

                <h3>3. Crear un parte manual (solo si la OT lo tiene habilitado)</h3>
                <p>
                    Cuando el cliente de la OT tiene habilitado el parte manual, arriba de la tabla de partes aparece el recuadro <strong>Parte manual</strong>.
                    Hacé clic en el <strong>Nuevo</strong> que está en su fila (no en el de la tabla de partes comunes): se abre el formulario del parte manual.
                    Al guardar, se abre el PDF en una pestaña nueva y la pantalla vuelve a <strong>Partes</strong>.
                </p>
                <p>
                    Mientras la OT no tenga partes manuales, el recuadro se ve comprimido, solo con el encabezado:
                </p>
                <ayuda-demo-tabla-partes manual vacio></ayuda-demo-tabla-partes>
                <p>Cuando hay al menos uno, aparece la tabla (de a 10 por página, con su paginado; no tiene buscador), con la selección propia y su propio botón <strong>Exportar Excel</strong>:</p>
                <ayuda-demo-tabla-partes manual></ayuda-demo-tabla-partes>

                <h3>4. Editar un parte</h3>
                <p>
                    Hacé clic en el botón amarillo con un lápiz (<strong>Editar</strong>) de la fila. En los partes comunes se abre el formulario del parte para corregirlo;
                    al guardar volvés a <strong>Partes</strong>. En los manuales se abre el formulario del parte manual, y al guardar se abre su PDF en una pestaña nueva y volvés a <strong>Partes</strong>.
                    La firma no bloquea la edición.
                </p>

                <h3>5. Abrir el PDF</h3>
                <p>
                    En los partes comunes hay dos botones con ícono de PDF: <strong>Informe original</strong> (solo lo ven quienes pueden modificar partes) e <strong>Informe</strong>.
                    Los dos abren el PDF del parte en una pestaña nueva. En los partes manuales hay un único botón con ícono de PDF, que abre el PDF del parte manual.
                </p>

                <h3>6. Subir informes escaneados</h3>
                <p>
                    Hacé clic en el botón con una nube (<strong>Informes escaneados</strong>). Se abre el listado de documentos escaneados de ese parte, donde podés descargarlos y
                    sumar otros con <strong>Nuevo</strong>. En los partes comunes el botón se ve gris si tu usuario no puede modificar partes; en los manuales siempre está activo.
                </p>

                <h3>7. Firmar un parte</h3>
                <p>
                    En los partes comunes, hacé clic en el botón con un lápiz gris (<strong>Firmar</strong>). Aparece la pregunta «Está seguro de firmar el parte N° …?»:
                    elegí <strong>Continuar</strong> para firmar o <strong>Cancelar</strong> para dejarlo como estaba. Al firmar, aparece el aviso «El Parte N° … fue firmado con éxito» y el botón se
                    reemplaza por el ícono de firma (al pasar el mouse dice <strong>Firmado</strong>). Los partes manuales no tienen este botón.
                </p>

                <h3>8. Seleccionar y exportar a Excel</h3>
                <p>
                    Cada fila tiene una casilla al inicio. La casilla que está antes del título <strong>Partes asignados a la orden de trabajo</strong> elige todos los partes que coinciden
                    con lo escrito en <strong>Buscar...</strong> (si está vacío, todos los de la OT), incluso los de otras páginas; si hay solo algunos elegidos se ve con un guion.
                    La selección se mantiene al cambiar de página y se borra cuando hacés una búsqueda distinta o cambiás de OT.
                </p>
                <p>
                    El botón <strong>Exportar Excel</strong> (a la izquierda de <strong>Buscar...</strong>) se habilita con uno o más partes elegidos; sin ninguno queda gris.
                    Descarga <strong>partes-ot-</strong> seguido del número de OT y la fecha (por ejemplo, <strong>partes-ot-702-21-12-2026.xlsx</strong>), con Fecha, Parte, Cliente,
                    Generador, Obra, Ot y N°Certificado.
                </p>
                <p>
                    Los partes manuales se exportan aparte: tienen su propia casilla general (elige todos los manuales de la OT), una casilla por fila y su botón
                    <strong>Exportar Excel</strong>, en la fila de <strong>Nuevo</strong> pero a la derecha. Descarga <strong>partes-manuales-ot-</strong> seguido del número de OT y la fecha.
                    El Excel se titula <strong>Partes manuales</strong> y trae Fecha, Parte, Usuario alta, Obra y Ot.
                </p>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Cómo leer la pantalla</h2>
                <h3>Tabla «Partes asignados a la orden de trabajo»</h3>
                <ul>
                    <li><strong>Casilla:</strong> selecciona el parte para exportarlo.</li>
                    <li><strong>N°:</strong> número del parte, con 8 dígitos.</li>
                    <li><strong>Tipo Servicio:</strong> Diurno o Nocturno, según lo elegido al cargar el parte.</li>
                    <li><strong>Usuario alta:</strong> la persona que cargó el parte.</li>
                    <li><strong>Fecha:</strong> fecha del parte, en formato día/mes/año.</li>
                    <li><strong>Botones de la fila:</strong> Editar (lápiz amarillo), Informe original (PDF), Informe (PDF), Informes escaneados (nube) y Firmar (lápiz gris) o ícono de firma si ya está firmado.</li>
                </ul>
                <h3>Recuadro «Parte manual»</h3>
                <ul>
                    <li><strong>Numero, Usuario alta y Fecha:</strong> igual que en la tabla anterior.</li>
                    <li><strong>Botones de la fila:</strong> Editar (lápiz amarillo), Informes escaneados (nube) y PDF. Los tres están siempre activos, aunque tu usuario solo pueda consultar partes.</li>
                    <li><strong>Botón de menos del encabezado:</strong> contrae o expande el recuadro.</li>
                </ul>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Qué pasa al guardar, firmar o exportar</h2>
                <ul>
                    <li>Al guardar un parte común aparece el aviso «Parte diario con fecha … fue creado con éxito» (o «… fue actualizado con éxito» si lo editaste) y volvés a la pantalla <strong>Partes</strong>.</li>
                    <li>Al guardar un parte manual se abre su PDF en una pestaña nueva y volvés a <strong>Partes</strong>.</li>
                    <li>Al firmar, el parte pasa a mostrar el ícono de firma. No hay botón para deshacer la firma desde esta pantalla, así que revisá el parte antes de confirmar.</li>
                    <li>Al exportar se descarga un Excel en tu equipo; los partes no se modifican.</li>
                </ul>
                <p>
                    Para ver cómo se lee cada columna con más detalle, mirá también <a href="{{ route('ayuda-visualizar-parte-diario') }}">Partes de una OT</a>.
                    Para exportar los partes de varias OT juntas, usá el <a href="{{ route('ayuda-reportes-partes') }}">Reporte de partes</a>.
                </p>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Mensajes y errores frecuentes</h2>

                <h3>El Parte debe tener al menos 1 responsable</h3>
                <ul>
                    <li><strong>Por qué pasa:</strong> intentaste guardar un parte sin ningún operario cargado.</li>
                    <li><strong>Qué hacer:</strong> agregá al menos un operario con sus horas y guardá de nuevo.</li>
                </ul>

                <h3>Ocurrió un error al exportar el Excel</h3>
                <ul>
                    <li><strong>Por qué pasa:</strong> el sistema no pudo armar el archivo.</li>
                    <li><strong>Qué hacer:</strong> intentá de nuevo; si se repite, avisá a quien administra el sistema.</li>
                </ul>

                <h3>Ocurrió un error al procesar la solicitud</h3>
                <ul>
                    <li><strong>Por qué pasa:</strong> no se pudo firmar el parte o elegir todos los partes.</li>
                    <li><strong>Qué hacer:</strong> recargá la pantalla, revisá si la acción quedó hecha y, si no, intentá de nuevo.</li>
                </ul>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Si no ves una opción</h2>
                <ul>
                    <li><strong>No ves Nuevo ni Informe original:</strong> tu usuario puede consultar los partes pero no modificarlos.</li>
                    <li><strong>Editar, Informes escaneados o Firmar están grises (partes comunes):</strong> es lo mismo; podés ver pero no modificar.</li>
                    <li><strong>No ves el recuadro Parte manual:</strong> el cliente de la OT no tiene habilitado el parte manual.</li>
                    <li><strong>El recuadro Parte manual está comprimido:</strong> la OT todavía no tiene partes manuales; usá su botón <strong>Nuevo</strong> para crear el primero.</li>
                    <li><strong>Exportar Excel está gris:</strong> seleccioná al menos un parte; cada tabla cuenta por separado.</li>
                    <li><strong>No ves Exportar Excel:</strong> tu usuario no tiene habilitado el acceso a los partes. Pedile a quien administra los accesos que lo revise.</li>
                </ul>
            </div>
        </section>

        <section class="ayuda_section">
            <div class="ayuda_panel">
                <h2>Artículos relacionados</h2>
                <ul class="ayuda_links">
                    <li><a href="{{ route('ayuda-visualizar-parte-diario') }}">Partes de una OT</a></li>
                    <li><a href="{{ route('ayuda-reportes-partes') }}">Reporte de partes</a></li>
                    <li><a href="{{ route('ayuda-visualizar-certificados') }}">Certificados de una OT</a></li>
                    <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
                </ul>
            </div>
        </section>
    </div>
</div>

@endsection
