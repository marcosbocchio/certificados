@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Crear una orden de trabajo (OT)</h1>
        <p>
            La OT (orden de trabajo) es la «carpeta» de un trabajo: reúne el cliente, la ubicación, los servicios y todo
            lo que se carga después (operadores, informes, partes y certificados). Esta pantalla sirve para crearla y para
            corregir sus datos.
        </p>

        @can('O_alta')
            <p style="margin-top: 14px;">
                <a href="{{ route('ots.create') }}" class="ayuda_ir_reporte_btn">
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
                <li>Crear una OT nueva con sus datos generales, cliente, ubicación, servicios, productos, EPP (elementos de protección personal) y riesgos.</li>
                <li>Editar los datos de una OT que ya existe.</li>
                <li>Marcar el lugar del ensayo en un mapa, buscando la dirección o arrastrando el marcador.</li>
                <li>Agregar referencias (observaciones e imágenes) a cada servicio y a cada producto.</li>
                <li>Obtener el PDF de la OT al guardar.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Antes de empezar</h2>
            <p>Varios datos de la OT se eligen de listas. Si falta alguno, cargalo primero en el menú <strong>Maestros</strong>:</p>
            <ul>
                <li>
                    <strong>Cliente:</strong> en <strong>Maestros &gt; Clientes</strong>, con al menos un contacto, porque
                    <strong>Contacto 1</strong> es obligatorio y se elige entre los contactos del cliente.
                    <a href="{{ route('ayuda-gestion-cliente') }}">Ver la ayuda de Clientes</a>.
                </li>
                <li>
                    <strong>Responsable OT:</strong> un usuario habilitado del personal de ENOD (no de un cliente), cargado en
                    <strong>Maestros &gt; Usuarios</strong>.
                    <a href="{{ route('ayuda-gestion-usuario') }}">Ver la ayuda de Usuarios</a>.
                </li>
                <li>
                    <strong>Servicios y productos:</strong> en <strong>Maestros &gt; Servicios</strong> y
                    <strong>Maestros &gt; Productos</strong>. Cada producto trae sus medidas.
                    <a href="{{ route('ayuda-gestion-servicios') }}">Servicios</a> ·
                    <a href="{{ route('ayuda-gestion-productos') }}">Productos</a>.
                </li>
                <li>
                    <strong>Comitente</strong> (opcional): en <strong>Maestros &gt; Comitente</strong>.
                    <a href="{{ route('ayuda-gestion-comitente') }}">Ver la ayuda de Comitente</a>.
                </li>
                <li>
                    <strong>Normas de ensayo y de evaluación</strong> (opcionales): en <strong>Maestros &gt; Norma ensayos</strong> y
                    <strong>Maestros &gt; Norma Evaluaciones</strong>.
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <ul>
                <li>
                    <strong>Para crear una OT:</strong> desde el menú lateral, entrá a <strong>TABLERO PRINCIPAL</strong> y tocá el botón
                    <strong>Nueva OT</strong>, que está arriba del listado de órdenes de trabajo.
                </li>
                <li>
                    <strong>Para editar una OT:</strong> en el mismo listado, buscá la fila de la OT y tocá el botón amarillo con un lápiz
                    (al pasar el mouse dice <strong>Editar</strong>).
                </li>
            </ul>
            <p>
                El botón <strong>Nueva OT</strong> solo lo ven las personas que tienen habilitado crear OT. El botón
                <strong>Editar</strong> lo ve quien ve el listado, pero queda gris si tu usuario no puede editar OT. Además, la
                pantalla de edición solo se abre para quienes también tienen habilitado crear OT.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>
            <p>Los campos con asterisco (*) se marcan así en la pantalla. Más abajo, en <em>Mensajes y errores frecuentes</em>, se explica qué datos exige realmente el sistema al guardar.</p>

            <h3>1. Completar los datos generales</h3>
            <ul>
                <li><strong>Proyecto *:</strong> nombre del trabajo, hasta 60 caracteres. Es lo que se ve en la columna Proyecto del listado.</li>
                <li><strong>FST Nº *:</strong> solo números, hasta 8 dígitos. Se guarda como el número de presupuesto de la OT.</li>
                <li><strong>OT Nº *:</strong> solo números, hasta 8 dígitos. No puede repetirse con otra OT. El sistema no sugiere un número: lo escribís vos.</li>
                <li><strong>Fecha *:</strong> viene con la fecha de hoy. Podés cambiarla con el selector (formato DD-MM-AAAA).</li>
                <li><strong>Obra Nº / OC:</strong> es opcional, hasta 15 caracteres. Se ve en la columna Obra N° del listado.</li>
                <li><strong>Fecha estimada *</strong> y <strong>Hora *:</strong> día y hora estimados del ensayo.</li>
            </ul>

            <h3>2. Elegir cliente, contactos y responsable</h3>
            <ul>
                <li>
                    <strong>Cliente *:</strong> al elegirlo se carga la lista de sus contactos y se vacían <strong>Contacto 1</strong>,
                    <strong>Contacto 2</strong> y <strong>Contacto 3</strong>. Si ya los habías elegido, volvé a elegirlos.
                </li>
                <li><strong>Comitente:</strong> es opcional. Se elige de la lista de Comitente de Maestros.</li>
                <li>
                    <strong>Mostrar logo</strong> (casilla al lado de Cliente y de Comitente): si la tildás, el logo se muestra en los PDF de la OT y
                    de los documentos que se generan desde ella (partes, certificados e informes), siempre que el cliente o el comitente tengan un logo cargado.
                </li>
                <li><strong>Contacto 1 *:</strong> obligatorio. <strong>Contacto 2</strong> y <strong>Contacto 3</strong> son opcionales.</li>
                <li><strong>Responsable OT *:</strong> usuario del personal de ENOD que responde por la OT.</li>
            </ul>

            <h3>3. Indicar dónde se hace el ensayo</h3>
            <ul>
                <li><strong>Lugar de ensayo *:</strong> texto libre, hasta 35 caracteres.</li>
                <li>
                    <strong>Provincia *</strong> y <strong>Localidad *:</strong> primero elegí la provincia; recién entonces la lista de
                    localidades muestra las de esa provincia. Al elegir la localidad, el mapa y los campos <strong>Latitud</strong> y
                    <strong>Longitud</strong> se ubican en esa localidad.
                </li>
                <li>
                    <strong>Buscar Ubicación:</strong> escribí una dirección y elegí una de las sugerencias de Google (o presioná Enter
                    para tomar la primera). El mapa se mueve y se completan Latitud y Longitud.
                </li>
                <li>
                    <strong>Latitud</strong> y <strong>Longitud:</strong> podés escribirlas a mano. Para ajustar la ubicación también podés
                    arrastrar el marcador del mapa. Las dos son obligatorias y vienen con una ubicación inicial (en Buenos Aires).
                </li>
            </ul>

            <h3>4. Cargar los servicios</h3>
            <ul>
                <li><strong>Servicios *:</strong> elegí un servicio de la lista.</li>
                <li><strong>Norma Ensayos</strong> y <strong>Norma Evaluación:</strong> son opcionales.</li>
                <li><strong>Cant.:</strong> viene con 1 y no puede quedar vacía ni ser cero.</li>
                <li>
                    Tocá el botón con el círculo y el signo más. Se habilita cuando elegís un servicio. El servicio pasa a la tabla de abajo.
                    Si ya estaba, aparece el aviso «El servicio ingresado existe en la ot».
                </li>
                <li>
                    Al agregar un servicio, se suman solos a la lista de <strong>Elementos de seguridad</strong> los EPP que ese servicio
                    tiene asociados.
                </li>
                <li>
                    <strong>Calidad de placas:</strong> este bloque aparece solamente cuando la OT tiene algún servicio del método RI
                    (radiografía industrial). Permite elegir uno o más tipos de película.
                </li>
            </ul>

            <h3>5. Cargar los productos</h3>
            <ul>
                <li><strong>Productos *:</strong> elegí un producto.</li>
                <li><strong>Medidas *:</strong> se carga con las medidas del producto elegido. Elegí una.</li>
                <li><strong>Cant.:</strong> viene con 1.</li>
                <li>
                    Tocá el botón con el signo más (se habilita cuando elegiste producto y medida). Un mismo producto con la misma medida no se puede
                    cargar dos veces: aparece el aviso «El producto / medida ingresado existe en la ot».
                </li>
            </ul>

            <h3>6. Cargar elementos de seguridad y riesgos</h3>
            <ul>
                <li>
                    <strong>Elementos de seguridad *</strong> (EPP) y <strong>Riesgos *:</strong> elegí uno de la lista y tocá el botón con el
                    signo más. Se suman a la tabla <strong>EPPS</strong> o <strong>Riesgos</strong>.
                </li>
                <li>
                    Al crear una OT, la tabla de EPP puede venir con algunos elementos ya cargados. Podés quitar los que no correspondan.
                </li>
            </ul>

            <h3>7. Agregar observaciones y guardar</h3>
            <ul>
                <li><strong>Observaciones:</strong> texto libre, hasta 250 caracteres.</li>
                <li>Tocá <strong>Guardar</strong>, abajo a la derecha. Lo que pasa después se explica en <em>Qué pasa al guardar</em>.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer las tablas de servicios, productos, EPP y riesgos</h2>
            <ul>
                <li><strong>Servicio, Norma Ensayo, Norma Evaluación, Cant.:</strong> lo que elegiste al agregar el servicio.</li>
                <li><strong>Productos, Medidas, cant:</strong> el producto, su medida (con la unidad) y la cantidad.</li>
                <li>
                    <strong>Ref</strong> (ícono de archivo): abre la ventana <strong>Referencias</strong>. Ahí podés escribir
                    <strong>Observaciones</strong> (hasta 500 caracteres) y subir hasta 4 imágenes (JPG, PNG o BMP, de hasta 5 MB cada una).
                    Con <strong>Guardar</strong> las referencias quedan en esa fila; con <strong>Cancelar</strong> cerrás la ventana. El ícono se pone azul
                    cuando la fila ya tiene referencias. Las referencias se guardan en la OT cuando tocás el <strong>Guardar</strong> de la pantalla.
                </li>
                <li>
                    <strong>Proc.</strong> y <strong>C</strong> (solo en servicios): casillas que se tildan en cada fila. Se guardan junto con la OT.
                </li>
                <li>
                    <strong>Botón con el signo menos</strong> (última columna): quita la fila de inmediato, sin pedir confirmación. El cambio
                    se aplica en la OT recién cuando guardás.
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al guardar</h2>

            <h3>Al crear una OT</h3>
            <ul>
                <li>Aparece el aviso «OT N° … fue creada con éxito», se abre el PDF de la OT en una pestaña nueva y la pantalla vuelve al inicio.</li>
                <li>Si tu navegador bloquea la pestaña nueva, abrí el PDF desde el listado del tablero, con el botón con ícono de PDF de la fila de la OT.</li>
                <li>La OT queda en estado <strong>EDITANDO</strong> y aparece primera en el listado.</li>
                <li>
                    El <strong>Responsable OT</strong> y la persona que creó la OT quedan cargados como operadores de la OT. Los demás operadores, los soldadores, los vehículos y los
                    procedimientos se asignan después desde el tablero.
                </li>
                <li>La firma y el cierre de la OT no se hacen en esta pantalla: se hacen con los botones <strong>Firmar</strong> y <strong>Cerrar</strong> del listado.</li>
            </ul>

            <h3>Al editar una OT</h3>
            <ul>
                <li>Aparece el aviso «OT N° … fue editada con éxito», se abre el PDF de la OT y la pantalla vuelve al inicio.</li>
                <li>
                    Si alguien más modificó la OT mientras la tenías abierta, el sistema no guarda y muestra: «Otro usuario modificó el registro que
                    intenta actualizar, recargue la página y vuelva a intentarlo».
                </li>
                <li>
                    Si quitaste servicios que ya se usan en partes o certificados, aparece una ventana que lista cuáles (por ejemplo
                    «Se eliminaron servicios correspondientes a …») y pregunta si querés continuar. Con <strong>Continuar</strong> se guarda;
                    con <strong>Cancelar</strong> no.
                </li>
            </ul>

            <ayuda-callout tipo="warning" titulo="Al editar, las listas se reemplazan">
                Al guardar una edición, los servicios, productos, EPP, riesgos y la calidad de placas de la OT quedan exactamente como los dejaste
                en pantalla. Si quitaste una fila sin querer, volvé a agregarla antes de guardar.
            </ayuda-callout>

            <ayuda-callout tipo="warning" titulo="Cambiar el cliente de una OT">
                Si cambiás el cliente al editar, el sistema borra los soldadores asignados a la OT, sin pedir confirmación. Si alguno de esos soldadores
                ya tiene pasadas o juntas cargadas, el sistema no deja guardar y muestra un aviso. En ese caso mantené el cliente original.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>
            <p>
                Cuando falta un dato o hay un problema, aparecen avisos rojos (uno por cada dato con problema) y la OT no se guarda.
                El sistema exige, como mínimo: OT N°, FST N°, Proyecto, Cliente, Fecha, Hora, Contacto 1, Responsable OT, Provincia, Localidad,
                Fecha estimada, Lugar de ensayo, Latitud y Longitud. En cada servicio la cantidad debe ser un número entero de 1 o más, y en cada
                producto también, además de la medida. Servicios, Productos, Elementos de seguridad y Riesgos tienen asterisco en la pantalla, pero el
                sistema no obliga a cargar ninguno.
            </p>

            <h3>El campo … es obligatorio.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> dejaste vacío uno de los datos que el sistema exige.</li>
                <li><strong>Qué hacer:</strong> completá el dato que nombra el aviso y guardá de nuevo.</li>
            </ul>

            <h3>El valor del campo OT N° ya está en uso.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> ya existe otra OT con ese número.</li>
                <li><strong>Qué hacer:</strong> escribí un número que no esté usado.</li>
            </ul>

            <h3>El servicio ingresado existe en la ot / El producto / medida ingresado existe en la ot / El EPP ingresado existe en la ot / El riesgo ingresado existe en la ot</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> intentaste agregar algo que ya está en la tabla.</li>
                <li><strong>Qué hacer:</strong> no hace falta repetirlo. Si querés cambiar la cantidad, quitá la fila con el signo menos y volvé a agregarla.</li>
            </ul>

            <h3>No se puede cambiar el cliente de esta OT porque tiene soldadores con pasadas/juntas cargadas…</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> la OT ya tiene trabajo cargado por soldadores del cliente actual.</li>
                <li><strong>Qué hacer:</strong> mantené el cliente original, o pedí que se eliminen primero esas cargas.</li>
            </ul>

            <h3>Otro usuario modificó el registro que intenta actualizar…</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> otra persona guardó cambios en la OT después de que la abriste.</li>
                <li><strong>Qué hacer:</strong> recargá la página, revisá los datos y volvé a hacer tus cambios.</li>
            </ul>

            <h3>El tipo de archivo no es aceptado / Archivo demasiado grande. (Max 5 MB)</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> en la ventana Referencias elegiste una imagen que no es JPG, PNG o BMP, o que pesa más de 5 MB.</li>
                <li><strong>Qué hacer:</strong> elegí otra imagen o reducí su tamaño.</li>
            </ul>

            <h3>Ocurrió un error al procesar la solicitud</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo completar la operación.</li>
                <li><strong>Qué hacer:</strong> recargá la página e intentá de nuevo. Si se repite, avisá a quien administra el sistema.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>
                    <strong>No aparece el botón Nueva OT:</strong> tu usuario no tiene habilitado crear OT. Pedile a quien administra los
                    accesos que lo revise.
                </li>
                <li>
                    <strong>El botón Editar está gris:</strong> podés ver la OT en el listado, pero tu usuario no puede editarla.
                </li>
                <li>
                    <strong>Aparece «No tenés acceso a esta pantalla»:</strong> tu usuario no tiene habilitada esta pantalla. Si la necesitás
                    para trabajar, pedí el acceso a quien administra los accesos.
                </li>
                <li>
                    <strong>La OT no aparece en el listado:</strong> puede que todavía no estés asignado a ella. Pedí que te asignen.
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>No puedo elegir los contactos</h3>
            <p>Primero elegí el cliente: la lista de contactos se carga con los contactos de ese cliente. Si el cliente no tiene contactos, cargalos en Maestros &gt; Clientes.</p>

            <h3>No aparecen localidades para elegir</h3>
            <p>Primero elegí la provincia. Las localidades que se muestran son las de esa provincia.</p>

            <h3>El buscador de ubicación no mueve el mapa</h3>
            <p>Escribí la dirección y elegí una de las sugerencias que muestra Google, o presioná Enter para tomar la primera. Recién ahí se mueve el mapa y se completan Latitud y Longitud.</p>

            <h3>¿Dónde se firma o se cierra la OT?</h3>
            <p>En el listado de órdenes de trabajo del tablero, con los botones <strong>Firmar</strong> y <strong>Cerrar</strong> de cada fila.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-visualizar-ot') }}">Visualización general de una OT</a></li>
                <li><a href="{{ route('ayuda-asignar-operadores') }}">Asignar operadores</a></li>
                <li><a href="{{ route('ayuda-asignar-soldadores-y-usuarios') }}">Asignar soldadores y usuarios de cliente</a></li>
                <li><a href="{{ route('ayuda-asignar-vehiculos') }}">Asignar vehículos y documentación complementaria</a></li>
                <li><a href="{{ route('ayuda-asignar-procedimientos') }}">Asignar procedimientos</a></li>
                <li><a href="{{ route('ayuda-gestion-cliente') }}">Clientes</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
