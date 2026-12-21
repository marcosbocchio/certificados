export default {
    hero: {
        titulo: 'Visualizar procedimientos asignados',
        descripcion:
            'Así se ve la pantalla Procedimientos de una OT cuando tu usuario puede consultarla pero no modificarla. ' +
            'Ves los procedimientos Enod y los del cliente (EPS / WPS, PQR y Proc. Reparación) cargados para la OT. No aparecen el botón Nuevo, el formulario para agregar ni Actualizar.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'shield',
    },

    acceso: {
        texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida. Es la misma pantalla Procedimientos de la OT; la ves como consulta cuando tu usuario no puede modificarla.',
        items: [
            { icono: 'clipboard', titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Procedimientos.' },
            { icono: 'lock',      titulo: 'Quién puede entrar', detalle: 'La tarjeta Procedimientos se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
            { icono: 'eye',       titulo: 'Qué podés hacer acá', detalle: 'Solo consultar. Sin acceso para modificar no ves el botón Nuevo, el formulario Procedimientos clientes ni Actualizar, y Editar y Eliminar quedan deshabilitados.' },
            { icono: 'list-alt',  titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
        ],
    },

    pasos: [
        { titulo: 'Entrá a Procedimientos de la OT',
          detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Procedimientos.',
          resultado: 'Se abre la pantalla con la tabla "Procedimientos Enod".' },
        { titulo: 'Revisá los procedimientos Enod',
          detalle: 'Mirá la tabla: tipo, título, descripción y método de ensayo. Si hay muchos, pasá de página con el paginado de abajo.',
          resultado: 'Ves los procedimientos propios cargados para la OT.' },
        { titulo: 'Abrí el archivo',
          detalle: 'Tocá el botón PDF de la fila.',
          resultado: 'El archivo del procedimiento se abre en una pestaña nueva.' },
        { titulo: 'Revisá los procedimientos del cliente',
          detalle: 'Mirá la tabla que aparece debajo, sin título, con Tipo Sol., Obra, EPS, PQR y Proc. Reparación.',
          resultado: 'Solo aparece si la OT tiene al menos una fila cargada.' },
    ],

    acciones: [
        { icono: 'eye',        titulo: 'Ver los procedimientos Enod',        detalle: 'Tabla con tipo, título, descripción y método de ensayo. Si hay muchos, se pagina debajo de la tabla.' },
        { icono: 'file-pdf-o', titulo: 'Abrir el archivo de un procedimiento Enod', detalle: 'El botón PDF de la fila lo abre en una pestaña nueva.' },
        { icono: 'eye',        titulo: 'Ver los procedimientos del cliente', detalle: 'Si la OT tiene cargados procedimientos del cliente, aparece una tabla debajo con tipo de soldadura, obra, EPS, PQR y procedimiento de reparación.' },
    ],

    titulos: { bloques: 'Lo que ves en la pantalla' },

    bloques: [
        { titulo: 'Procedimientos Enod',     icono: 'book',      descripcion: 'Procedimientos propios cargados para la OT.',
          campos: [
              { nombre: 'Tipo',        obligatorio: false, detalle: 'Tipo de documento.' },
              { nombre: 'Título',      obligatorio: false, detalle: '' },
              { nombre: 'Descripción', obligatorio: false, detalle: '' },
              { nombre: 'Método',      obligatorio: false, detalle: 'Método de ensayo: RI, PM, LP, US, etc.' },
              { nombre: 'PDF',         obligatorio: false, detalle: 'Abre el archivo en una pestaña nueva.' },
              { nombre: 'Editar / Eliminar', obligatorio: false, detalle: 'Los botones se ven pero están deshabilitados.' },
          ] },
        { titulo: 'Procedimientos del cliente', icono: 'file-text', descripcion: 'Tabla sin título que aparece debajo, solo cuando hay filas cargadas.',
          campos: [
              { nombre: 'Tipo Sol.',         obligatorio: false, detalle: 'Tipo de soldadura.' },
              { nombre: 'Obra',              obligatorio: false, detalle: 'Número de obra.' },
              { nombre: 'EPS',               obligatorio: false, detalle: 'Especificación de procedimiento del cliente.' },
              { nombre: 'PQR',               obligatorio: false, detalle: 'Registro de calificación del procedimiento.' },
              { nombre: 'Proc. Reparación',  obligatorio: false, detalle: 'Procedimiento que aplica a soldaduras de reparación.' },
          ] },
    ],

    errores: [
        { mensaje: 'No veo procedimientos Enod',
          causa: 'Todavía no se cargó ninguno para esta OT.',
          solucion: 'Un usuario que pueda modificar la OT tiene que cargarlos. Ver "Asignar procedimientos".' },
        { mensaje: 'No veo la tabla de procedimientos del cliente',
          causa: 'La tabla solo aparece cuando la OT tiene al menos una fila cargada.',
          solucion: 'Se cargan en la pantalla "Asignar procedimientos", en la caja Procedimientos clientes.' },
    ],

    no_veo: [
        { mensaje: 'La tarjeta Procedimientos se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a la sección Procedimientos de la OT.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No veo el botón Nuevo, el formulario Procedimientos clientes ni Actualizar',
          causa: 'Tu usuario puede consultar los procedimientos de la OT pero no modificarlos.',
          solucion: 'Si necesitás modificarlos, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Los botones Editar y Eliminar están grises',
          causa: 'Tu usuario puede consultar los procedimientos pero no modificarlos.',
          solucion: 'Si necesitás modificarlos, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
          causa: 'Tu usuario no está asignado a esa OT.',
          solucion: 'Pedile a quien administra la OT que te asigne.' },
    ],

    faq: [
        { p: '¿Cuál es la diferencia con Asignar procedimientos?',
          r: 'Es la misma pantalla. Si tu usuario puede modificar, ves además el botón Nuevo, el formulario Procedimientos clientes y el botón Actualizar; si no, ves solo las tablas.' },
        { p: '¿Qué diferencia hay entre procedimientos Enod y del cliente?',
          r: 'Los Enod son archivos propios que se abren con PDF. Los del cliente son datos (EPS, PQR y Proc. Reparación) por tipo de soldadura y obra.' },
    ],

    relacionados: [
        { titulo: 'Asignar procedimientos',           ruta: '/asignar_procedimientos' },
        { titulo: 'Visualización general de una OT',  ruta: '/visualizar_ot' },
        { titulo: 'Volver al índice de ayuda',            ruta: '/ayuda_general' },
    ],

    demo: 'ayuda-demo-visualizar-procedimientos',
};
