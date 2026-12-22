export default {
    hero: {
        titulo: 'Vehículos',
        descripcion:
            'Es la lista de los vehículos de Enod, con su número interno, su patente y sus datos. ' +
            'Los que están activos se pueden asignar después a una OT (orden de trabajo).',
    },

    ir_a: {
        label: 'Ir a Vehículos',
        ruta: '/area/enod/vehiculos',
        ruta_key: 'pantalla',
        icono: 'truck',
        permiso: 'M_vehiculos',
    },

    acciones: [
        { icono: 'list',           titulo: 'Ver los vehículos',         detalle: 'Con su número interno, marca, modelo, patente y tipo.' },
        { icono: 'plus-circle',    titulo: 'Crear un vehículo',         detalle: 'Con sus datos de identificación. Queda activo desde el principio.' },
        { icono: 'edit',           titulo: 'Corregir un vehículo',      detalle: 'Cualquiera de sus datos.' },
        { icono: 'check-square-o', titulo: 'Darlo de baja o de alta',   detalle: 'Con la casilla ACTIVO, sin perder sus datos.' },
        { icono: 'trash',          titulo: 'Eliminar un vehículo',      detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Datos del vehículo', descripcion: 'Número interno, marca, modelo, patente, tipo, chasis y motor. Son todos obligatorios: tené a mano los papeles del vehículo.', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Vehículos". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar vehículos. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué vehículos se ven',  detalle: 'Todos, activos o no, ordenados por número interno y de a 10 por página. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'vehiculos', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un vehículo:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Recorré la lista, que está ordenada por número interno.',
          resultado: 'Si está, usá Editar. El sistema no avisa si repetís un número interno o una patente.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear", con la casilla ACTIVO tildada.' },
        { titulo: 'Completá todos los datos',
          detalle: 'Número interno, marca, modelo, patente, tipo, chasis y motor.',
          resultado: 'Con los siete datos cargados ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Nuevo vehículo creado con éxito» y el vehículo se suma a la lista.' },
    ],
    pasos_callouts: [
        { tipo: 'info', titulo: 'Los documentos se cargan en otra pantalla',
          texto: 'La VTV, el seguro y los demás documentos del vehículo se cargan en Maestros > Documentaciones, con el tipo VEHICULO.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos del vehículo', icono: 'truck', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'N° Interno', obligatorio: true, detalle: 'Solo números, hasta 99999. Es el dato por el que se lo elige en las demás pantallas.' },
              { nombre: 'ACTIVO', detalle: 'Viene tildada. Si la destildás, el vehículo deja de ofrecerse para asignar a una OT.' },
              { nombre: 'Marca', obligatorio: true, detalle: 'Hasta 15 caracteres.' },
              { nombre: 'Modelo', obligatorio: true, detalle: 'Hasta 50 caracteres.' },
              { nombre: 'Patente', obligatorio: true, detalle: 'Hasta 7 caracteres, sin espacios. Por ejemplo, AA000AA.' },
              { nombre: 'Tipo', obligatorio: true, detalle: 'Hasta 15 caracteres. Por ejemplo, camioneta o furgón.' },
              { nombre: 'Chasis', obligatorio: true, detalle: 'Hasta 20 caracteres.' },
              { nombre: 'Motor', obligatorio: true, detalle: 'Hasta 20 caracteres.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'vehiculos', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un vehículo.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos del vehículo.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el vehículo.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo … es obligatorio.',
          causa: 'Falta uno de los datos con asterisco.',
          solucion: 'Completá el campo que nombra el aviso.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar el vehículo.',
          solucion: 'Revisá los datos y probá de nuevo. Si sigue, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el vehículo.',
          solucion: 'Si querés que deje de ofrecerse, editalo y destildá ACTIVO.' },
    ],

    edicion: {
        texto: 'Con Editar corregís cualquier dato. Al guardar aparece el aviso «vehículo editado con éxito».',
        callouts: [
            { tipo: 'tip', titulo: 'Para dar de baja un vehículo, destildá ACTIVO',
              contenido: 'Sus datos se conservan y podés volver a tildarla cuando quieras. La lista no muestra cuáles están activos: para saberlo, abrí el vehículo con <strong>Editar</strong>.' },
        ],
    },

    impacto: [
        { modulo: 'OT', efecto: 'Los vehículos activos aparecen en la tarjeta Vehículos | Doc. de cada OT, para asignarlos. Los partes diarios ofrecen los que están asignados a su OT.', reversible: true },
        { modulo: 'Documentaciones', efecto: 'Los vehículos activos aparecen para asociarles documentos.', reversible: true },
        { modulo: 'Destildar ACTIVO', efecto: 'El vehículo deja de ofrecerse, sus documentos no aparecen al abrir el listado de Documentaciones y ya no se avisan sus vencimientos.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el vehículo sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Vehículos',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Un vehículo no aparece al asignarlo a una OT',
          causa: 'No está activo.',
          solucion: 'Editalo y tildá ACTIVO.' },
        { mensaje: 'No encuentro el buscador',
          causa: 'Esta pantalla no tiene.',
          solucion: 'Recorré las páginas: la lista está ordenada por número interno.' },
    ],

    faq: [
        { p: '¿Conviene eliminar un vehículo o destildar ACTIVO?',
          r: 'Si ya se usó en una OT, destildá ACTIVO: sus datos se conservan. Eliminar no se puede deshacer.' },
        { p: '¿Dónde cargo la VTV o el seguro?',
          r: 'En Maestros > Documentaciones. Tocá Nuevo, elegí el tipo VEHICULO y después el vehículo.' },
        { p: '¿Dónde veo los documentos de un vehículo?',
          r: 'En la tarjeta Vehículos | Doc. de la OT, tocando la fila del vehículo. También en Maestros > Documentaciones, con el filtro VEHICULO.' },
    ],

    relacionados: [
        { titulo: 'Gestionar documentaciones',                            ruta: '/ayuda_gestion_documentaciones' },
        { titulo: 'Asignar vehículos y documentación complementaria',     ruta: '/asignar_vehiculos', permiso: 'enod' },
        { titulo: 'Visualizar vehículos y documentación complementaria',  ruta: '/visualizar_vehiculos' },
        { titulo: 'Visualización general de una OT',                      ruta: '/visualizar_ot' },
        { titulo: 'Volver al índice de ayuda',                            ruta: '/ayuda_general' },
    ],
};
