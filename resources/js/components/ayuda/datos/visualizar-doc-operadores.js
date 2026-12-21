export default {
    hero: {
        titulo: 'Visualizar documentación de operadores',
        descripcion:
            'Así se ve la pantalla Operadores de una OT cuando tu usuario puede consultarla pero no modificarla. ' +
            'Ves quiénes son los operadores y los ayudantes y, al tocar un nombre, su documentación. No aparecen los selectores para agregar ni el botón Actualizar.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'users',
    },

    acceso: {
        texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida. Es la misma pantalla Operadores de la OT; la ves como consulta cuando tu usuario no puede modificarla.',
        items: [
            { icono: 'clipboard', titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Operadores.' },
            { icono: 'lock',      titulo: 'Quién puede entrar', detalle: 'La tarjeta Operadores se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
            { icono: 'eye',       titulo: 'Qué podés hacer acá', detalle: 'Solo consultar. Sin acceso para modificar no ves las listas Operador y Ayudante ni el botón Actualizar.' },
            { icono: 'list-alt',  titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
        ],
    },

    pasos: [
        { titulo: 'Entrá a Operadores de la OT',
          detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Operadores.',
          resultado: 'Se abre la pantalla con el título de la OT, la cantidad de personas cargadas y las tablas de operadores y ayudantes.' },
        { titulo: 'Buscá a la persona',
          detalle: 'Mirá la tabla "Operadores asignados a la orden de trabajo" o la de ayudantes.',
          resultado: 'Ves el nombre de cada persona asignada a la OT.' },
        { titulo: 'Tocá su nombre para ver la documentación',
          detalle: 'Tocá el nombre en cualquiera de las dos tablas.',
          resultado: 'Abajo, en la tabla Documentación, aparecen los documentos de esa persona y los de los equipos que tiene asociados.' },
        { titulo: 'Abrí el documento',
          detalle: 'Tocá el botón PDF de la fila.',
          resultado: 'El documento se abre en una pestaña nueva.' },
    ],

    acciones: [
        { icono: 'eye',        titulo: 'Ver operadores y ayudantes asignados', detalle: 'Dos tablas con los nombres, una para operadores y otra para ayudantes.' },
        { icono: 'hand-pointer-o', titulo: 'Ver la documentación de una persona', detalle: 'Tocá su nombre en cualquiera de las dos tablas y abajo aparece su Documentación.' },
        { icono: 'file-pdf-o', titulo: 'Abrir un documento',                  detalle: 'El botón PDF de la fila abre el documento en una pestaña nueva.' },
    ],

    titulos: { bloques: 'Lo que ves en la pantalla' },

    bloques: [
        { titulo: 'Operadores asignados a la orden de trabajo',  icono: 'list', descripcion: 'Tabla con los operadores de la OT. Tocá un nombre para ver su documentación.',
          campos: [{ nombre: 'Nombre', obligatorio: false, detalle: 'Nombre del usuario.' }] },
        { titulo: 'Ayudantes asignados a la orden de trabajo',   icono: 'list', descripcion: 'Tabla con los ayudantes de la OT. También podés tocar un nombre.',
          campos: [{ nombre: 'Nombre', obligatorio: false, detalle: 'Nombre del usuario.' }] },
        { titulo: 'Documentación',         icono: 'file-text-o', descripcion: 'Aparece vacía hasta que tocás un nombre. Muestra la documentación de esa persona y la de los equipos que tiene asociados.',
          campos: [
              { nombre: 'Título', obligatorio: false, detalle: 'Nombre del documento.' },
              { nombre: 'Descripción', obligatorio: false, detalle: 'Detalle breve.' },
              { nombre: 'PDF', obligatorio: false, detalle: 'Botón que abre el documento en una pestaña nueva.' },
          ] },
    ],

    errores: [
        { mensaje: 'Las tablas de operadores y ayudantes están vacías',
          causa: 'Todavía no hay nadie asignado a esta OT.',
          solucion: 'Un usuario que pueda modificar la OT tiene que asignarlos. Ver "Asignar operadores".' },
        { mensaje: 'No veo documentación para una persona',
          causa: 'La documentación aparece al tocar el nombre. Si no aparece nada, esa persona no tiene documentos cargados.',
          solucion: 'Tocá el nombre. Si sigue vacía, los documentos se cargan en "Gestionar documentaciones".' },
    ],

    no_veo: [
        { mensaje: 'La tarjeta Operadores se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a la sección Operadores de la OT.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No veo las listas para agregar ni el botón Actualizar',
          causa: 'Tu usuario puede consultar los operadores de la OT pero no modificarlos.',
          solucion: 'Si necesitás modificar las asignaciones, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Veo el ícono − pero no puedo modificar nada',
          causa: 'Sin el botón Actualizar no se guarda ningún cambio, aunque el ícono se vea.',
          solucion: 'Si necesitás modificar las asignaciones, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
          causa: 'Tu usuario no está asignado a esa OT.',
          solucion: 'Pedile a quien administra la OT que te asigne.' },
    ],

    faq: [
        { p: '¿Cuál es la diferencia con Asignar operadores?',
          r: 'Es la misma pantalla. Si tu usuario puede modificar, ves además las listas Operador y Ayudante y el botón Actualizar; si no, ves solo las tablas.' },
        { p: '¿Qué documentos aparecen al tocar un nombre?',
          r: 'Los de la persona y los de los equipos que tiene asociados. Si no aparece nada, esa persona no tiene documentos cargados.' },
    ],

    relacionados: [
        { titulo: 'Asignar operadores a la OT',       ruta: '/asignar_operadores' },
        { titulo: 'Visualización general de una OT',  ruta: '/visualizar_ot' },
        { titulo: 'Gestionar documentaciones',        ruta: '/ayuda_gestion_documentaciones' },
        { titulo: 'Volver al índice de ayuda',            ruta: '/ayuda_general' },
    ],

    demo: 'ayuda-demo-visualizar-operadores',
};
