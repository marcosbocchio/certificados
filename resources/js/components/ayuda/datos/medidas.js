export default {
    hero: {
        titulo: 'Medidas',
        descripcion:
            'Es la lista de las medidas que se eligen junto con un producto en las OT (órdenes de trabajo) y en los remitos. ' +
            'También salen de acá las medidas de placa de los informes y los partes.',
    },

    ir_a: {
        label: 'Ir a Medidas',
        ruta: '/area/enod/medidas',
        ruta_key: 'pantalla',
        icono: 'arrows-h',
        permiso: 'M_medidas',
    },

    acciones: [
        { icono: 'list',        titulo: 'Ver las medidas',     detalle: 'Con su código, su descripción y su unidad.' },
        { icono: 'plus-circle', titulo: 'Crear una medida',    detalle: 'Con su código y la unidad a la que pertenece.' },
        { icono: 'edit',        titulo: 'Corregir una medida', detalle: 'Su código, su descripción o su unidad.' },
        { icono: 'trash',       titulo: 'Eliminar una medida', detalle: 'La borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Unidad de medida', descripcion: 'En Maestros > Unidades de Medidas. Cada medida pertenece a una unidad.', ruta: '/ayuda_gestion_unidades_de_medida', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Medidas". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar medidas. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué medidas se ven',    detalle: 'Todas, ordenadas por código y de a 10 por página. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'medidas', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear una medida:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Recorré las páginas y compará el código y la unidad.',
          resultado: 'Si está, usala o corregila con Editar. El sistema no avisa si repetís una medida.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Escribí el código',
          detalle: 'Poné la medida tal como querés leerla, por ejemplo 10 x 24. En las demás pantallas se ve el código, no la descripción.',
          resultado: 'La descripción es opcional y se ve solo en esta lista.' },
        { titulo: 'Elegí la unidad',
          detalle: 'En "Unidad Medida". Tiene que ser la misma unidad que tiene el producto con el que se va a usar.',
          resultado: 'La medida se va a ofrecer con todos los productos de esa unidad.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Un aviso confirma que la medida se creó con éxito y la medida se suma a la lista.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos de la medida', icono: 'arrows-h', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 10 caracteres. Es la medida que se lee en las OT, los remitos y los informes.' },
              { nombre: 'Descripción', detalle: 'Hasta 100 caracteres.' },
              { nombre: 'Unidad Medida', obligatorio: true, detalle: 'Se elige por su código. Define con qué productos se ofrece la medida.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'medidas', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear una medida.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos de la medida.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra la medida.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio.',
          causa: 'Falta el código.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo código no debe contener más de 10 caracteres.',
          causa: 'El código es muy largo.',
          solucion: 'Acortalo y dejá el detalle para la descripción.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'Al crear, puede ser que falte elegir la unidad de medida: el aviso no lo dice.',
          solucion: 'Elegí la unidad y volvé a guardar. Si ya estaba elegida, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar la medida. Puede estar usada en una OT o en un remito.',
          solucion: 'Si ya se usó, dejala en la lista.' },
    ],

    edicion: {
        texto: 'Con Editar corregís los tres datos. Al guardar, un aviso confirma que la medida se editó con éxito.',
        callouts: [
            { tipo: 'warning', titulo: 'El cambio también se ve en lo que ya está cargado',
              contenido: 'Las OT y los remitos que ya usan esa medida pasan a mostrar el código y la unidad nuevos. Si es otra medida, creá una nueva en lugar de editar.' },
        ],
    },

    impacto: [
        { modulo: 'OT', efecto: 'La medida aparece en el campo Medidas cuando se elige un producto de la misma unidad.', reversible: true },
        { modulo: 'Remitos', efecto: 'Aparece en el campo Medidas del bloque Productos, con la misma regla.', reversible: true },
        { modulo: 'Informes de radiografía industrial (RI)', efecto: 'Si su unidad es Cm, aparece en el campo Medida de Placa.', reversible: true },
        { modulo: 'Partes', efecto: 'Si su unidad es Cm, aparece en el campo CM al agregar placas.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y la medida sale de la lista. No hay forma de recuperarla desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Medidas',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Elegí un producto y la medida no aparece',
          causa: 'El producto y la medida tienen unidades distintas.',
          solucion: 'Mirá la unidad de cada uno en Maestros > Productos y Maestros > Medidas, y corregí la que esté mal.' },
        { mensaje: 'No encuentro el buscador',
          causa: 'Esta pantalla no tiene.',
          solucion: 'Recorré las páginas: la lista está ordenada por código.' },
    ],

    faq: [
        { p: '¿Cómo cargo una medida de placa?',
          r: 'Creala con la unidad Cm. En los informes y los partes, la lista de medidas de placa ofrece solo las de esa unidad.' },
        { p: '¿La medida se elige al crear un producto?',
          r: 'No. El producto lleva una unidad. La medida se elige después, al usar el producto en una OT o en un remito.' },
    ],

    relacionados: [
        { titulo: 'Gestionar unidades de medida', ruta: '/ayuda_gestion_unidades_de_medida' },
        { titulo: 'Gestionar productos',          ruta: '/ayuda_gestion_productos' },
        { titulo: 'Remitos',                      ruta: '/ayuda_creacion_remito' },
        { titulo: 'Cómo crear una OT',            ruta: '/crear_ot', permiso: 'enod' },
        { titulo: 'Volver al índice de ayuda',    ruta: '/ayuda_general' },
    ],
};
