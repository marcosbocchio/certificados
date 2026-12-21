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
        icono: 'clipboard',
    },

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
        { mensaje: 'Una tarjeta se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a esa sección de la OT.',
          solucion: 'Pedile a quien administra los accesos que revise los roles de tu usuario. La guía "Si no ves una opción" explica cómo se revisa.' },
        { mensaje: 'No tiene órdenes de trabajo asignadas. Solicite que lo asignen a una OT para acceder.',
          causa: 'Tocaste una tarjeta sin tener ninguna OT elegida en la tabla.',
          solucion: 'Elegí una OT en la tabla. Si la tabla está vacía, seguí los pasos del primer mensaje.' },
        { mensaje: 'Editar, el link de documentación o Firmar/Cerrar aparecen grises',
          causa: 'Tu usuario no tiene permiso para esa acción.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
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
