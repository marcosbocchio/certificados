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
        icono: 'users',
    },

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
        { mensaje: 'Veo el ícono − pero no puedo modificar nada',
          causa: 'Tu usuario no puede modificar esta sección: no tiene selectores ni botón Actualizar, así que ningún cambio se guarda.',
          solucion: 'Si necesitás modificar las asignaciones, pedile a quien administra los accesos que revise tus roles.' },
    ],

    relacionados: [
        { titulo: 'Asignar operadores a la OT',       ruta: '/asignar_operadores' },
        { titulo: 'Visualización general de una OT',  ruta: '/visualizar_ot' },
        { titulo: 'Gestionar documentaciones',        ruta: '/ayuda_gestion_documentaciones' },
    ],

    demo: 'ayuda-demo-visualizar-operadores',
};
