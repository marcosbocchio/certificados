export default {
    hero: {
        titulo: 'Unidades de Medidas',
        descripcion:
            'Es la lista de las unidades en que se mide o se cuenta, como metro, hora o centímetro. ' +
            'Cada producto, cada servicio y cada medida lleva una de estas unidades.',
    },

    ir_a: {
        label: 'Ir a Unidades de Medidas',
        ruta: '/area/enod/unidades-medidas',
        ruta_key: 'pantalla',
        icono: 'balance-scale',
        permiso: 'M_unidades_medida',
    },

    acciones: [
        { icono: 'list',        titulo: 'Ver las unidades',     detalle: 'Con su código y su descripción.' },
        { icono: 'plus-circle', titulo: 'Crear una unidad',     detalle: 'Con su código y, si querés, una descripción.' },
        { icono: 'edit',        titulo: 'Corregir una unidad',  detalle: 'Su código o su descripción.' },
        { icono: 'trash',       titulo: 'Eliminar una unidad',  detalle: 'La borra de la lista. No se puede deshacer.' },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Unidades de Medidas". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar unidades de medida. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué unidades se ven',   detalle: 'Todas, ordenadas por código y de a 10 por página. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'unidades-medida', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear una unidad:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Recorré la lista, que está ordenada por código.',
          resultado: 'Si está, usala. El sistema no avisa si repetís una unidad.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Completá el código y la descripción',
          detalle: 'El código es lo que se ve al elegir la unidad en las demás pantallas.',
          resultado: 'Con el código cargado ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Un aviso confirma que la unidad se creó con éxito y la unidad se suma a la lista.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos de la unidad', icono: 'balance-scale', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 10 caracteres.' },
              { nombre: 'Descripción', detalle: 'Hasta 100 caracteres. Al elegir la unidad en otra pantalla no se ve: solo aparece el código.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'unidades-medida', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear una unidad.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con el código y la descripción.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra la unidad.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio.',
          causa: 'Falta el código.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo código no debe contener más de 10 caracteres.',
          causa: 'El código es muy largo.',
          solucion: 'Acortalo y dejá el nombre completo para la descripción.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar la unidad.',
          solucion: 'Revisá los datos y probá de nuevo. Si sigue, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar la unidad. Puede tener productos, servicios o medidas.',
          solucion: 'Si está en uso, dejala en la lista.' },
    ],

    edicion: {
        texto: 'Con Editar cambiás el código y la descripción. Al guardar, un aviso confirma que la unidad se editó con éxito.',
        callouts: [
            { tipo: 'warning', titulo: 'No cambies el código de las unidades que el sistema reconoce',
              contenido: 'Algunos cálculos y listas dependen del código escrito tal cual: <strong>Metro</strong>, <strong>Hora</strong>, <strong>Dia</strong>, <strong>Mes</strong>, <strong>Km</strong> y <strong>Visita</strong> en los partes; <strong>Cm</strong> en las medidas de placa; y las comillas <strong>"</strong> (pulgadas) en los certificados. Si cambiás uno de esos códigos, el sistema deja de reconocer la unidad. La descripción sí la podés corregir.' },
        ],
    },

    impacto: [
        { modulo: 'Productos, Servicios y Medidas', efecto: 'La unidad aparece en el campo Unidad Medida de las tres pantallas, por su código.', reversible: true },
        { modulo: 'OT (órdenes de trabajo) y remitos', efecto: 'Al elegir un producto, se ofrecen las medidas que tienen su misma unidad.', reversible: true },
        { modulo: 'Partes', efecto: 'La unidad de cada servicio define cómo se propone su cantidad. Por ejemplo, en Metro el parte calcula los metros.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y la unidad sale de la lista. No hay forma de recuperarla desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Unidades de Medidas',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'La unidad nueva no aparece al crear un producto o un servicio',
          causa: 'Tenías abierta esa pantalla antes de crear la unidad.',
          solucion: 'Recargá la pantalla y volvé a tocar Nuevo.' },
        { mensaje: 'No encuentro el buscador',
          causa: 'Esta pantalla no tiene.',
          solucion: 'Recorré las páginas: la lista está ordenada por código.' },
    ],

    faq: [
        { p: '¿Qué diferencia hay entre una unidad y una medida?',
          r: 'La unidad dice en qué se mide, por ejemplo Cm. La medida es un valor concreto en esa unidad, por ejemplo 10 x 24, y se carga en Maestros > Medidas.' },
        { p: '¿Puedo crear "Metros" si ya existe "Metro"?',
          r: 'No conviene. Los partes calculan los metros solo cuando el código es Metro. Un servicio con otro código no los calcula.' },
    ],

    relacionados: [
        { titulo: 'Gestionar medidas',          ruta: '/ayuda_gestion_medidas' },
        { titulo: 'Gestionar productos',        ruta: '/ayuda_gestion_productos' },
        { titulo: 'Gestionar servicios',        ruta: '/ayuda_gestion_servicios' },
        { titulo: 'Volver al índice de ayuda',  ruta: '/ayuda_general' },
    ],
};
