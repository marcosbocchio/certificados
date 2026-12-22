export default {
    hero: {
        titulo: 'Fuentes',
        descripcion:
            'Es la lista de los tipos de fuente radiactiva, por ejemplo Iridio 192. ' +
            'Cada tipo guarda en cuántos días su actividad baja a la mitad. Las unidades concretas, con su número de serie, se cargan en Interno Fuentes.',
    },

    ir_a: {
        label: 'Ir a Fuentes',
        ruta: '/area/enod/fuentes',
        ruta_key: 'pantalla',
        icono: 'sun-o',
        permiso: 'M_fuentes',
    },

    acciones: [
        { icono: 'list',        titulo: 'Ver los tipos de fuente',    detalle: 'Con su código y su descripción.' },
        { icono: 'plus-circle', titulo: 'Crear un tipo de fuente',    detalle: 'Con código, descripción y T 1/2.' },
        { icono: 'edit',        titulo: 'Corregir un tipo de fuente', detalle: 'Cualquiera de esos tres datos.' },
        { icono: 'trash',       titulo: 'Eliminar un tipo de fuente', detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Fuentes". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar fuentes. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué fuentes se ven',    detalle: 'Todas, de a 10 por página y ordenadas por código. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'fuentes', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un tipo de fuente:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Recorré la lista y sus páginas.',
          resultado: 'Si está, usá esa. El sistema no avisa si repetís un código.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba de la tabla, a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Completá el código y el T 1/2',
          detalle: 'La descripción es opcional. El T 1/2 va en días y sin la palabra "días": por ejemplo, 74 para Iridio 192.',
          resultado: 'Con esos dos datos ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Fuente creada con éxito» y la fuente se suma a la lista.' },
        { titulo: 'Cargá la unidad en Interno Fuentes',
          detalle: 'Entrá a "MAESTROS > Interno Fuentes" y creá una con este tipo.',
          resultado: 'Recién ahí se la puede elegir en un equipo.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos de la fuente', icono: 'sun-o', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 20 caracteres. Es lo que se ve en Interno Fuentes, en Interno Equipos y en los informes.' },
              { nombre: 'Descripción', detalle: 'Hasta 100 caracteres.' },
              { nombre: 'T 1/2', obligatorio: true, detalle: 'Los días que tarda la actividad en bajar a la mitad. Es un número entre 1 y 200. La pantalla no lo marca con asterisco, pero sin él no se guarda. No se ve en la tabla: para revisarlo, tocá Editar.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'fuentes', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un tipo de fuente.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos cargados.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra la fuente. La ventana no dice cuál es: revisá la fila antes de tocarlo.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio. / El campo T 1/2 es obligatorio.',
          causa: 'Falta ese dato.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo T 1/2 debe ser un número. / El campo T 1/2 debe ser un valor entre 1 y 200.',
          causa: 'Escribiste letras o un valor fuera de ese rango.',
          solucion: 'Cargá solo el número de días.' },
        { mensaje: 'El campo código no debe contener más de 20 caracteres. / El campo descripción no debe contener más de 100 caracteres.',
          causa: 'El texto es muy largo.',
          solucion: 'Acortalo.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar.',
          solucion: 'Probá de nuevo. Si sigue igual, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'Suele pasar cuando hay unidades de ese tipo cargadas en Interno Fuentes.',
          solucion: 'Dejala en la lista: esas unidades la necesitan.' },
    ],

    calculos: [
        { que: 'Actividad de cada fuente', como: 'el sistema la calcula con la actividad inicial de la unidad, los días que pasaron desde su fecha de evaluación y el T 1/2 que se carga acá. Por ejemplo, con T 1/2 en 74, una actividad inicial de 100 Ci (curie) queda en 50 Ci a los 74 días.' },
    ],

    edicion: {
        texto: 'Con Editar cambiás el código, la descripción o el T 1/2. Al guardar aparece el aviso «Fuente editada con éxito».',
        callouts: [
            { tipo: 'warning', titulo: 'Cambiar el T 1/2 cambia la actividad en todos lados',
              contenido: 'La actividad se vuelve a calcular para <strong>todas</strong> las unidades de ese tipo. También cambia en el PDF de los informes RI y RD (radiografía industrial y digital) que ya las usaron.' },
        ],
    },

    impacto: [
        { modulo: 'Interno Fuentes', efecto: 'El tipo aparece en el campo Fuente al crear una unidad.', reversible: true },
        { modulo: 'Informes RI y RD', efecto: 'Muestran el código de la fuente y la actividad calculada con su T 1/2.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y la fuente sale de la lista. No hay forma de recuperarla desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Fuentes',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'La fuente nueva no aparece al cargar un equipo',
          causa: 'En el equipo se elige la unidad, no el tipo.',
          solucion: 'Creá primero la unidad en "MAESTROS > Interno Fuentes".' },
    ],

    faq: [
        { p: '¿Qué diferencia hay entre Fuentes e Interno Fuentes?',
          r: 'En Fuentes está el tipo, una sola vez. En Interno Fuentes está cada unidad de ese tipo, con su número de serie, su fecha de evaluación y su actividad.' },
        { p: '¿Cargo una fuente nueva cada vez que llega una unidad del mismo tipo?',
          r: 'No. Usá el tipo que ya existe y creá la unidad en Interno Fuentes.' },
    ],

    relacionados: [
        { titulo: 'Gestionar internos de fuente',      ruta: '/ayuda_gestion_interno_fuente' },
        { titulo: 'Gestionar internos de equipos',     ruta: '/ayuda_gestion_interno_equipos' },
        { titulo: 'Cómo llega un equipo a un informe', ruta: '/ayuda_equipo_en_informe' },
        { titulo: 'Volver al índice de ayuda',         ruta: '/ayuda_general' },
    ],
};
