export default {
    hero: {
        titulo: 'Visualización general de una OT',
        descripcion:
            'Es la pantalla principal del área ENOD. Arriba están las 8 tarjetas de la OT elegida y abajo la tabla con las órdenes de trabajo que tu usuario puede ver. ' +
            'Elegís una OT en la tabla y entrás a cada sección desde su tarjeta.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'clipboard',
    },

    acceso: {
        texto:
            'Entrás desde el menú lateral, en "TABLERO PRINCIPAL". Es la primera opción del menú y la ven todos los usuarios. ' +
            'Lo que cambia según tu usuario es qué OT aparecen en la tabla y a qué tarjetas y botones podés entrar.',
        cliente: {
            texto:
                'Entrás desde el menú lateral, en "TABLERO PRINCIPAL". Con un usuario de cliente la tabla muestra solo las OT en las que estás asignado como usuario del cliente. ' +
                'A qué tarjetas y botones podés entrar depende de los accesos que tenga tu usuario.',
        },
        items: [
            { icono: 'list-alt',  titulo: 'Qué OT ves',              detalle: 'Las OT en las que tu usuario está asignado. Los usuarios que pueden ver todas las OT no tienen esa restricción.' },
            { icono: 'th-large',  titulo: 'A qué secciones entrás',  detalle: 'Cada tarjeta se habilita según los accesos de tu usuario. Las que no tenés se ven atenuadas.' },
            { icono: 'cogs',      titulo: 'Qué acciones podés hacer', detalle: 'Nueva OT, Editar, el link de documentación y Firmar o Cerrar se habilitan según los permisos de tu usuario.' },
        ],
    },

    pasos_intro: 'Para trabajar sobre una OT, seguí este recorrido:',
    pasos: [
        { titulo: 'Abrí el tablero principal',
          detalle: 'Tocá "TABLERO PRINCIPAL" en el menú lateral, o el botón "Ir al tablero de OT" de esta guía.',
          resultado: 'Ves las 8 tarjetas arriba y la tabla de órdenes de trabajo abajo.' },
        { titulo: 'Elegí la OT',
          detalle: 'Tocá su fila en la tabla. Al abrir el tablero ya queda elegida la última OT con la que entraste a una sección o, si es la primera vez, la primera de la lista.',
          resultado: 'La fila queda resaltada, el título de la pantalla muestra el número y el estado de la OT, y las tarjetas pasan a mostrar sus cantidades.' },
        { titulo: 'Si no la ves, buscala',
          detalle: 'Escribí en el buscador y tocá la lupa o Enter. Filtra por número de OT, cliente, proyecto u obra. Si hay más OT que las de una página, pasá de página con los botones de abajo de la tabla.',
          resultado: 'La tabla muestra solo las OT que coinciden con lo que escribiste.' },
        { titulo: 'Entrá a la sección que necesitás',
          detalle: 'Tocá la tarjeta correspondiente: Operadores, Equipos, Procedimientos, Vehículos | Doc., Cuños | Usuarios, Informes, Partes o Certificados.',
          resultado: 'Se abre la pantalla de esa sección, ya filtrada para la OT elegida. Si no hay ninguna OT elegida, el sistema avisa que no tenés OT asignadas.' },
        { titulo: 'Usá los botones de la fila para el resto',
          detalle: 'En la misma fila de la OT tenés los reportes, el link de documentación, Editar, PDF y Firmar o Cerrar.',
          resultado: 'Cada botón actúa sobre esa OT. Firmar y Cerrar piden confirmación antes de cambiar el estado.' },
    ],

    acciones: [
        { icono: 'hand-pointer-o', titulo: 'Elegir una OT',            detalle: 'Tocá una fila de la tabla. Queda resaltada, las tarjetas muestran los datos de esa OT y el título de la pantalla indica su número y estado.' },
        { icono: 'th-large',       titulo: 'Entrar a una sección',      detalle: 'Tocá una tarjeta para abrir esa pantalla para la OT elegida. Una tarjeta atenuada es una sección a la que tu usuario no tiene acceso.' },
        { icono: 'hashtag',        titulo: 'Ver cuántos elementos hay', detalle: 'El número de cada tarjeta indica cuántos elementos tiene cargados la OT elegida. Las tarjetas dobles muestran dos números, uno por cada nombre.' },
        { icono: 'search',         titulo: 'Buscar una OT',             detalle: 'Escribí en el buscador y tocá la lupa o Enter. Filtra por número de OT, cliente, proyecto u obra.' },
        { icono: 'plus-circle',    titulo: 'Crear una OT nueva',        detalle: 'Botón "Nueva OT", arriba a la izquierda de la tabla. Solo lo ven los usuarios que pueden crear OT.' },
        { icono: 'cogs',           titulo: 'Trabajar sobre una OT',     detalle: 'Cada fila tiene sus botones para ver reportes, generar el link de documentación, editar, abrir el PDF, firmar y cerrar la OT.' },
    ],

    titulos: { bloques: 'Las 8 tarjetas de la OT' },

    bloques: [
        { titulo: 'Operadores',       icono: 'users',            descripcion: 'Operadores y ayudantes de la OT.',
          campos: [{ nombre: 'Qué abre', detalle: 'La pantalla Operadores de la OT.' },
                   { nombre: 'Más información', detalle: 'Asignar operadores y Visualizar documentación de operadores.' }] },
        { titulo: 'Equipos',          icono: 'cogs',             descripcion: 'Equipos internos que se usan en la OT.',
          campos: [{ nombre: 'Qué abre', detalle: 'La pantalla Equipos de la OT.' },
                   { nombre: 'Más información', detalle: 'Ver la sección "Equipos de la OT" más abajo.' }] },
        { titulo: 'Procedimientos',   icono: 'shield',           descripcion: 'Procedimientos de Enod y del cliente.',
          campos: [{ nombre: 'Qué abre', detalle: 'La pantalla Procedimientos de la OT.' },
                   { nombre: 'Más información', detalle: 'Asignar procedimientos y Visualizar procedimientos asignados.' }] },
        { titulo: 'Vehículos | Doc.', icono: 'truck',            descripcion: 'Vehículos de la OT y documentación complementaria.',
          campos: [{ nombre: 'Qué abre', detalle: 'La pantalla Documentaciones de la OT.' },
                   { nombre: 'Más información', detalle: 'Asignar vehículos y documentación y Visualizar vehículos.' }] },
        { titulo: 'Cuños | Usuarios', icono: 'fire',             descripcion: 'Soldadores del cliente y usuarios del cliente con acceso a la OT.',
          campos: [{ nombre: 'Qué abre', detalle: 'La pantalla Soldadores de la OT.' },
                   { nombre: 'Más información', detalle: 'Asignar soldadores y usuarios de cliente.' }] },
        { titulo: 'Informes',         icono: 'file-text',        descripcion: 'Informes de la OT, por método de ensayo.',
          campos: [{ nombre: 'Qué abre', detalle: 'El listado de informes de la OT.' },
                   { nombre: 'Más información', detalle: 'Creación de informes y Visualización de informes.' }] },
        { titulo: 'Partes',           icono: 'calendar-check-o', descripcion: 'Partes diarios de la OT.',
          campos: [{ nombre: 'Qué abre', detalle: 'El listado de partes de la OT.' },
                   { nombre: 'Más información', detalle: 'Creación de partes diarios.' }] },
        { titulo: 'Certificados',     icono: 'certificate',      descripcion: 'Certificados de la OT.',
          campos: [{ nombre: 'Qué abre', detalle: 'El listado de certificados de la OT.' },
                   { nombre: 'Más información', detalle: 'Creación de certificados.' }] },
    ],

    botones: [
        { label: 'Nueva OT',          icono: 'plus-circle',  estilo: '',     descripcion: 'Abre el formulario en blanco para crear una OT. Solo aparece si tu usuario puede crear OT.' },
        { label: 'Buscar',            icono: 'search',       estilo: '',     descripcion: 'Filtra la tabla por número, cliente, proyecto u obra. También funciona con Enter.' },
        { label: 'Reportes',          icono: 'bar-chart',    estilo: 'gris', descripcion: 'Menú con los reportes de estadísticas de soldaduras, costuras y elementos de esa OT. Cada uno se abre en una pestaña nueva.' },
        { label: 'Link de documentación', icono: 'cloud-upload', estilo: 'gris', descripcion: 'Abre la pantalla para exportar la documentación de la OT y generar el link. Se deshabilita si tu usuario no puede exportar.' },
        { label: 'Editar',            icono: 'edit',         estilo: '',     descripcion: 'Abre el formulario de la OT para modificar su cabecera. Se deshabilita si tu usuario no puede editar.' },
        { label: 'PDF',               icono: 'file-pdf-o',   estilo: 'gris', descripcion: 'Abre el PDF de la OT en una pestaña nueva.' },
        { label: 'Firmar',            icono: 'pencil',       estilo: 'gris', descripcion: 'Aparece en las OT en estado EDITANDO. Pide confirmación y pasa la OT a ACTIVA.' },
        { label: 'Cerrar',            icono: 'arrow-right',  estilo: 'gris', descripcion: 'Aparece en las OT en estado ACTIVA. Pide confirmación y pasa la OT a CERRADA. Una OT cerrada muestra el botón con el tilde, deshabilitado.' },
    ],

    errores: [
        { mensaje: 'No hay órdenes de trabajo para mostrar',
          causa: 'Tu usuario solo ve las OT en las que está asignado: como operador o ayudante, o como usuario del cliente. Los usuarios que pueden ver todas las OT no tienen esa restricción. También puede ser que la búsqueda no encuentre nada.',
          solucion: 'Borrá el texto del buscador y probá de nuevo. Si seguís sin ver la OT, pedile a quien administra la OT que te asigne desde la tarjeta Operadores (personal de Enod) o Cuños | Usuarios (usuarios del cliente).' },
        { mensaje: 'No tiene órdenes de trabajo asignadas. Solicite que lo asignen a una OT para acceder.',
          causa: 'Tocaste una tarjeta sin tener ninguna OT elegida en la tabla.',
          solucion: 'Elegí una OT en la tabla. Si la tabla está vacía, seguí los pasos del primer mensaje.' },
    ],

    no_veo_intro: 'Casi siempre se debe a los accesos de tu usuario o al estado de la OT.',
    no_veo: [
        { mensaje: 'No aparece el botón "Nueva OT"',
          causa: 'Tu usuario no puede crear OT: el botón solo se muestra a quien tiene ese acceso.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Una tarjeta se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a esa sección de la OT.',
          solucion: 'Pedile a quien administra los accesos que revise los roles de tu usuario. La guía "Si no ves una opción" explica cómo se revisa.' },
        { mensaje: 'Editar, el link de documentación o Firmar/Cerrar aparecen grises',
          causa: 'Tu usuario no tiene permiso para esa acción.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No encuentro el botón Firmar o Cerrar',
          causa: 'Firmar aparece solo con la OT en estado EDITANDO y Cerrar solo con la OT en estado ACTIVA. Con la OT cerrada queda un botón con el tilde, deshabilitado.',
          solucion: 'Mirá la columna Estado de la fila: según el estado de la OT te corresponde uno u otro.' },
    ],

    faq: [
        { p: '¿Puedo trabajar con más de una OT a la vez?',
          r: 'No. La tabla tiene una sola OT elegida por vez, y las tarjetas muestran los datos de esa. Para cambiar de OT, tocá otra fila.' },
        { p: '¿El sistema recuerda la OT que elegí?',
          r: 'Sí, en el mismo navegador. Cuando entrás a una sección desde una tarjeta, el tablero guarda la OT elegida, la búsqueda y la página de la tabla, y las recupera al volver.' },
        { p: '¿Qué significa el número de cada tarjeta?',
          r: 'Cuántos elementos tiene cargados la OT elegida en esa sección. Las tarjetas dobles muestran dos números, uno por cada nombre.' },
        { p: '¿Dónde veo el estado de la OT elegida?',
          r: 'En la columna Estado de la tabla y en el título de la pantalla, junto al número de OT.' },
    ],

    secciones_extras: [
        {
            titulo: 'Estados de una OT',
            html:
                '<p>Una OT pasa por tres estados, que ves en la columna Estado de la tabla:</p>' +
                '<ul>' +
                '<li><strong>EDITANDO</strong>: es el estado inicial. Desde acá se la <strong>firma</strong>.</li>' +
                '<li><strong>ACTIVA</strong>: la OT quedó firmada. Desde acá se la <strong>cierra</strong>.</li>' +
                '<li><strong>CERRADA</strong>: la OT concluyó. El botón de estado queda deshabilitado.</li>' +
                '</ul>' +
                '<p>Firmar y cerrar piden confirmación antes de cambiar el estado.</p>',
        },
        {
            titulo: 'Equipos de la OT',
            html:
                '<p>Los equipos de una OT son <strong>internos</strong>, es decir unidades concretas de un equipo. ' +
                'La lista para asignarlos muestra todos los internos activos, sin filtrar por método. ' +
                'El filtro por método recién se aplica dentro de cada informe. ' +
                'Más detalle en <a href="/ayuda_equipo_en_informe">Cómo llega un equipo a un informe</a>.</p>',
        },
    ],

    relacionados: [
        { titulo: 'Cómo crear una OT',                                ruta: '/crear_ot' },
        { titulo: 'Asignar operadores',                                ruta: '/asignar_operadores' },
        { titulo: 'Asignar soldadores y usuarios de cliente',          ruta: '/asignar_soldadores_y_usuarios' },
        { titulo: 'Asignar procedimientos',                            ruta: '/asignar_procedimientos' },
        { titulo: 'Asignar vehículos y documentación complementaria',  ruta: '/asignar_vehiculos' },
        { titulo: 'Visualizar documentación de operadores',            ruta: '/visualizar_documentacion_operadores' },
        { titulo: 'Visualizar procedimientos asignados',                ruta: '/visualizar_procedimientos' },
        { titulo: 'Visualizar vehículos y documentación complementaria', ruta: '/visualizar_vehiculos' },
    ],

    demo: 'ayuda-demo-tablero-ot',
};
