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
        icono: 'truck',
    },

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
        { mensaje: 'Veo el ícono − pero no puedo modificar nada',
          causa: 'Tu usuario no puede modificar esta sección: no tiene selectores ni botón Actualizar, así que ningún cambio se guarda.',
          solucion: 'Si necesitás modificar las asignaciones, pedile a quien administra los accesos que revise tus roles.' },
    ],

    relacionados: [
        { titulo: 'Asignar vehículos y documentación complementaria', ruta: '/asignar_vehiculos' },
        { titulo: 'Visualización general de una OT',                   ruta: '/visualizar_ot' },
        { titulo: 'Gestionar vehículos',                               ruta: '/ayuda_gestion_vehiculos' },
    ],

    demo: 'ayuda-demo-visualizar-vehiculos',
};
