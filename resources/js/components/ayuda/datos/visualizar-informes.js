export default {
    hero: {
        titulo: 'Visualización de informes',
        descripcion:
            'Es el listado de informes de una OT (orden de trabajo), pensado para consultarlos: buscar un informe, abrir su PDF, ver sus revisiones y saber si está firmado o anulado. ' +
            'Es la misma pantalla Informes de la OT que se usa para cargarlos; lo que podés hacer depende de lo que tu usuario puede modificar.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'file-text-o',
    },

    acciones: [
        { icono: 'search',     titulo: 'Buscar un informe',                  detalle: 'Escribí en Buscar y tocá la lupa o Enter. Filtra por método, número, obra, usuario de alta, fecha o solicitante.' },
        { icono: 'file-pdf-o', titulo: 'Abrir el PDF de un informe',         detalle: 'Botón Informe de la fila. Se abre en una pestaña nueva.' },
        { icono: 'table',      titulo: 'Ver las revisiones de un informe',   detalle: 'Botón Revisiones de la fila: lista cada revisión con su usuario, su fecha y su PDF.' },
        { icono: 'check',      titulo: 'Saber si está firmado o anulado',    detalle: 'Un informe firmado muestra el sello de Firmado en lugar del botón Firmar; uno anulado muestra un check en la columna Anulado.' },
        { icono: 'edit',       titulo: 'Corregir, clonar o firmar',          detalle: 'Si tu usuario puede modificar informes, la fila también tiene Editar, Clonar, Informes escaneados y Anular. Ver "Creación de informes".' },
    ],

    acceso: {
        texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida.',
        items: [
            { icono: 'clipboard', titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Tocá la fila de la OT y después la tarjeta INFORMES.' },
            { icono: 'lock',      titulo: 'Quién puede entrar', detalle: 'La tarjeta INFORMES se ve atenuada y no abre si tu usuario no tiene acceso a esta sección.' },
            { icono: 'eye',       titulo: 'Qué ves si solo podés consultar', detalle: 'No aparece el bloque "Agregar Informes" y los botones Editar, Clonar, Informes escaneados y Anular quedan en gris. Informe (PDF) y Revisiones siguen disponibles.' },
            { icono: 'list-alt',  titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Si abrís una OT ajena aparece «No tiene acceso a esta orden de trabajo.».' },
        ],
    },

    pasos_intro: 'Para consultar un informe:',
    pasos: [
        { titulo: 'Entrá a Informes de la OT',
          detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta INFORMES.',
          resultado: 'Ves la tabla "Informes asignados a la orden de trabajo", con el más reciente arriba.' },
        { titulo: 'Buscá el informe',
          detalle: 'Escribí el método, el número, la obra, el usuario o la fecha en Buscar y tocá la lupa o Enter. Si hay más de 10 informes, pasá de página con los botones de abajo de la tabla.',
          resultado: 'La tabla muestra solo los informes que coinciden.',
          demo: { componente: 'ayuda-demo-tabla-informes', props: {} } },
        { titulo: 'Abrí el PDF',
          detalle: 'Tocá el botón Informe de la fila (ícono de PDF).',
          resultado: 'El PDF de la revisión vigente se abre en una pestaña nueva.' },
        { titulo: 'Revisá las versiones anteriores',
          detalle: 'Tocá el botón Revisiones (ícono de tabla).',
          resultado: 'Se abre una ventana con cada revisión: número, usuario de alta, fecha y su botón de PDF.' },
    ],

    titulos: { bloques: 'Cómo leer el listado' },
    bloques: [
        { titulo: 'Columnas de la tabla', icono: 'list', descripcion: 'Informes asignados a la orden de trabajo, ordenados por fecha, del más nuevo al más viejo.',
          campos: [
              { nombre: 'Tipo', detalle: 'Método del informe (RI, PM, LP, US, etc.).' },
              { nombre: 'N°', detalle: 'Número del informe. Si dos informes del mismo método tienen el mismo número, el segundo muestra un guion y un número (por ejemplo -2).' },
              { nombre: 'Nº Rev.', detalle: 'Número de revisión del informe que ves en esa fila.' },
              { nombre: 'Obra', detalle: 'Obra a la que pertenece el informe.' },
              { nombre: 'Usuario alta', detalle: 'Quién cargó esa revisión.' },
              { nombre: 'Fecha', detalle: 'Fecha del informe.' },
              { nombre: 'Anulado', detalle: 'Muestra un check si el informe está anulado.' },
          ] },
    ],

    botones: [
        { label: 'Informe', icono: 'file-pdf-o', estilo: 'gris', descripcion: 'Abre el PDF del informe en una pestaña nueva.' },
        { label: 'Revisiones', icono: 'table', estilo: 'gris', descripcion: 'Abre una ventana con las revisiones del informe (número, usuario de alta y fecha), cada una con su botón de PDF. En gris si el informe está anulado.' },
        { label: 'Firmado', icono: 'pencil', estilo: 'gris', descripcion: 'En un informe firmado, el botón Firmar se reemplaza por un sello. Si el informe no está firmado, ves Firmar (solo se habilita a quien tiene asignado el método del informe).' },
        { label: 'Digitalización', icono: 'picture-o', estilo: 'gris', descripcion: 'Solo en informes RI, US y RD. Abre la pantalla de placas del informe.' },
        { label: 'Editar, Clonar, Informes escaneados y Anular', icono: 'edit', estilo: 'gris', descripcion: 'Quedan en gris si tu usuario no puede modificar informes. Se explican en "Creación de informes".' },
    ],

    errores: [
        { mensaje: 'No veo ningún informe en la tabla',
          causa: 'La OT todavía no tiene informes cargados, o lo que escribiste en Buscar no coincide con ninguno.',
          solucion: 'Borrá el texto de Buscar y tocá la lupa. Si sigue vacía, la OT no tiene informes: los carga quien puede modificar informes.' },
    ],

    no_veo: [
        { mensaje: 'La tarjeta INFORMES se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a la sección Informes.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No aparece el bloque "Agregar Informes" y los botones están en gris',
          causa: 'Tu usuario puede consultar los informes pero no modificarlos.',
          solucion: 'Si necesitás cargar o corregir informes, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Aparece «No tiene acceso a esta orden de trabajo.»',
          causa: 'Tu usuario no está asignado a esa OT.',
          solucion: 'Pedile a quien administra la OT que te asigne.' },
        { mensaje: 'El botón Revisiones está en gris',
          causa: 'El informe está anulado.',
          solucion: 'Quien puede modificar informes tiene que tocar Desanular.' },
    ],

    faq: [
        { p: '¿Es otra pantalla distinta de la de crear informes?',
          r: 'No, es la misma pantalla Informes de la OT. Si tu usuario puede modificar informes ves además "Agregar Informes" y los botones de corrección; si no, ves el listado para consultar.' },
        { p: '¿Cuál PDF abre el botón Informe?',
          r: 'El del informe de esa fila. Para ver una versión anterior de un informe corregido, usá Revisiones y abrí el PDF de la revisión que necesitás.' },
        { p: '¿Cómo sé si un informe ya está firmado?',
          r: 'En la fila, el botón Firmar se reemplaza por un sello. Un informe sin ese sello todavía puede cambiar.' },
        { p: '¿Cómo veo solo los informes de un método o de una obra?',
          r: 'Escribí el método (por ejemplo PM) o la obra en Buscar y tocá la lupa.' },
    ],

    secciones_extras: [
        { titulo: 'Qué equipo muestra el PDF',
          html: '<p>El PDF muestra el interno que se eligió al guardar el informe. Agregarle un método al equipo después no modifica los informes ya hechos. Más detalle en <a href="/ayuda_equipo_en_informe">Cómo llega un equipo a un informe</a>.</p>' },
    ],

    relacionados: [
        { titulo: 'Creación de informes',                  ruta: '/generar_informes' },
        { titulo: 'Cómo llega un equipo a un informe',     ruta: '/ayuda_equipo_en_informe' },
        { titulo: 'Visualización general de una OT',       ruta: '/visualizar_ot' },
        { titulo: 'Volver al índice de ayuda',             ruta: '/ayuda_general' },
    ],
};
