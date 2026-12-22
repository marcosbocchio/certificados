export default {
    hero: {
        titulo: 'Servicios',
        descripcion:
            'Es la lista de los servicios que presta Enod, cada uno con su método de ensayo y su unidad. ' +
            'Los servicios de una OT (orden de trabajo) definen qué informes se pueden crear en ella.',
    },

    ir_a: {
        label: 'Ir a Servicios',
        ruta: '/area/enod/servicios',
        ruta_key: 'pantalla',
        icono: 'wrench',
        permiso: 'M_servicios',
    },

    acciones: [
        { icono: 'search',      titulo: 'Buscar un servicio',    detalle: 'Por código, descripción o método de ensayo.' },
        { icono: 'plus-circle', titulo: 'Crear un servicio',     detalle: 'Con su código, su unidad y su método de ensayo.' },
        { icono: 'edit',        titulo: 'Corregir un servicio',  detalle: 'Cualquiera de sus datos.' },
        { icono: 'trash',       titulo: 'Eliminar un servicio',  detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Unidad de medida', descripcion: 'En Maestros > Unidades de Medidas. Es la unidad en que se cuenta el servicio.', ruta: '/ayuda_gestion_unidades_de_medida', critico: true },
        { entidad: 'Método de ensayo', descripcion: 'Se elige de una lista, por ejemplo RI (radiografía industrial) o US (ultrasonido). Esa lista no se modifica desde esta pantalla.', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Servicios". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar servicios. El resto ve la lista y puede buscar, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué servicios se ven',  detalle: 'Todos, ordenados por código y de a 10 por página.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'servicios', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un servicio:',
    pasos: [
        { titulo: 'Buscá si ya existe',
          detalle: 'Escribí parte del código, la descripción o el método en Buscar y tocá la lupa o Enter.',
          resultado: 'Si está, usalo o corregilo con Editar. El código no se puede repetir.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Escribí el código y la descripción',
          detalle: 'El código tiene hasta 4 caracteres. Cargá siempre la descripción, aunque no sea obligatoria: en la OT el servicio se elige por ella.',
          resultado: 'Sin descripción, el servicio no se puede reconocer en la lista de la OT.' },
        { titulo: 'Elegí la unidad y el método',
          detalle: 'En "Unidad Medida" y "Método Ensayo". Los dos son obligatorios.',
          resultado: 'El método define qué tipo de informe habilita el servicio.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Nuevo servicio creado con éxito» y el servicio se suma a la lista, con el código en mayúsculas.' },
    ],
    pasos_callouts: [
        { tipo: 'info', titulo: 'No repitas la descripción de otro servicio',
          texto: 'Los partes distinguen los servicios por su descripción. Si dos se llaman igual, el parte los toma como uno solo.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos del servicio', icono: 'wrench', descripcion: 'Son los mismos al crear y al editar, y son las cuatro columnas del listado.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 4 caracteres. No se puede repetir y se guarda en mayúsculas. Es la sigla del servicio en el PDF del certificado.' },
              { nombre: 'Descripción', detalle: 'Hasta 100 caracteres. Es el nombre que se ve en las OT y en los partes.' },
              { nombre: 'Unidad Medida', obligatorio: true, detalle: 'Se elige por su código. De ella depende cómo el parte propone la cantidad.' },
              { nombre: 'Método Ensayo', obligatorio: true, detalle: 'Se elige por su sigla, con la descripción debajo.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'servicios', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un servicio.' },
        { label: 'Buscar',   icono: 'search',      estilo: '',     descripcion: 'Filtra por código, descripción o método de ensayo. También funciona con Enter. Con el cuadro vacío vuelve a mostrar todos.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos del servicio.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el servicio. La confirmación no muestra cuál es: fijate bien en qué fila tocaste.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El valor del campo código ya está en uso.',
          causa: 'Otro servicio tiene ese código.',
          solucion: 'Buscá ese código en la lista. Si es el mismo servicio, usalo; si no, elegí otro código.' },
        { mensaje: 'El campo … es obligatorio.',
          causa: 'Falta el código, la unidad de medida o el método de ensayo.',
          solucion: 'Completá el campo que nombra el aviso.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar el servicio.',
          solucion: 'Revisá los datos y probá de nuevo. Si sigue, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el servicio. Puede estar usado en una OT, un parte o un certificado.',
          solucion: 'Si ya se usó, dejalo en la lista.' },
    ],

    edicion: {
        texto: 'Con Editar corregís los cuatro datos. Al guardar, un aviso confirma que el servicio se editó con éxito.',
        callouts: [
            { tipo: 'warning', titulo: 'El cambio alcanza a las OT que ya usan el servicio',
              contenido: 'Si cambiás el <strong>método</strong>, cambian los informes que se pueden crear en esas OT. Si cambiás la <strong>unidad</strong>, los partes nuevos proponen la cantidad de otra manera. Si es otro servicio, creá uno nuevo en lugar de editar.' },
        ],
    },

    impacto: [
        { modulo: 'OT', efecto: 'El servicio aparece en el campo Servicios de la OT, por su descripción.', reversible: true },
        { modulo: 'Informes', efecto: 'Cuando la OT tiene el servicio, su método aparece en "Agregar Informes".', reversible: true },
        { modulo: 'Partes', efecto: 'Los servicios de la OT se usan en los partes, con su unidad. Por ejemplo, si la unidad es Metro, el parte calcula los metros.', reversible: true },
        { modulo: 'Certificados', efecto: 'El código del servicio aparece como sigla en el PDF del certificado.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el servicio sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Servicios',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Busco por la unidad y no encuentra nada',
          causa: 'El buscador no mira la unidad de medida.',
          solucion: 'Buscá por código, descripción o método de ensayo.' },
        { mensaje: 'Falta un método en "Agregar Informes"',
          causa: 'La OT no tiene ningún servicio de ese método.',
          solucion: 'Editá la OT y agregale un servicio de ese método. Si no existe, crealo primero acá.' },
    ],

    faq: [
        { p: '¿Las normas se cargan en el servicio?',
          r: 'No. La norma de ensayo y la de evaluación se eligen en la OT, al agregar el servicio, y en cada informe.' },
        { p: '¿Puede haber varios servicios con el mismo método?',
          r: 'Sí. Por ejemplo, uno que se cuenta por metro y otro por día. Dales códigos y descripciones distintos.' },
    ],

    relacionados: [
        { titulo: 'Cómo crear una OT',             ruta: '/crear_ot', permiso: 'enod' },
        { titulo: 'Creación de informes',          ruta: '/generar_informes', permiso: 'enod' },
        { titulo: 'Gestionar unidades de medida',  ruta: '/ayuda_gestion_unidades_de_medida' },
        { titulo: 'Gestionar normas',              ruta: '/ayuda_gestion_normas' },
        { titulo: 'Volver al índice de ayuda',     ruta: '/ayuda_general' },
    ],
};
