// Las 3 pantallas de normas son iguales salvo el buscador, los avisos y dónde se usa cada norma.
const PANTALLAS = {
    ensayo: {
        menu: 'Norma ensayos', singular: 'norma de ensayo', creada: 'Norma de ensayo creada con éxito', editada: 'Norma de ensayo editada con éxito', valida: true,
        uso: [
            { modulo: 'OT (orden de trabajo)', efecto: 'La norma aparece en el campo Norma Ensayos, al agregar un servicio a la OT.', reversible: true },
            { modulo: 'Informes', efecto: 'Aparece en el campo Norma Ensayo de los informes.', reversible: true },
        ],
    },
    evaluacion: {
        menu: 'Norma Evaluaciones', singular: 'norma de evaluación', creada: 'Norma de evaluación creada con éxito', editada: 'Norma de evaluación editada con éxito', valida: true,
        uso: [
            { modulo: 'OT (orden de trabajo)', efecto: 'La norma aparece en el campo Norma Evaluación, al agregar un servicio a la OT.', reversible: true },
            { modulo: 'Informes', efecto: 'Aparece en el campo Norma Evaluación de los informes.', reversible: true },
        ],
    },
    fabricacion: {
        menu: 'Normas Fabricación', singular: 'norma de fabricación', creada: 'Norma de fabricación creada con éxito', editada: 'Norma de fabricación editada con éxito', buscador: true,
        uso: [
            { modulo: 'Informes de ultrasonido, técnica ME', efecto: 'La norma aparece en el campo Norma Fabricación de la ventana "Agregar Detalles". Esa ventana está solo en algunos informes, y el campo no aparece en los de tipo Linea.', reversible: true },
        ],
    },
};

const porPantalla = armar => Object.keys(PANTALLAS).reduce((r, id) => Object.assign(r, { [id]: armar(PANTALLAS[id]) }), {});

export default {
    hero: {
        titulo: 'Normas',
        descripcion:
            'Las normas se cargan en tres pantallas parecidas: ensayo, evaluación y fabricación. ' +
            'Elegí abajo la que necesitás: cada una alimenta campos distintos.',
    },

    variantes: [
        { id: 'ensayo', label: 'Norma ensayos', demoProps: { entidad: 'norma-ensayos', vista: 'formulario' },
          hero: { titulo: 'Normas: Norma ensayos', descripcion: 'Es la lista de las normas de ensayo. Se eligen al agregar servicios a una OT (orden de trabajo) y al cargar informes. Las normas de evaluación y de fabricación tienen su propia pantalla: elegila abajo.' } },
        { id: 'evaluacion', label: 'Norma Evaluaciones', demoProps: { entidad: 'norma-evaluaciones', vista: 'formulario' },
          hero: { titulo: 'Normas: Norma Evaluaciones', descripcion: 'Es la lista de las normas de evaluación. Se eligen al agregar servicios a una OT (orden de trabajo) y al cargar informes. Las normas de ensayo y de fabricación tienen su propia pantalla: elegila abajo.' } },
        { id: 'fabricacion', label: 'Normas Fabricación', demoProps: { entidad: 'normas-fabricacion', vista: 'formulario' },
          hero: { titulo: 'Normas: Normas Fabricación', descripcion: 'Es la lista de las normas de fabricación. Se usan solo en algunos informes de ultrasonido. Las normas de ensayo y de evaluación tienen su propia pantalla: elegila abajo.' } },
    ],

    acciones: porPantalla(p => [
        ...(p.buscador
            ? [{ icono: 'search', titulo: 'Buscar una norma', detalle: 'Por código o por descripción.' }]
            : [{ icono: 'list', titulo: 'Ver las normas', detalle: 'Con su código y su descripción.' }]),
        { icono: 'plus-circle', titulo: 'Crear una norma',    detalle: 'Con su código y, si querés, una descripción.' },
        { icono: 'edit',        titulo: 'Corregir una norma', detalle: 'Su código o su descripción.' },
        { icono: 'trash',       titulo: 'Eliminar una norma', detalle: 'La borra de la lista. No se puede deshacer.' },
    ]),

    acceso: porPantalla(p => ({
        texto: 'Entrás desde el menú lateral, en "MAESTROS > ' + p.menu + '". La opción aparece solo si tu usuario la tiene habilitada. Cada una de las tres pantallas se habilita por separado.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar esta lista de normas. El resto la ve, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué normas se ven',     detalle: 'Todas, ordenadas por código y de a 10 por página.' + (p.buscador ? '' : ' Esta pantalla no tiene buscador.') },
        ],
    })),

    demos: [
        { despues_de: 'acceso', variante: 'ensayo',      componente: 'ayuda-demo-maestros', props: { entidad: 'norma-ensayos', vista: 'listado' },      titulo: 'Así se ve el listado' },
        { despues_de: 'acceso', variante: 'evaluacion',  componente: 'ayuda-demo-maestros', props: { entidad: 'norma-evaluaciones', vista: 'listado' }, titulo: 'Así se ve el listado' },
        { despues_de: 'acceso', variante: 'fabricacion', componente: 'ayuda-demo-maestros', props: { entidad: 'normas-fabricacion', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear una norma:',
    pasos: porPantalla(p => [
        { titulo: 'Fijate si ya existe',
          detalle: p.buscador ? 'Escribí parte del código en Buscar y tocá la lupa o Enter.' : 'Recorré las páginas: la lista está ordenada por código.',
          resultado: 'Si está, usala o corregila con Editar. El sistema no avisa si repetís un código.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Completá el código y la descripción',
          detalle: 'El código es lo que se ve cuando la norma queda elegida. La descripción aparece debajo, al abrir la lista.',
          resultado: 'Con el código cargado ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «' + p.creada + '» y la norma se suma a la lista.' },
    ]),

    titulos: { bloques: 'Los campos del formulario' },
    bloques: porPantalla(p => [
        { titulo: 'Datos de la norma', icono: 'book', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Código', obligatorio: true,
                detalle: 'Hasta 30 caracteres. Es el nombre corto con el que se la elige.' + (p.valida ? '' : ' Esta pantalla no te avisa si lo dejás vacío: revisalo antes de guardar.') },
              { nombre: 'Descripción', detalle: 'Hasta 100 caracteres. Sirve para distinguir normas con códigos parecidos.' },
          ] },
    ]),

    demo: 'ayuda-demo-maestros',

    botones: porPantalla(p => [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear una norma.' },
        ...(p.buscador ? [{ label: 'Buscar', icono: 'search', estilo: '', descripcion: 'Filtra por código o descripción. También funciona con Enter. Con el cuadro vacío vuelve a mostrar todas.' }] : []),
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con el código y la descripción.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra la norma.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ]),

    errores: porPantalla(p => [
        ...(p.valida ? [
            { mensaje: 'El campo código es obligatorio.',
              causa: 'Falta el código.',
              solucion: 'Completalo y volvé a guardar.' },
            { mensaje: 'El campo código no debe contener más de 30 caracteres.',
              causa: 'El código es muy largo. Hay un aviso parecido para la descripción, que admite hasta 100.',
              solucion: 'Acortalo y dejá el detalle para la descripción.' },
        ] : []),
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar la norma.',
          solucion: (p.valida ? 'Revisá los datos' : 'Fijate que el código esté completo') + ' y probá de nuevo. Si sigue, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar la norma. Puede estar usada en ' + (p.valida ? 'una OT o en un informe.' : 'un informe.'),
          solucion: 'Si ya se usó, dejala en la lista.' },
    ]),

    edicion: porPantalla(p => ({
        texto: 'Con Editar cambiás el código y la descripción. Al guardar aparece el aviso «' + p.editada + '».',
        callouts: [
            { tipo: 'warning', titulo: 'El cambio también se ve en lo que ya está cargado',
              contenido: 'Lo que ya usa esa norma pasa a mostrar los datos nuevos. Usá <strong>Editar</strong> para corregir un error. Si es otra norma u otra versión, creá una nueva.' },
        ],
    })),

    impacto: porPantalla(p => [
        ...p.uso,
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y la norma sale de la lista. No hay forma de recuperarla desde la pantalla.', reversible: false },
    ]),

    no_veo: porPantalla(p => [
        { mensaje: 'No veo MAESTROS > ' + p.menu,
          causa: 'Tu usuario no tiene habilitada esta pantalla. Puede tener habilitada otra de las tres.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        ...(p.buscador ? [] : [
            { mensaje: 'No encuentro el buscador',
              causa: 'Esta pantalla no tiene. De las tres, solo Normas Fabricación permite buscar.',
              solucion: 'Recorré las páginas: la lista está ordenada por código.' },
        ]),
        { mensaje: 'La norma no aparece donde la necesito',
          causa: 'Está cargada en otra de las tres pantallas, o tenías abierto el formulario antes de crearla.',
          solucion: 'Revisá que esté en ' + p.menu + ' y volvé a abrir el formulario.' },
    ]),

    faq: porPantalla(p => [
        { p: '¿Tengo que cargar la misma norma en más de una pantalla?',
          r: 'Sí, si la usás en más de un campo. Cada campo ofrece solo las normas de su propia pantalla.' },
        ...(p.valida ? [
            { p: '¿Dónde se elige una ' + p.singular + '?',
              r: 'En la OT, al agregar un servicio (es opcional), y en los informes. En las pantallas de Servicios y Productos no se eligen normas.' },
        ] : [
            { p: '¿Por qué no la veo al crear una OT?',
              r: 'Porque la OT (orden de trabajo) pide normas de ensayo y de evaluación. Las de fabricación se usan solo en algunos informes de ultrasonido.' },
        ]),
    ]),

    // "Ir a…" admite una sola pantalla: acá van las tres, cada una con su propio acceso.
    relacionados: [
        { titulo: 'Ir a la pantalla Norma ensayos',       ruta: '/area/enod/norma_ensayos',         ruta_key: 'ensayo',      permiso: 'M_normas_ensayo' },
        { titulo: 'Ir a la pantalla Norma Evaluaciones',  ruta: '/area/enod/norma_evaluaciones',    ruta_key: 'evaluacion',  permiso: 'M_normas_eval' },
        { titulo: 'Ir a la pantalla Normas Fabricación',  ruta: '/area/enod/normas_fabricaciontos', ruta_key: 'fabricacion', permiso: 'M_normas_fabricacion' },
        { titulo: 'Cómo crear una OT',                    ruta: '/crear_ot', permiso: 'enod' },
        { titulo: 'Creación de informes',                 ruta: '/generar_informes', permiso: 'enod' },
        { titulo: 'Gestionar servicios',                  ruta: '/ayuda_gestion_servicios' },
        { titulo: 'Volver al índice de ayuda',            ruta: '/ayuda_general' },
    ],
};
