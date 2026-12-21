export default {
    hero: {
        titulo: 'Visualizar vehículos y documentación complementaria',
        descripcion:
            'Así se ve la pantalla Documentaciones de una OT cuando tu usuario puede consultarla pero no modificarla. ' +
            'Ves los vehículos de la OT, los documentos de cada vehículo y las documentaciones complementarias. No aparecen los selectores para agregar ni el botón Actualizar.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'truck',
    },

    acceso: {
        texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida. Es la misma pantalla Documentaciones de la OT; la ves como consulta cuando tu usuario no puede modificarla.',
        items: [
            { icono: 'clipboard', titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Elegí la OT en la tabla y tocá la tarjeta Vehículos | Doc.' },
            { icono: 'lock',      titulo: 'Quién puede entrar', detalle: 'La tarjeta Vehículos | Doc. se ve atenuada y no abre si tu usuario no tiene acceso a esa sección.' },
            { icono: 'eye',       titulo: 'Qué podés hacer acá', detalle: 'Solo consultar. Sin acceso para modificar no ves las listas Vehículos y Documentaciones ni el botón Actualizar.' },
            { icono: 'list-alt',  titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
        ],
    },

    pasos: [
        { titulo: 'Entrá a Vehículos | Doc. de la OT',
          detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta Vehículos | Doc.',
          resultado: 'Se abre la pantalla con las tablas de vehículos y de documentaciones de la OT.' },
        { titulo: 'Revisá los vehículos asignados',
          detalle: 'Mirá la tabla "Vehículos asignados a la orden de trabajo".',
          resultado: 'Ves el número interno, la marca, el modelo, la patente y el tipo de cada vehículo.' },
        { titulo: 'Tocá un vehículo para ver sus documentos',
          detalle: 'Tocá la fila del vehículo.',
          resultado: 'Abajo, en "Documentaciones del vehículo", aparecen sus documentos (por ejemplo VTV o seguro). Se abren con el ícono de la última columna.' },
        { titulo: 'Revisá la documentación complementaria',
          detalle: 'Mirá la tabla "Documentaciones asignadas a la orden de trabajo".',
          resultado: 'Ves las documentaciones sumadas a la OT; el ícono de archivo las abre en una pestaña nueva.' },
    ],

    acciones: [
        { icono: 'eye',          titulo: 'Ver los vehículos asignados',            detalle: 'Tabla con número interno, marca, modelo, patente y tipo.' },
        { icono: 'hand-pointer-o', titulo: 'Ver los documentos de un vehículo',    detalle: 'Tocá la fila del vehículo y abajo aparecen sus documentos (por ejemplo VTV o seguro).' },
        { icono: 'file-image-o', titulo: 'Abrir un documento',                     detalle: 'El ícono de archivo de la fila lo abre en una pestaña nueva.' },
        { icono: 'eye',          titulo: 'Ver la documentación complementaria',    detalle: 'Tabla con las documentaciones sumadas a la OT.' },
    ],

    titulos: { bloques: 'Lo que ves en la pantalla' },

    bloques: [
        { titulo: 'Vehículos asignados a la orden de trabajo', icono: 'list', descripcion: 'Tabla con los vehículos de la OT. Tocá una fila para ver los documentos de ese vehículo.',
          campos: [
              { nombre: 'N° INT.', obligatorio: false, detalle: 'Número interno del vehículo.' },
              { nombre: 'Marca',   obligatorio: false, detalle: '' },
              { nombre: 'Modelo',  obligatorio: false, detalle: '' },
              { nombre: 'Patente', obligatorio: false, detalle: '' },
              { nombre: 'Tipo',    obligatorio: false, detalle: 'Camioneta, furgón, etc.' },
          ] },
        { titulo: 'Documentaciones del vehículo', icono: 'file-text-o', descripcion: 'Aparece vacía hasta que tocás un vehículo. Son los documentos de ese vehículo (VTV, seguro, etc.).',
          campos: [
              { nombre: 'TÍTULO',      obligatorio: false, detalle: '' },
              { nombre: 'DESCRIPCIÓN', obligatorio: false, detalle: '' },
              { nombre: 'Archivo',     obligatorio: false, detalle: 'Ícono que abre el archivo en una pestaña nueva.' },
          ] },
        { titulo: 'Documentaciones asignadas a la orden de trabajo', icono: 'folder-o', descripcion: 'Documentaciones complementarias sumadas a la OT.',
          campos: [
              { nombre: 'Título',      obligatorio: false, detalle: '' },
              { nombre: 'Descripción', obligatorio: false, detalle: '' },
              { nombre: 'Archivo',     obligatorio: false, detalle: 'Ícono que abre el archivo en una pestaña nueva.' },
          ] },
    ],

    errores: [
        { mensaje: 'No veo vehículos asignados',
          causa: 'Todavía no se asignó ninguno a la OT.',
          solucion: 'Un usuario que pueda modificar la OT tiene que sumarlos. Ver "Asignar vehículos".' },
        { mensaje: 'No veo los documentos de un vehículo',
          causa: 'Los documentos aparecen al tocar la fila del vehículo. Si al tocarla no aparece nada, el vehículo no tiene documentos cargados.',
          solucion: 'Tocá la fila. Si sigue vacía, los documentos se cargan en "Gestionar documentaciones", con tipo Vehículo.' },
    ],

    no_veo: [
        { mensaje: 'La tarjeta Vehículos | Doc. se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a esa sección de la OT.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No veo las listas para agregar ni el botón Actualizar',
          causa: 'Tu usuario puede consultar los vehículos y la documentación de la OT pero no modificarlos.',
          solucion: 'Si necesitás modificar las asignaciones, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Veo el ícono − pero no puedo modificar nada',
          causa: 'Sin el botón Actualizar no se guarda ningún cambio, aunque el ícono se vea.',
          solucion: 'Si necesitás modificar las asignaciones, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Aparece "No tiene acceso a esta orden de trabajo."',
          causa: 'Tu usuario no está asignado a esa OT.',
          solucion: 'Pedile a quien administra la OT que te asigne.' },
    ],

    faq: [
        { p: '¿Cuál es la diferencia con Asignar vehículos?',
          r: 'Es la misma pantalla. Si tu usuario puede modificar, ves además las listas Vehículos y Documentaciones y el botón Actualizar; si no, ves solo las tablas.' },
        { p: '¿Los documentos del vehículo son los mismos que las documentaciones asignadas?',
          r: 'No. Los documentos del vehículo (VTV, seguro, etc.) son propios de cada vehículo y se ven al tocar su fila. Las documentaciones asignadas son complementarias y se suman a la OT.' },
    ],

    relacionados: [
        { titulo: 'Asignar vehículos y documentación complementaria', ruta: '/asignar_vehiculos' },
        { titulo: 'Visualización general de una OT',                   ruta: '/visualizar_ot' },
        { titulo: 'Gestionar vehículos',                               ruta: '/ayuda_gestion_vehiculos' },
        { titulo: 'Volver al índice de ayuda',                         ruta: '/ayuda_general' },
    ],

    demo: 'ayuda-demo-visualizar-vehiculos',
};
