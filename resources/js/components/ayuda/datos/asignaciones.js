export default {
    hero: {
        titulo: 'Asignar a la Orden de Trabajo',
        descripcion:
            'Definí quiénes y qué intervienen en la OT: operadores, soldadores y usuarios del cliente, vehículos con su documentación y procedimientos. ' +
            'Cada una es una tarjeta del tablero de la OT y varias de estas listas se ofrecen después al cargar informes y partes.',
    },

    variantes: [
        { id: 'operador',       label: 'Operadores',     hero: { titulo: 'Asignar operadores y ayudantes a la OT', descripcion: 'Cargá quiénes ejecutan los ensayos y quiénes ayudan. Los operadores y ayudantes de la OT se ofrecen después al cargar informes y partes.' } },
        { id: 'soldador',       label: 'Soldadores',     hero: { titulo: 'Asignar soldadores y usuarios cliente',   descripcion: 'Indicá qué soldadores del cliente se ofrecen al cargar los informes de la OT y qué usuarios del cliente pueden ver esta OT cuando entran con su usuario.' } },
        { id: 'vehiculo',       label: 'Vehículos',      hero: { titulo: 'Asignar vehículos y documentación',         descripcion: 'Vinculá a la OT los vehículos que intervienen y las documentaciones complementarias. Al tocar un vehículo asignado ves sus propios documentos.' } },
        { id: 'procedimiento',  label: 'Procedimientos', hero: { titulo: 'Asignar procedimientos a la OT',            descripcion: 'Cargá los procedimientos propios de Enod, con su archivo, y los datos de los procedimientos del cliente: EPS / WPS, PQR y Procedimiento de reparación.' } },
    ],

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'clipboard',
    },

    /* ---------------- CÓMO ENTRAR ---------------- */
    acceso: {
        operador: {
            texto: 'Estas pantallas no están en el menú lateral: se abren desde el tablero principal, con una OT elegida.',
            items: [
                { icono: 'clipboard',  titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Operadores.' },
                { icono: 'lock',       titulo: 'Quién puede entrar', detalle: 'La tarjeta Operadores se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
                { icono: 'edit',       titulo: 'Quién puede modificar', detalle: 'Los selectores y el botón Actualizar solo los ve quien puede modificar los operadores de la OT. Los demás ven la pantalla como consulta.' },
                { icono: 'list-alt',   titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
            ],
        },
        soldador: {
            texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida.',
            items: [
                { icono: 'clipboard',  titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Cuños | Usuarios.' },
                { icono: 'lock',       titulo: 'Quién puede entrar', detalle: 'La tarjeta Cuños | Usuarios se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
                { icono: 'edit',       titulo: 'Quién puede modificar', detalle: 'Los selectores y el botón Actualizar solo los ve quien puede modificar los soldadores de la OT. Los demás ven las dos tablas como consulta.' },
                { icono: 'list-alt',   titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
            ],
        },
        vehiculo: {
            texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida.',
            items: [
                { icono: 'clipboard',  titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Vehículos | Doc.' },
                { icono: 'lock',       titulo: 'Quién puede entrar', detalle: 'La tarjeta Vehículos | Doc. se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
                { icono: 'edit',       titulo: 'Quién puede modificar', detalle: 'Los selectores y el botón Actualizar solo los ve quien puede modificar la documentación de la OT. Los demás ven la pantalla como consulta.' },
                { icono: 'list-alt',   titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
            ],
        },
        procedimiento: {
            texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida.',
            items: [
                { icono: 'clipboard',  titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Procedimientos.' },
                { icono: 'lock',       titulo: 'Quién puede entrar', detalle: 'La tarjeta Procedimientos se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
                { icono: 'edit',       titulo: 'Quién puede modificar', detalle: 'El botón Nuevo, el formulario Procedimientos clientes, el botón Actualizar y los botones Editar y Eliminar de la tabla solo funcionan para quien puede modificar los procedimientos de la OT. Los demás ven la pantalla como consulta.' },
                { icono: 'list-alt',   titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
            ],
        },
    },

    /* ---------------- PASO A PASO ---------------- */
    pasos: {
        operador: [
            { titulo: 'Entrá a Operadores de la OT',
              detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Operadores.',
              resultado: 'Se abre la pantalla Operadores con el título de la OT y la cantidad de personas cargadas.' },
            { titulo: 'Elegí a la persona',
              detalle: 'En la lista Operador (o en la lista Ayudante, si va como ayudante) elegí a la persona y tocá el botón +.',
              resultado: 'La persona pasa a la tabla "Operadores asignados a la orden de trabajo" o a la de ayudantes. Si ya estaba cargada en alguna de las dos, aparece el aviso "El operador / ayudante existe en la OT".' },
            { titulo: 'Quitá a quien ya no corresponda',
              detalle: 'Tocá el ícono − al lado de su nombre.',
              resultado: 'La fila desaparece de la tabla, pero todavía no se grabó.' },
            { titulo: 'Revisá la documentación (opcional)',
              detalle: 'Tocá el nombre de una persona asignada.',
              resultado: 'Abajo, en la tabla Documentación, aparecen los documentos de esa persona y los de los equipos que tiene asociados. El botón PDF abre cada uno.' },
            { titulo: 'Grabá con Actualizar',
              detalle: 'Tocá el botón "Actualizar".',
              resultado: 'Aparece el aviso "Operarios actualizados con éxito" y los cambios quedan guardados en la OT.' },
        ],
        soldador: [
            { titulo: 'Entrá a Cuños | Usuarios de la OT',
              detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Cuños | Usuarios.',
              resultado: 'Se abre la pantalla con el cuadro CUÑOS | USUARIOS y, abajo, las listas y las tablas de asignados.' },
            { titulo: 'Sumá soldadores',
              detalle: 'En la lista Soldadores elegí uno (ves el nombre y el código) y tocá el botón +.',
              resultado: 'El soldador pasa a la tabla "Soldadores Asignados Orden de Trabajo". Si ya estaba, aparece el aviso "El soldador existe en la OT".' },
            { titulo: 'Sumá usuarios del cliente',
              detalle: 'En la lista Usuarios Cliente elegí uno y tocá el botón +.',
              resultado: 'El usuario pasa a la tabla "Usuarios del Cliente Asignados Orden de Trabajo". Si ya estaba, aparece el aviso "El Usuario existe en la OT".' },
            { titulo: 'Quitá a quien no corresponda',
              detalle: 'Tocá el ícono − al lado de la fila.',
              resultado: 'La fila desaparece de la tabla, pero todavía no se grabó.' },
            { titulo: 'Grabá con Actualizar',
              detalle: 'Tocá el botón "Actualizar".',
              resultado: 'Aparece el aviso "Soldadores/Usuarios actualizados con éxito". Se graban soldadores y usuarios juntos.' },
        ],
        vehiculo: [
            { titulo: 'Entrá a Vehículos | Doc. de la OT',
              detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Vehículos | Doc.',
              resultado: 'Se abre la pantalla con el cuadro VEHÍCULO | DOC. y, abajo, las listas y las tablas de asignados.' },
            { titulo: 'Sumá los vehículos',
              detalle: 'En la lista Vehículos elegí uno (ves el número interno, la marca y la patente) y tocá el botón +.',
              resultado: 'El vehículo pasa a la tabla "Vehículos asignados a la orden de trabajo". Si ya estaba, aparece el aviso "El Vehículo existe en la OT".' },
            { titulo: 'Mirá los documentos de un vehículo (opcional)',
              detalle: 'Tocá la fila del vehículo en la tabla de asignados.',
              resultado: 'Abajo, en "Documentaciones del vehículo", aparecen sus documentos (por ejemplo VTV o seguro). Se abren con el ícono de la última columna.' },
            { titulo: 'Sumá documentación complementaria',
              detalle: 'En la lista Documentaciones elegí una (ves el título y la descripción) y tocá el botón +.',
              resultado: 'La documentación pasa a la tabla "Documentaciones asignadas a la orden de trabajo". Si ya estaba, aparece el aviso "El Documento existe en la OT".' },
            { titulo: 'Quitá lo que no corresponda',
              detalle: 'Tocá el ícono − al lado de la fila del vehículo o de la documentación.',
              resultado: 'La fila desaparece de la tabla, pero todavía no se grabó.' },
            { titulo: 'Grabá con Actualizar',
              detalle: 'Tocá el botón "Actualizar".',
              resultado: 'Aparece el aviso "Documentación OT actualizada con éxito". Se graban vehículos y documentaciones juntos.' },
        ],
        procedimiento: [
            { titulo: 'Entrá a Procedimientos de la OT',
              detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Procedimientos.',
              resultado: 'Se abre la pantalla con la tabla "Procedimientos Enod" y, si tu usuario puede modificar, el formulario "Procedimientos clientes".' },
            { titulo: 'Cargá un procedimiento Enod (si corresponde)',
              detalle: 'Tocá "Nuevo", completá el formulario y adjuntá el archivo. Se guarda desde ese formulario.',
              resultado: 'El procedimiento aparece en la tabla Procedimientos Enod, donde después se puede abrir con PDF, editar o eliminar.' },
            { titulo: 'Cargá los datos del cliente',
              detalle: 'En "Procedimientos clientes" elegí el Tipo Sol., revisá la Obra N°, completá EPS / WPS, PQR y Proc. Reparación y tocá el botón +.',
              resultado: 'La fila pasa a la tabla que aparece debajo. Si falta algún dato, el + no hace nada y no muestra ningún aviso.' },
            { titulo: 'Corregí o quitá filas',
              detalle: 'Tocá una fila para editar EPS, PQR o Proc. Reparación directamente en la tabla, o tocá el ícono − para quitarla.',
              resultado: 'Los cambios quedan en la pantalla, pero todavía no se grabaron.' },
            { titulo: 'Grabá con Actualizar',
              detalle: 'Tocá el botón "Actualizar".',
              resultado: 'Aparece el aviso "Los tipos soldaduras fueron acualizados con éxito" (así figura en la pantalla) y la tabla del cliente queda guardada.' },
        ],
    },

    /* ---------------- ACCIONES ---------------- */
    acciones: {
        operador: [
            { icono: 'plus-circle',  titulo: 'Agregar un operador',   detalle: 'Elegís uno en la lista Operador y tocás +.' },
            { icono: 'plus-circle',  titulo: 'Agregar un ayudante',   detalle: 'Elegís uno en la lista Ayudante y tocás +. Es la misma lista de personas, cargadas como ayudantes.' },
            { icono: 'minus-circle', titulo: 'Quitar un asignado',    detalle: 'Tocás el − al lado del nombre.' },
            { icono: 'file-text-o',  titulo: 'Ver la documentación de una persona', detalle: 'Tocás su nombre en cualquiera de las dos tablas y abajo aparece su Documentación.' },
            { icono: 'save',         titulo: 'Confirmar los cambios', detalle: 'El botón "Actualizar" graba. Hasta entonces los cambios solo están en la pantalla.' },
        ],
        soldador: [
            { icono: 'plus-circle',  titulo: 'Agregar un soldador',        detalle: 'Solo aparecen los soldadores cargados para el cliente de la OT.' },
            { icono: 'plus-circle',  titulo: 'Agregar un usuario cliente', detalle: 'Solo aparecen los usuarios de ese cliente. Cuando entra con su usuario, el cliente ve en su tablero las OT donde está asignado.' },
            { icono: 'minus-circle', titulo: 'Quitar uno asignado',        detalle: 'Tocás el − al lado de la fila.' },
            { icono: 'save',         titulo: 'Confirmar los cambios',      detalle: 'El botón "Actualizar" graba soldadores y usuarios juntos.' },
        ],
        vehiculo: [
            { icono: 'plus-circle',  titulo: 'Agregar un vehículo',            detalle: 'Lo elegís de la lista de vehículos y tocás +.' },
            { icono: 'file-text',    titulo: 'Ver la documentación de un vehículo', detalle: 'Tocás el vehículo en la tabla de asignados y abajo aparecen sus documentos (por ejemplo VTV o seguro).' },
            { icono: 'plus-circle',  titulo: 'Agregar documentación complementaria', detalle: 'La elegís en la lista Documentaciones y tocás +.' },
            { icono: 'save',         titulo: 'Actualizar',                     detalle: 'Graba vehículos y documentaciones juntos.' },
        ],
        procedimiento: [
            { icono: 'plus',         titulo: 'Crear un procedimiento Enod (Nuevo)',  detalle: 'Abre un formulario para cargar un procedimiento propio con su archivo. Se guarda desde ese formulario, no con Actualizar.' },
            { icono: 'edit',         titulo: 'Editar o eliminar un procedimiento Enod', detalle: 'Con los botones de la fila de la tabla Procedimientos Enod.' },
            { icono: 'plus-circle',  titulo: 'Cargar un procedimiento del cliente',  detalle: 'En la caja Procedimientos clientes: Tipo Sol., Obra, EPS / WPS, PQR y Proc. Reparación, y +.' },
            { icono: 'minus-circle', titulo: 'Quitar un procedimiento del cliente',  detalle: 'Tocás el − en la fila.' },
            { icono: 'save',         titulo: 'Actualizar',                            detalle: 'Graba la tabla de procedimientos del cliente.' },
        ],
    },

    /* ---------------- ANTES DE EMPEZAR ---------------- */
    dependencias: {
        operador: [
            { entidad: 'Usuarios internos', descripcion: 'Las listas Operador y Ayudante ofrecen los usuarios de Enod habilitados. Si falta alguien, hay que darlo de alta o habilitarlo.', ruta: '/gestionar_usuarios', critico: true },
        ],
        soldador: [
            { entidad: 'Soldadores del cliente', descripcion: 'La lista muestra los soldadores cargados para el cliente de la OT.', ruta: '/ayuda_gestion_soldadores', critico: true },
            { entidad: 'Usuarios del cliente', descripcion: 'La lista muestra los usuarios dados de alta como usuarios de ese cliente.', ruta: '/gestionar_usuarios', critico: true },
        ],
        vehiculo: [
            { entidad: 'Vehículos', descripcion: 'La lista Vehículos sale del maestro de vehículos. La documentación de cada vehículo se carga ahí.', ruta: '/ayuda_gestion_vehiculos', critico: true },
            { entidad: 'Documentaciones de tipo OT', descripcion: 'La lista Documentaciones ofrece las documentaciones cargadas con tipo OT.', ruta: '/ayuda_gestion_documentaciones', critico: false },
        ],
        procedimiento: [
            { entidad: 'Tipos de soldadura', descripcion: 'La lista Tipo Sol. se completa con los tipos de soldadura cargados en el sistema.', critico: false },
        ],
    },

    /* ---------------- BLOQUES (lo que se ve en pantalla) ---------------- */
    titulos: { bloques: 'Lo que ves y cargás en la pantalla' },

    bloques: {
        operador: [
            { titulo: 'Operador',  icono: 'user',     descripcion: 'Lista de usuarios internos. Elegís uno y tocás +.',
              campos: [{ nombre: 'Operador (lista)', obligatorio: false, detalle: 'Usuarios de Enod habilitados.' },
                       { nombre: '+ (agregar)',     obligatorio: false, detalle: 'Lo suma a "Operadores asignados a la orden de trabajo".' }] },
            { titulo: 'Ayudante',  icono: 'user-plus', descripcion: 'Misma lista de personas; quedan cargadas como ayudantes.',
              campos: [{ nombre: 'Ayudante (lista)', obligatorio: false, detalle: 'Los mismos usuarios de Enod.' },
                       { nombre: '+ (agregar)',      obligatorio: false, detalle: 'Lo suma a "Ayudantes asignados a la orden de trabajo".' }] },
            { titulo: 'Operadores asignados a la orden de trabajo', icono: 'list', descripcion: 'Tabla con los operadores ya cargados. Tocá un nombre para ver su documentación.',
              campos: [{ nombre: 'Nombre', obligatorio: false, detalle: 'Nombre del usuario.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'Lo saca de la tabla; se graba al tocar Actualizar.' }] },
            { titulo: 'Ayudantes asignados a la orden de trabajo', icono: 'list', descripcion: 'Tabla con los ayudantes ya cargados. También se puede tocar un nombre.',
              campos: [{ nombre: 'Nombre', obligatorio: false, detalle: 'Nombre del usuario.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'Lo saca de la tabla; se graba al tocar Actualizar.' }] },
            { titulo: 'Documentación', icono: 'file-text-o', descripcion: 'Aparece al tocar el nombre de una persona asignada. Incluye la documentación de la persona y la de los equipos que tiene asociados.',
              campos: [{ nombre: 'Título', obligatorio: false, detalle: 'Nombre del documento.' },
                       { nombre: 'Descripción', obligatorio: false, detalle: 'Detalle breve.' },
                       { nombre: 'PDF', obligatorio: false, detalle: 'Botón que abre el documento en una pestaña nueva.' }] },
        ],
        soldador: [
            { titulo: 'Soldadores', icono: 'fire', descripcion: 'Lista de los soldadores del cliente de la OT. En cada opción ves el nombre y el código.',
              campos: [{ nombre: 'Soldadores (lista)', obligatorio: false, detalle: 'Soldadores cargados para el cliente de la OT. Si está vacía, hay que cargarlos para ese cliente.' },
                       { nombre: '+ (agregar)', obligatorio: false, detalle: 'Lo suma a la tabla de soldadores asignados.' }] },
            { titulo: 'Soldadores Asignados Orden de Trabajo', icono: 'list', descripcion: 'Tabla con los soldadores ya cargados. Se ofrecen después al cargar informes.',
              campos: [{ nombre: 'CODIGO', obligatorio: false, detalle: 'Código del soldador.' },
                       { nombre: 'NOMBRE', obligatorio: false, detalle: 'Nombre del soldador.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'Lo saca de la tabla; se graba al tocar Actualizar.' }] },
            { titulo: 'Usuarios Cliente', icono: 'users', descripcion: 'Lista de los usuarios del cliente de la OT.',
              campos: [{ nombre: 'Usuarios Cliente (lista)', obligatorio: false, detalle: 'Usuarios dados de alta para ese cliente.' },
                       { nombre: '+ (agregar)', obligatorio: false, detalle: 'Lo suma a la tabla de usuarios asignados.' }] },
            { titulo: 'Usuarios del Cliente Asignados Orden de Trabajo', icono: 'list', descripcion: 'Quiénes del lado del cliente ven esta OT al entrar con su usuario.',
              campos: [{ nombre: 'NOMBRE', obligatorio: false, detalle: 'Nombre del usuario.' },
                       { nombre: 'EMAIL', obligatorio: false, detalle: 'Correo del usuario.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'Lo saca de la tabla; se graba al tocar Actualizar.' }] },
        ],
        vehiculo: [
            { titulo: 'Vehículos', icono: 'truck', descripcion: 'Lista de vehículos. Cada opción muestra el número interno y debajo la marca y la patente.',
              campos: [{ nombre: 'Vehículos (lista)', obligatorio: false, detalle: 'Vehículos del maestro de vehículos.' },
                       { nombre: '+ (agregar)', obligatorio: false, detalle: 'Lo suma a la tabla de vehículos asignados.' }] },
            { titulo: 'Vehículos asignados a la orden de trabajo', icono: 'list', descripcion: 'Tabla con los vehículos ya cargados. Tocá una fila para ver los documentos de ese vehículo.',
              campos: [{ nombre: 'N° INT.', obligatorio: false, detalle: 'Número interno del vehículo.' },
                       { nombre: 'Marca', obligatorio: false, detalle: '' },
                       { nombre: 'Modelo', obligatorio: false, detalle: '' },
                       { nombre: 'Patente', obligatorio: false, detalle: '' },
                       { nombre: 'Tipo', obligatorio: false, detalle: 'Camioneta, furgón, etc.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'Lo saca de la tabla; se graba al tocar Actualizar.' }] },
            { titulo: 'Documentaciones del vehículo', icono: 'file-text-o', descripcion: 'Aparece al tocar un vehículo de la tabla anterior. Son los documentos del vehículo en el maestro (VTV, seguro, etc.).',
              campos: [{ nombre: 'TÍTULO', obligatorio: false, detalle: 'Nombre del documento.' },
                       { nombre: 'DESCRIPCIÓN', obligatorio: false, detalle: 'Detalle breve.' },
                       { nombre: 'Archivo', obligatorio: false, detalle: 'Ícono que abre el archivo en una pestaña nueva.' }] },
            { titulo: 'Documentaciones', icono: 'folder-o', descripcion: 'Lista de documentaciones de tipo OT para sumar a la orden de trabajo.',
              campos: [{ nombre: 'Documentaciones (lista)', obligatorio: false, detalle: 'Cada opción muestra el título y debajo la descripción.' },
                       { nombre: '+ (agregar)', obligatorio: false, detalle: 'La suma a la tabla de documentaciones asignadas.' }] },
            { titulo: 'Documentaciones asignadas a la orden de trabajo', icono: 'list', descripcion: 'Las documentaciones complementarias que sumaste a la OT.',
              campos: [{ nombre: 'Título', obligatorio: false, detalle: '' },
                       { nombre: 'Descripción', obligatorio: false, detalle: '' },
                       { nombre: 'Archivo', obligatorio: false, detalle: 'Ícono que abre el archivo en una pestaña nueva.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'La saca de la tabla; se graba al tocar Actualizar.' }] },
        ],
        procedimiento: [
            { titulo: 'Procedimientos Enod', icono: 'book', descripcion: 'Tabla de los procedimientos propios cargados para esta OT. Se cargan con el botón "Nuevo" y tiene paginado.',
              campos: [{ nombre: 'Tipo', obligatorio: false, detalle: 'Tipo de documento.' },
                       { nombre: 'Título', obligatorio: false, detalle: '' },
                       { nombre: 'Descripción', obligatorio: false, detalle: '' },
                       { nombre: 'Método', obligatorio: false, detalle: 'Método de ensayo: RI, PM, LP, US, etc.' },
                       { nombre: 'PDF / Editar / Eliminar', obligatorio: false, detalle: 'Tres botones por fila. Editar y Eliminar se deshabilitan si tu usuario no puede modificar.' }] },
            { titulo: 'Procedimientos clientes', icono: 'file-text', descripcion: 'Se cargan en esta misma pantalla. Para agregar una fila hay que completar Tipo Sol., Obra, EPS / WPS, PQR y Proc. Reparación; si falta alguno, el + no hace nada.',
              campos: [{ nombre: 'Tipo Sol.', obligatorio: false, detalle: 'Tipo de soldadura. En cada opción ves el código y la descripción.' },
                       { nombre: 'Obra N°', obligatorio: false, detalle: 'Viene de la OT y no se edita. Si la OT no tiene obra, hay que escribirla.' },
                       { nombre: 'EPS / WPS', obligatorio: true, detalle: 'Especificación de procedimiento del cliente.' },
                       { nombre: 'PQR', obligatorio: true, detalle: 'Registro de calificación del procedimiento.' },
                       { nombre: 'Proc. Reparación', obligatorio: true, detalle: 'Procedimiento que aplica a soldaduras de reparación.' },
                       { nombre: '+ (agregar)', obligatorio: false, detalle: 'Suma la fila a la tabla que aparece debajo.' }] },
            { titulo: 'Tabla de procedimientos del cliente', icono: 'list', descripcion: 'Aparece cuando hay al menos una fila. Tocá una fila para corregir EPS, PQR o Proc. Reparación directamente en la tabla.',
              campos: [{ nombre: 'Tipo Sol. / Obra / EPS / PQR / Proc. Reparación', obligatorio: false, detalle: 'Los datos de cada fila.' },
                       { nombre: '− (quitar)', obligatorio: false, detalle: 'Quita la fila; se graba al tocar Actualizar.' }] },
        ],
    },

    /* ---------------- BOTONES ---------------- */
    botones: {
        operador: [
            { label: '+',          icono: 'plus-circle',  estilo: 'gris', descripcion: 'Suma a la persona elegida a la tabla de operadores o de ayudantes.' },
            { label: '−',          icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita una fila ya asignada.' },
            { label: 'PDF',        icono: 'file-pdf-o',   estilo: 'gris', descripcion: 'En la tabla Documentación, abre el documento en una pestaña nueva.' },
            { label: 'Actualizar', icono: 'save',         estilo: '',     descripcion: 'Graba todos los cambios y avisa con "Operarios actualizados con éxito".' },
        ],
        soldador: [
            { label: '+',          icono: 'plus-circle',  estilo: 'gris', descripcion: 'Agrega el soldador o el usuario elegido.' },
            { label: '−',          icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita una fila asignada.' },
            { label: 'Actualizar', icono: 'save',         estilo: '',     descripcion: 'Graba soldadores y usuarios y avisa con "Soldadores/Usuarios actualizados con éxito".' },
        ],
        vehiculo: [
            { label: '+',          icono: 'plus-circle',  estilo: 'gris', descripcion: 'Agrega el vehículo o la documentación elegida.' },
            { label: '−',          icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita la fila asignada.' },
            { label: 'Actualizar', icono: 'save',         estilo: '',     descripcion: 'Graba vehículos y documentaciones y avisa con "Documentación OT actualizada con éxito".' },
        ],
        procedimiento: [
            { label: 'Nuevo',      icono: 'plus-circle',  estilo: '',     descripcion: 'Abre el formulario para crear un procedimiento Enod con su archivo.' },
            { label: 'PDF',        icono: 'file-pdf-o',   estilo: 'gris', descripcion: 'Abre el archivo del procedimiento Enod en una pestaña nueva.' },
            { label: 'Editar',     icono: 'edit',         estilo: '',     descripcion: 'Modifica un procedimiento Enod.' },
            { label: 'Eliminar',   icono: 'trash',        estilo: 'rojo', descripcion: 'Elimina un procedimiento Enod.' },
            { label: '+',          icono: 'plus-circle',  estilo: 'gris', descripcion: 'Agrega a la tabla el procedimiento del cliente que completaste.' },
            { label: '−',          icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita una fila de procedimientos del cliente.' },
            { label: 'Actualizar', icono: 'save',         estilo: '',     descripcion: 'Graba la tabla de procedimientos del cliente.' },
        ],
    },

    /* ---------------- QUÉ CAMBIA AL GUARDAR ---------------- */
    impacto: {
        operador: [
            { modulo: 'Tablero de las OT', efecto: 'Los usuarios que no pueden ver todas las OT ven solo las OT donde figuran como operador o ayudante. Al sumar o quitar a alguien cambia qué OT ve.', reversible: true },
            { modulo: 'Informes y partes', efecto: 'Los operadores y ayudantes de la OT se ofrecen al cargar informes y partes.', reversible: true },
        ],
        soldador: [
            { modulo: 'Tablero del cliente', efecto: 'Un usuario del cliente ve en su tablero solo las OT donde está asignado. Si lo quitás, deja de ver la OT.', reversible: true },
            { modulo: 'Informes', efecto: 'Los soldadores asignados se ofrecen al cargar soldaduras en los informes de la OT.', reversible: true },
        ],
        vehiculo: [
            { modulo: 'Esta pantalla', efecto: 'Al tocar Actualizar aparece el aviso "Documentación OT actualizada con éxito". Los vehículos y las documentaciones de la OT quedan exactamente como los dejaste en las tablas.', reversible: true },
        ],
        procedimiento: [
            { modulo: 'Informes RI y RD', efecto: 'Los tipos de soldadura y obra cargados en Procedimientos clientes se eligen al cargar informes de radiografía industrial (RI) y radiografía digital (RD), y de ahí se muestran el EPS, el PQR y el Proc. Reparación.', reversible: true },
            { modulo: 'Esta pantalla', efecto: 'Los procedimientos Enod se guardan desde el formulario de "Nuevo" y la tabla de procedimientos del cliente, al tocar Actualizar. Cada uno se puede volver a cargar o corregir después.', reversible: true },
        ],
    },

    /* ---------------- ERRORES ---------------- */
    errores: {
        operador: [
            { mensaje: 'El operador / ayudante existe en la OT',
              causa: 'La persona ya figura en alguna de las dos tablas. No puede estar cargada dos veces, ni como operador y como ayudante a la vez.',
              solucion: 'Quitala con el − de la tabla donde está y volvé a agregarla donde corresponda.' },
            { mensaje: 'No aparece el operador que necesito',
              causa: 'No es un usuario interno de Enod o está deshabilitado.',
              solucion: 'Cargalo o habilitalo desde "Gestionar usuarios".' },
            { mensaje: 'No veo la documentación de una persona',
              causa: 'La documentación aparece al tocar el nombre en la tabla. Si no aparece nada, esa persona no tiene documentos cargados.',
              solucion: 'Tocá el nombre. Si sigue vacía, cargá la documentación en "Gestionar documentaciones".' },
            { mensaje: 'Agregué o quité personas y al volver están como antes',
              causa: 'Los cambios solo quedan guardados al tocar Actualizar.',
              solucion: 'Repetí los cambios y tocá Actualizar antes de salir de la pantalla.' },
        ],
        soldador: [
            { mensaje: 'La lista de soldadores está vacía',
              causa: 'El cliente de la OT no tiene soldadores cargados.',
              solucion: 'Andá a "Gestionar soldadores" y cargá los soldadores de ese cliente.' },
            { mensaje: 'El soldador existe en la OT / El Usuario existe en la OT',
              causa: 'Esa persona ya figura en la tabla.',
              solucion: 'No hace falta agregarla de nuevo. Si querés cambiarla, quitá la fila con el − y elegí otra.' },
            { mensaje: 'No me aparece el usuario cliente',
              causa: 'No está dado de alta como usuario de ese cliente.',
              solucion: 'Cargalo desde "Gestionar usuarios" eligiendo el cliente correspondiente.' },
        ],
        vehiculo: [
            { mensaje: 'El Vehículo existe en la OT / El Documento existe en la OT',
              causa: 'El vehículo o la documentación ya figura en su tabla.',
              solucion: 'No hace falta agregarlo de nuevo.' },
            { mensaje: 'No aparece el vehículo',
              causa: 'No está cargado en el maestro de vehículos.',
              solucion: 'Verificá en "Gestionar vehículos".' },
            { mensaje: 'No veo documentos al asignar un vehículo',
              causa: 'Los documentos del vehículo no se muestran al asignarlo: aparecen al tocar la fila del vehículo en la tabla. Si al tocarla sigue vacía, el vehículo no tiene documentos cargados.',
              solucion: 'Tocá la fila del vehículo. Si sigue vacía, cargá los documentos en "Gestionar documentaciones", con tipo Vehículo.' },
            { mensaje: 'No aparece la documentación que quiero sumar',
              causa: 'La lista Documentaciones solo ofrece las de tipo OT.',
              solucion: 'Cargala en "Gestionar documentaciones" con tipo OT.' },
        ],
        procedimiento: [
            { mensaje: 'Toco + y no se agrega la fila',
              causa: 'Falta completar alguno de los datos: Tipo Sol., Obra, EPS / WPS, PQR o Proc. Reparación. El sistema no muestra ningún aviso.',
              solucion: 'Completá todos los datos y volvé a tocar +. Si la OT no tiene obra cargada, escribí la Obra N°.' },
            { mensaje: 'El tipo soldadura / Obra existe en la ot',
              causa: 'Ya cargaste una fila idéntica: mismo tipo de soldadura, obra, EPS, PQR y procedimiento de reparación.',
              solucion: 'No hace falta repetirla. Si querés corregirla, tocá la fila en la tabla y editá los datos.' },
            { mensaje: 'Cambié los datos del cliente y al volver no están',
              causa: 'La tabla de procedimientos del cliente solo se guarda al tocar Actualizar. Los procedimientos Enod se guardan desde su formulario.',
              solucion: 'Volvé a cargar los datos y tocá Actualizar.' },
            { mensaje: 'No tengo procedimientos Enod cargados',
              causa: 'Todavía no se cargó ninguno para esta OT.',
              solucion: 'Tocá "Nuevo", completá el título (y el método de ensayo, si corresponde) y adjuntá el archivo.' },
        ],
    },

    /* ---------------- SI NO VES UNA OPCIÓN ---------------- */
    no_veo_intro: 'Casi siempre se debe a los accesos de tu usuario o a la OT elegida.',
    no_veo: {
        operador: [
            { mensaje: 'La tarjeta Operadores se ve atenuada y no abre',
              causa: 'Tu usuario no tiene acceso a la sección Operadores de la OT.',
              solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
            { mensaje: 'No veo las listas Operador y Ayudante ni el botón Actualizar',
              causa: 'Tu usuario puede consultar los operadores de la OT pero no modificarlos.',
              solucion: 'Pedile a quien administra los accesos que lo habilite. Mientras tanto, la pantalla funciona como consulta.' },
            { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
              causa: 'Tu usuario no está asignado a esa OT.',
              solucion: 'Pedile a quien administra la OT que te asigne desde la tarjeta Operadores.' },
        ],
        soldador: [
            { mensaje: 'La tarjeta Cuños | Usuarios se ve atenuada y no abre',
              causa: 'Tu usuario no tiene acceso a esa sección de la OT.',
              solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
            { mensaje: 'No veo las listas ni el botón Actualizar',
              causa: 'Tu usuario puede consultar los soldadores y usuarios de la OT pero no modificarlos.',
              solucion: 'Pedile a quien administra los accesos que lo habilite.' },
            { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
              causa: 'Tu usuario no está asignado a esa OT.',
              solucion: 'Pedile a quien administra la OT que te asigne.' },
        ],
        vehiculo: [
            { mensaje: 'La tarjeta Vehículos | Doc. se ve atenuada y no abre',
              causa: 'Tu usuario no tiene acceso a esa sección de la OT.',
              solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
            { mensaje: 'No veo las listas ni el botón Actualizar',
              causa: 'Tu usuario puede consultar los vehículos y la documentación de la OT pero no modificarlos.',
              solucion: 'Pedile a quien administra los accesos que lo habilite.' },
            { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
              causa: 'Tu usuario no está asignado a esa OT.',
              solucion: 'Pedile a quien administra la OT que te asigne.' },
        ],
        procedimiento: [
            { mensaje: 'La tarjeta Procedimientos se ve atenuada y no abre',
              causa: 'Tu usuario no tiene acceso a esa sección de la OT.',
              solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
            { mensaje: 'No veo el botón Nuevo, el formulario Procedimientos clientes ni Actualizar',
              causa: 'Tu usuario puede consultar los procedimientos de la OT pero no modificarlos.',
              solucion: 'Pedile a quien administra los accesos que lo habilite. Editar y Eliminar se ven pero están deshabilitados.' },
            { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
              causa: 'Tu usuario no está asignado a esa OT.',
              solucion: 'Pedile a quien administra la OT que te asigne.' },
        ],
    },

    /* ---------------- PREGUNTAS FRECUENTES ---------------- */
    faq: {
        operador: [
            { p: '¿Puedo cargar a la misma persona como operador y como ayudante?',
              r: 'No. Una persona solo puede figurar una vez en la OT, en una de las dos tablas. Para cambiarla de tabla, quitala con el − y agregala en la otra.' },
            { p: '¿Qué ve alguien que no es operador ni ayudante de la OT?',
              r: 'Si su usuario no puede ver todas las OT, no la ve en el tablero. Por eso asignar a alguien también define qué OT ve.' },
            { p: '¿Los cambios se guardan solos?',
              r: 'No. Agregar y quitar solo cambia lo que ves en pantalla; se graba al tocar Actualizar.' },
        ],
        soldador: [
            { p: '¿Para qué sirve asignar usuarios del cliente?',
              r: 'Cuando el cliente entra con su usuario, ve en su tablero solo las OT donde está asignado. Si lo quitás, deja de ver la OT.' },
            { p: '¿Por qué solo aparecen algunos soldadores o usuarios?',
              r: 'Las listas muestran únicamente los soldadores y los usuarios del cliente de la OT.' },
            { p: '¿Los cambios se guardan solos?',
              r: 'No. Se graban al tocar Actualizar, y se guardan soldadores y usuarios juntos.' },
        ],
        vehiculo: [
            { p: '¿Dónde se cargan los documentos de un vehículo?',
              r: 'En la gestión de documentaciones, con tipo Vehículo. Acá solo se consultan, tocando la fila del vehículo asignado.' },
            { p: '¿Qué diferencia hay entre los documentos del vehículo y las documentaciones de la OT?',
              r: 'Los primeros son propios de cada vehículo (por ejemplo VTV o seguro) y se ven al tocar su fila. Las documentaciones de la OT son archivos complementarios, de tipo OT, que sumás a la orden de trabajo.' },
            { p: '¿Los cambios se guardan solos?',
              r: 'No. Se graban al tocar Actualizar, y se guardan vehículos y documentaciones juntos.' },
        ],
        procedimiento: [
            { p: '¿Cuál es la diferencia entre procedimientos Enod y procedimientos clientes?',
              r: 'Los Enod son archivos propios que se cargan con "Nuevo" y se guardan desde su formulario. Los del cliente son datos (EPS / WPS, PQR y Proc. Reparación) que se cargan en el formulario Procedimientos clientes y se graban con Actualizar.' },
            { p: '¿Por qué no puedo cambiar la Obra N°?',
              r: 'Cuando la OT tiene obra cargada, el campo viene completo y no se edita. Si la OT no tiene obra, tenés que escribirla.' },
            { p: '¿Cómo corrijo una fila ya cargada?',
              r: 'Tocá la fila en la tabla y editá el EPS, el PQR o el Proc. Reparación; después tocá Actualizar. Para cambiar el tipo de soldadura o la obra, quitá la fila y cargala de nuevo.' },
        ],
    },

    /* ---------------- EXTRAS ---------------- */
    secciones_extras: [
        {
            titulo: 'Si tu usuario solo puede consultar',
            html:
                '<p>Si tu usuario no puede modificar esta sección, no ves los selectores ni el botón <strong>Actualizar</strong> y la pantalla queda como consulta. ' +
                'Aunque veas el ícono −, sin Actualizar no se guarda ningún cambio. Cómo se ve en ese caso: ' +
                '<a href="/visualizar_documentacion_operadores">operadores</a>, ' +
                '<a href="/visualizar_procedimientos">procedimientos</a> y ' +
                '<a href="/visualizar_vehiculos">vehículos y documentación</a>.</p>',
        },
    ],

    /* ---------------- DEMO POR VARIANTE ---------------- */
    demo: {
        operador:      'ayuda-demo-asignar-operadores',
        soldador:      'ayuda-demo-asignar-soldadores',
        vehiculo:      'ayuda-demo-asignar-vehiculos',
        procedimiento: 'ayuda-demo-asignar-procedimientos',
    },

    relacionados: [
        { titulo: 'Visualización general de una OT',           ruta: '/visualizar_ot' },
        { titulo: 'Crear una OT',                              ruta: '/crear_ot' },
        { titulo: 'Gestionar usuarios',                        ruta: '/gestionar_usuarios' },
        { titulo: 'Gestionar soldadores',                      ruta: '/ayuda_gestion_soldadores' },
        { titulo: 'Gestionar vehículos',                       ruta: '/ayuda_gestion_vehiculos' },
        { titulo: 'Gestionar documentaciones',                 ruta: '/ayuda_gestion_documentaciones' },
        { titulo: 'Visualizar documentación de operadores',    ruta: '/visualizar_documentacion_operadores' },
        { titulo: 'Volver al índice de ayuda',                 ruta: '/ayuda_general' },
    ],
};
