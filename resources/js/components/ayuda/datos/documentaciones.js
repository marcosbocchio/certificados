export default {
    hero: {
        titulo: 'Documentaciones',
        descripcion:
            'Es el archivo de documentos de Enod: institucionales, de personas, de equipos, de fuentes, de vehículos, de OT (orden de trabajo) y procedimientos generales. ' +
            'Desde acá los cargás, los asociás a quien corresponde y controlás cuándo vencen.',
    },

    ir_a: {
        label: 'Ir a Documentaciones',
        ruta: '/area/enod/documentaciones',
        ruta_key: 'pantalla',
        icono: 'folder-open-o',
        permiso: 'M_documentaciones',
    },

    acciones: [
        { icono: 'search',      titulo: 'Buscar un documento',        detalle: 'Por tipo, por texto o solo los vencidos.' },
        { icono: 'plus-circle', titulo: 'Cargar un documento',        detalle: 'Con su archivo, su fecha de vencimiento y a quién pertenece.' },
        { icono: 'edit',        titulo: 'Actualizar un documento',    detalle: 'Por ejemplo, cuando se renueva: cambiás el archivo y la fecha.' },
        { icono: 'file-pdf-o',  titulo: 'Abrir el archivo',           detalle: 'Desde Editar, con el botón PDF o tocando la imagen.' },
        { icono: 'download',    titulo: 'Descargar varios juntos',    detalle: 'Tildás los que necesitás y bajan en un solo archivo ZIP.' },
        { icono: 'trash',       titulo: 'Eliminar un documento',      detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias_intro: 'Tené a mano el archivo. Según el tipo de documento, además tiene que existir a quién asociarlo:',
    dependencias: [
        { entidad: 'El archivo', descripcion: 'Un pdf, jpg o bmp de hasta 20 MB. Las imágenes png no se aceptan.', critico: true },
        { entidad: 'Usuario', descripcion: 'En Maestros > Usuarios. Para los documentos de una persona. Tiene que estar activo.', ruta: '/gestionar_usuarios', critico: false },
        { entidad: 'Interno de equipo', descripcion: 'En Maestros > Interno Equipos. Tiene que estar activo.', ruta: '/ayuda_gestion_interno_equipos', critico: false },
        { entidad: 'Interno de fuente', descripcion: 'En Maestros > Interno Fuentes.', ruta: '/ayuda_gestion_interno_fuente', critico: false },
        { entidad: 'Vehículo', descripcion: 'En Maestros > Vehículos. Tiene que estar activo.', ruta: '/ayuda_gestion_vehiculos', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Documentaciones". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar',  detalle: 'Quienes pueden modificar documentaciones. El resto no ve el botón Nuevo y tiene Editar y Eliminar en gris, pero puede buscar y descargar.' },
            { icono: 'eye',  titulo: 'Qué documentos se ven',  detalle: 'Quienes pueden ver los documentos no visibles ven también los vencidos. El resto ve solo los que tienen tildada la casilla Visible y todavía no vencieron.' },
            { icono: 'list', titulo: 'En qué orden aparecen',  detalle: 'Agrupados por tipo, los últimos que se cargaron primero, de a 10 por página.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'documentaciones', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para cargar un documento:',
    pasos: [
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear", con la casilla Visible tildada.' },
        { titulo: 'Elegí el Tipo Documento',
          detalle: 'Hacelo primero, porque cambia los campos que siguen.',
          resultado: 'Con USUARIO, por ejemplo, aparecen Documento, Usuario y Método de Ensayo.' },
        { titulo: 'Completá el título',
          detalle: 'Hasta 25 caracteres. Poné uno que se entienda solo, por ejemplo "VTV 2026".',
          resultado: 'Es el nombre con el que se ve en el resto del sistema.' },
        { titulo: 'Elegí a quién pertenece',
          detalle: 'El usuario, el equipo, la fuente o el vehículo, según el tipo.',
          resultado: 'Si ya había un documento igual, aparece la alerta «El registro ingresado existe.», con los botones Cancelar e Ignorar.' },
        { titulo: 'Poné la fecha de caducidad',
          detalle: 'Es obligatoria en todos los tipos. De ella dependen los avisos de vencimiento.',
          resultado: 'La fecha queda como día-mes-año.' },
        { titulo: 'Subí el archivo',
          detalle: 'Elegilo y esperá a que termine la barra de progreso.',
          resultado: 'Aparece el botón PDF o la imagen. Mientras sube, Guardar está en gris.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Nuevo registro creado con éxito» y el documento se suma a la lista.' },
    ],

    secciones_destacadas: [
        { titulo: 'Qué tipo elegir y dónde se ve después',
          html: '<ul>' +
              '<li><strong>INSTITUCIONAL</strong>: aparece en el menú lateral, en INSTITUCIONALES. Lo ven todos los usuarios, aunque esté vencido o tenga destildada la casilla Visible.</li>' +
              '<li><strong>OT</strong>: se ofrece como documentación complementaria en la tarjeta Vehículos | Doc. de cada OT.</li>' +
              '<li><strong>PROCEDIMIENTO GENERAL</strong>: se ofrece en los informes de su método cuando la OT no tiene un procedimiento propio para ese método.</li>' +
              '<li><strong>USUARIO</strong>: es de una persona. Se ve en la tarjeta Operadores de la OT, al tocar su nombre.</li>' +
              '<li><strong>EQUIPO</strong>: es de un interno, o sea, de una unidad concreta y no del equipo en general. Se ve al consultar ese interno por QR.</li>' +
              '<li><strong>FUENTE</strong>: es de un interno de fuente. Se ve al consultar por QR el equipo que la tiene.</li>' +
              '<li><strong>VEHICULO</strong>: es de un vehículo. Se ve en la tarjeta Vehículos | Doc. de la OT, al tocar su fila.</li>' +
              '</ul>' },
    ],

    titulos: { bloques: 'Los filtros, los campos y las columnas' },
    bloques: [
        { titulo: 'Filtros del listado', icono: 'search', descripcion: 'Se pueden combinar.',
          campos: [
              { nombre: 'Tipo', detalle: 'La lista que dice TODOS. Filtra apenas elegís.' },
              { nombre: 'Buscar...', detalle: 'Busca en título, descripción, método, persona, número interno y número de serie de la fuente. Hay que tocar la lupa: con Enter no busca.' },
              { nombre: 'Documentación vencida', detalle: 'Deja solo los documentos que ya vencieron. Filtra apenas la tildás.' },
          ] },
        { titulo: 'En todos los documentos', icono: 'file-text-o', descripcion: 'Aparecen siempre en la ventana.',
          campos: [
              { nombre: 'Visible', detalle: 'Viene tildada. Si la destildás, en esta pantalla lo ven solo quienes pueden ver los documentos no visibles.' },
              { nombre: 'Tipo Documento', obligatorio: true, detalle: 'Define los demás campos.' },
              { nombre: 'Título', obligatorio: true, detalle: 'Hasta 25 caracteres.' },
              { nombre: 'Descripción', detalle: 'Hasta 50 caracteres.' },
              { nombre: 'Fecha caducidad', obligatorio: true, detalle: 'El día en que vence.' },
              { nombre: 'Archivo', obligatorio: true, detalle: 'Un pdf, jpg o bmp de hasta 20 MB.' },
          ] },
        { titulo: 'Solo con USUARIO', icono: 'user', descripcion: 'Los documentos de una persona.',
          campos: [
              { nombre: 'Usuario', obligatorio: true, detalle: 'La persona a la que pertenece.' },
              { nombre: 'Documento', detalle: 'Qué clase de documento es. En la pantalla tiene asterisco, pero el sistema no controla que lo elijas. Completalo siempre: sin ese dato no avisa cuando está por vencer.' },
              { nombre: 'Método de Ensayo', detalle: 'Elegilo solo si el documento vale para un método. En ese caso, la OT lo muestra si alguno de sus servicios es de ese método.' },
          ] },
        { titulo: 'Solo con EQUIPO', icono: 'wrench', descripcion: 'El documento queda asociado al interno.',
          campos: [
              { nombre: 'Equipo', detalle: 'Se elige por número interno y aparecen solo los activos. Completalo siempre: tiene asterisco, pero el sistema no avisa si falta.' },
              { nombre: 'Tipo Equipamiento', detalle: 'Se completa solo.' },
              { nombre: 'Usuario asociado', detalle: 'La persona que tiene ese equipo. El documento se suma a los de esa persona en la OT.' },
              { nombre: 'Certificado de verificación', detalle: 'Tildala si el archivo es el certificado de verificación del equipo.' },
          ] },
        { titulo: 'Solo con FUENTE, VEHICULO o PROCEDIMIENTO GENERAL', icono: 'link', descripcion: 'Elegí siempre el dato: el sistema no avisa si falta.',
          campos: [
              { nombre: 'Fuente', detalle: 'Se elige por número de serie.' },
              { nombre: 'Vehículo', detalle: 'Se elige por número interno. Aparecen solo los activos.' },
              { nombre: 'Método de Ensayo', detalle: 'En un procedimiento general, es lo que hace que aparezca en los informes de ese método.' },
          ] },
        { titulo: 'Columnas de la tabla', icono: 'table', descripcion: 'Las que conviene saber leer.',
          campos: [
              { nombre: 'Método', detalle: 'El método del documento. Si es de un equipo, muestra todos los métodos del equipo.' },
              { nombre: 'INT. Nº', detalle: 'El número interno del equipo o del vehículo, o el número de serie de la fuente.' },
              { nombre: 'Baja Equipo', detalle: 'La fecha en que se dio de baja el interno. Si el interno no está activo, la fila se ve en rojo.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'documentaciones', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',     icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para cargar un documento.' },
        { label: 'Buscar',    icono: 'search',      estilo: '',     descripcion: 'Aplica el texto que escribiste.' },
        { label: 'Descargar', icono: '',            estilo: '',     descripcion: 'Baja en un ZIP los documentos tildados, ordenados en carpetas por tipo. Está en gris hasta que tildes alguno.' },
        { label: 'Editar',    icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos y el archivo.' },
        { label: 'Eliminar',  icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el documento.' },
        { label: 'PDF',       icono: 'file-pdf-o',  estilo: 'gris', descripcion: 'Dentro de la ventana, solo con el ícono. Abre el archivo en una pestaña nueva.' },
        { label: 'Ignorar',   icono: '',            estilo: '',     descripcion: 'En la alerta de documento repetido. Sigue con la carga.' },
        { label: 'Guardar',   icono: '',            estilo: '',     descripcion: 'Guarda el documento. Está en gris mientras sube el archivo.' },
        { label: 'Cancelar',  icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar. En la alerta de documento repetido, vacía los datos que cargaste.' },
    ],

    errores: [
        { mensaje: 'El registro ingresado existe.',
          causa: 'Ya hay un documento con el mismo tipo y título para esa persona, equipo, fuente o vehículo. Si estás editando, puede ser el mismo que tenés abierto.',
          solucion: 'Si es una renovación, tocá Cancelar y editá el que ya existe. Si querés tener los dos, tocá Ignorar.' },
        { mensaje: 'No hay archivo seleccionado',
          causa: 'Tocaste Guardar sin subir el archivo.',
          solucion: 'Elegí el archivo y esperá a que termine de subir.' },
        { mensaje: 'El tipo de archivo no es aceptado',
          causa: 'El archivo no es pdf, jpg ni bmp.',
          solucion: 'Guardalo como pdf y volvé a elegirlo.' },
        { mensaje: 'Archivo demasiado grande. (Max 20 MB)',
          causa: 'El archivo pesa más de 20 MB.',
          solucion: 'Achicalo o dividilo en dos documentos.' },
        { mensaje: 'El campo fecha caducidad es obligatorio.',
          causa: 'Falta la fecha de vencimiento.',
          solucion: 'Completala. La piden todos los tipos de esta pantalla.' },
        { mensaje: 'El botón Guardar quedó en gris',
          causa: 'El archivo todavía está subiendo o fue rechazado.',
          solucion: 'Esperá a que termine la barra o elegí un archivo válido.' },
        { mensaje: 'Toqué Descargar y no bajó nada',
          causa: 'El sistema no pudo armar el ZIP, por ejemplo porque no encontró los archivos. En ese caso no muestra ningún aviso.',
          solucion: 'Abrí uno de los documentos con Editar y fijate si el archivo se ve. Si no se ve, volvé a subirlo.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'Suele pasar cuando el documento está asignado a una OT.',
          solucion: 'Quitalo primero de la OT y volvé a intentar.' },
    ],

    calculos: [
        { que: 'Avisos de vencimiento', como: 'el sistema avisa unos días antes de la fecha de caducidad. Los días se definen en Notificaciones > Alarmas y las personas que reciben el aviso, en Asignar Alarmas. No hay avisos para los documentos de tipo OT.' },
        { que: 'Vehículos que no están activos', como: 'sus documentos no aparecen al abrir el listado ni generan avisos.' },
    ],

    edicion: {
        texto: 'Para renovar un documento, tocá Editar, subí el archivo nuevo, cambiá la fecha de caducidad y guardá. El aviso dice «Nuevo registro creado con éxito», pero se actualiza el mismo documento.',
        callouts: [
            { tipo: 'warning', titulo: 'No cambies el Tipo Documento al editar',
              contenido: 'Puede dar error o dejar el documento asociado a quien no corresponde. Si te equivocaste de tipo, <strong>eliminalo y cargalo de nuevo</strong>.' },
            { tipo: 'info', titulo: 'Si cerrás con Cancelar',
              contenido: 'La fila puede seguir mostrando lo que escribiste, pero <strong>no se guardó</strong>. Recargá la pantalla para ver los datos reales.' },
        ],
    },

    impacto: [
        { modulo: 'OT, informes y consulta por QR', efecto: 'El documento aparece donde corresponde según su tipo.', reversible: true },
        { modulo: 'Menú INSTITUCIONALES', efecto: 'Si es de tipo INSTITUCIONAL, se suma al menú de todos los usuarios al recargar la pantalla.', reversible: true },
        { modulo: 'Reemplazar el archivo', efecto: 'Se ve el archivo nuevo. El anterior ya no se puede abrir desde la pantalla: descargalo antes si querés conservarlo.', reversible: false },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y se borran el documento y sus notificaciones. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Documentaciones',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No veo Nuevo, y Editar y Eliminar están en gris',
          causa: 'Tu usuario puede consultar documentos pero no modificarlos.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Tildo Documentación vencida y la lista queda vacía',
          causa: 'No hay documentos vencidos o tu usuario ve solo los vigentes.',
          solucion: 'Si tenés que controlar vencidos, pedile a quien administra los accesos que te habilite a ver los documentos no visibles.' },
        { mensaje: 'Un documento que cargué no aparece',
          causa: 'Puede estar vencido, tener destildada la casilla Visible o ser de un vehículo que no está activo.',
          solucion: 'Revisá los filtros y pedile a alguien que vea todos los documentos que lo busque.' },
        { mensaje: 'El equipo o el vehículo no está en la lista',
          causa: 'No está activo o todavía no se cargó.',
          solucion: 'Revisalo en Maestros > Interno Equipos o en Maestros > Vehículos.' },
    ],

    faq: [
        { p: 'Se renovó un documento, ¿cargo uno nuevo o edito el anterior?',
          r: 'Editá el anterior: subí el archivo nuevo y cambiá la fecha. Así no queda uno vencido en la lista.' },
        { p: '¿Puedo descargar juntos documentos de varias páginas de la lista?',
          r: 'Sí, si los tildás de a uno: la selección se mantiene al cambiar de página. La casilla del encabezado, en cambio, deja elegidos solo los de la página que estás viendo.' },
        { p: '¿Por qué no llegó el aviso de que un documento vencía?',
          r: 'Revisá la fecha de caducidad y, si es de una persona, que tenga elegido el campo Documento. También puede estar desactivada la alarma en Notificaciones > Alarmas.' },
        { p: '¿Dónde cargo un procedimiento propio de una OT?',
          r: 'No es en esta pantalla. Se carga desde el tablero de la OT, en la tarjeta Procedimientos.' },
    ],

    relacionados: [
        { titulo: 'Gestionar vehículos',                                  ruta: '/ayuda_gestion_vehiculos' },
        { titulo: 'Asignar vehículos y documentación complementaria',     ruta: '/asignar_vehiculos', permiso: 'enod' },
        { titulo: 'Visualizar vehículos y documentación complementaria',  ruta: '/visualizar_vehiculos' },
        { titulo: 'Asignar procedimientos a la OT',                       ruta: '/asignar_procedimientos' },
        { titulo: 'Gestionar equipos',                                    ruta: '/ayuda_gestion_equipos' },
        { titulo: 'Gestionar internos de equipos',                        ruta: '/ayuda_gestion_interno_equipos' },
        { titulo: 'Cómo llega un equipo a un informe',                    ruta: '/ayuda_equipo_en_informe' },
        { titulo: 'Volver al índice de ayuda',                            ruta: '/ayuda_general' },
    ],
};
