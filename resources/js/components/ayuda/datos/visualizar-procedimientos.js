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
        icono: 'shield',
    },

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
        { mensaje: 'Los botones Editar y Eliminar están grises',
          causa: 'Tu usuario puede consultar los procedimientos pero no modificarlos.',
          solucion: 'Si necesitás modificarlos, pedile a quien administra los accesos que revise tus roles.' },
    ],

    relacionados: [
        { titulo: 'Asignar procedimientos',           ruta: '/asignar_procedimientos' },
        { titulo: 'Visualización general de una OT',  ruta: '/visualizar_ot' },
    ],

    demo: 'ayuda-demo-visualizar-procedimientos',
};
