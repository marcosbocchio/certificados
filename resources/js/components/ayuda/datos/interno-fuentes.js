export default {
    hero: {
        titulo: 'Interno Fuentes',
        descripcion:
            'Es la lista de las fuentes radiactivas concretas: cada una con su número de serie, su actividad y si está activa. ' +
            'Desde acá las cargás para poder elegirlas después en un interno de equipo.',
    },

    ir_a: {
        label: 'Ir a Interno Fuentes',
        ruta: '/area/enod/interno_fuentes',
        ruta_key: 'pantalla',
        icono: 'dot-circle-o',
        permiso: 'M_interno_fuentes',
    },

    acciones: [
        { icono: 'list',        titulo: 'Ver la actividad de hoy',       detalle: 'La tabla muestra la actividad de cada fuente calculada al día.' },
        { icono: 'plus-circle', titulo: 'Crear un interno de fuente',    detalle: 'Con su número de serie, fecha de evaluación, actividad, foco y tipo de fuente.' },
        { icono: 'edit',        titulo: 'Corregir o dar de baja',        detalle: 'Cambiás el número de serie o el foco, o destildás ACTIVO.' },
        { icono: 'trash',       titulo: 'Eliminar un interno de fuente', detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Fuente', descripcion: 'El tipo de fuente, en Maestros > Fuentes. De ahí sale en cuántos días la actividad baja a la mitad.', ruta: '/ayuda_gestion_fuentes', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Interno Fuentes". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar internos de fuente. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué internos se ven',   detalle: 'Todos, activos o no, de a 10 por página. Los últimos que se cargaron van primero. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'interno-fuentes', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un interno de fuente:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Compará el número de serie con los de la tabla.',
          resultado: 'Si está, usá Editar. El sistema no avisa si repetís un número de serie.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba de la tabla, a la izquierda.',
          resultado: 'Se abre la ventana "Crear", con ACTIVO tildado y Actividad en 100.' },
        { titulo: 'Cargá los datos de la evaluación',
          detalle: 'Completá N° Serie, Fecha Evaluación, Actividad y Foco. La Actividad es la que tenía la fuente en esa fecha.',
          resultado: 'Son la base para calcular la actividad de cada día.' },
        { titulo: 'Elegí la Fuente',
          detalle: 'La lista muestra los códigos cargados en Maestros > Fuentes.',
          resultado: 'Define en cuántos días la actividad baja a la mitad.' },
        { titulo: 'Revisá todo y tocá "Guardar"',
          detalle: 'La fecha, la actividad y la fuente no se pueden cambiar después.',
          resultado: 'Aparece el aviso «Nuevo Interno Fuente creado con éxito» y queda primero en la tabla.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'No te olvides de la Fecha Evaluación',
          texto: 'Si la dejás vacía, el sistema no avisa: guarda una fecha de alrededor de 1970 y la actividad da 0. Como después no se puede corregir, hay que eliminar ese interno y cargarlo de nuevo.' },
    ],

    titulos: { bloques: 'Lo que ves y lo que cargás' },
    bloques: [
        { titulo: 'Las columnas de la tabla', icono: 'table', descripcion: 'Lo que se ve de cada fuente.',
          campos: [
              { nombre: 'N° Serie', detalle: 'El número que identifica a la unidad.' },
              { nombre: 'Fuente', detalle: 'El código del tipo de fuente.' },
              { nombre: 'Actividad', detalle: 'La actividad de hoy, en Ci (curie), con un decimal. No es la inicial.' },
              { nombre: 'Activo S/N', detalle: 'SI o NO.' },
          ] },
        { titulo: 'Al crear', icono: 'dot-circle-o', descripcion: 'Los datos de la ventana Crear.',
          campos: [
              { nombre: 'N° Serie', obligatorio: true, detalle: 'Hasta 45 caracteres.' },
              { nombre: 'ACTIVO', detalle: 'Casilla. Viene tildada.' },
              { nombre: 'Fecha Evaluación', detalle: 'El día en que se midió la actividad. Completala siempre, aunque el sistema te deje guardar sin ella.' },
              { nombre: 'Actividad', detalle: 'La que tenía ese día. Viene en 100: cambiala si no corresponde. Es un número entre 0 y 200.' },
              { nombre: 'Foco', obligatorio: true, detalle: 'El tamaño del foco, con hasta dos decimales. Los informes lo toman de acá.' },
              { nombre: 'Fuente', obligatorio: true, detalle: 'El tipo de fuente, por su código.' },
          ] },
        { titulo: 'Al editar', icono: 'edit', descripcion: 'Solo se cambian tres datos.',
          campos: [
              { nombre: 'N° Serie, ACTIVO y Foco', detalle: 'Se pueden modificar.' },
              { nombre: 'Fecha Evaluación, Act. inicial, Act. Actual y Fuente', detalle: 'Se muestran en gris: son solo de consulta.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'interno-fuentes', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un interno de fuente.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos. Solo deja cambiar N° Serie, ACTIVO y Foco.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el interno. La ventana no dice cuál es: revisá la fila antes de tocarlo.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo N° Serie es obligatorio. / El campo foco es obligatorio. / El campo fuente es obligatorio.',
          causa: 'Falta ese dato.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo curie debe ser un valor entre 0 y 200.',
          causa: 'Es el campo Actividad: el valor está fuera de ese rango.',
          solucion: 'Corregí la Actividad.' },
        { mensaje: 'El campo N° Serie no debe contener más de 45 caracteres.',
          causa: 'El número de serie es muy largo.',
          solucion: 'Acortalo.' },
        { mensaje: 'La actividad da 0 en una fuente recién cargada',
          causa: 'Se guardó sin Fecha Evaluación o sin Actividad.',
          solucion: 'Eliminala y cargala de nuevo con los dos datos.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar.',
          solucion: 'Probá de nuevo. Si sigue igual, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'Suele pasar cuando un equipo o un informe usa o usó esa fuente.',
          solucion: 'No la elimines: destildá ACTIVO con Editar.' },
    ],

    calculos: [
        { que: 'Actividad de hoy', como: 'se calcula sola con la actividad inicial, los días desde la Fecha Evaluación y el T 1/2 del tipo de fuente (los días que tarda en bajar a la mitad).' },
        { que: 'Actividad en los informes', como: 'usa la misma cuenta, pero con la fecha del informe.' },
    ],

    edicion: {
        texto: 'Al guardar una edición aparece el aviso «Interno Fuente editado con éxito». Si está mal la fecha, la actividad inicial o la fuente, hay que cargar un interno nuevo.',
        callouts: [
            { tipo: 'info', titulo: 'Qué pasa si destildás ACTIVO',
              contenido: 'La fuente queda en esta lista con <strong>NO</strong> y deja de ofrecerse en Interno Equipos. El equipo que ya la tenía la conserva hasta que se la cambies.' },
        ],
    },

    impacto: [
        { modulo: 'Interno Equipos', efecto: 'La fuente aparece para elegirla en los equipos RI y RD (radiografía industrial y digital), si está activa. Cada cambio de fuente de un equipo queda anotado en su historial de fuentes.', reversible: true },
        { modulo: 'Informes RI y RD', efecto: 'Al elegir el equipo toman su fuente, su foco y su actividad.', reversible: true },
        { modulo: 'Documentaciones', efecto: 'Se la puede elegir en los documentos de tipo FUENTE, por su número de serie.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Interno Fuentes',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'El tipo que busco no está en la lista Fuente',
          causa: 'Falta cargarlo.',
          solucion: 'Crealo en "MAESTROS > Fuentes", recargá esta pantalla y volvé a tocar Nuevo.' },
        { mensaje: 'La fuente no aparece al cargar o editar un equipo',
          causa: 'Tiene ACTIVO destildado.',
          solucion: 'Tildalo con Editar y recargá la pantalla de Interno Equipos.' },
    ],

    faq: [
        { p: '¿Por qué la actividad cambia si nadie la tocó?',
          r: 'Porque se calcula al día: baja a medida que pasa el tiempo desde la Fecha Evaluación.' },
        { p: '¿Dónde veo en qué equipo está una fuente?',
          r: 'En esta pantalla no figura. En "MAESTROS > Interno Equipos", el botón de historial de cada equipo muestra las fuentes que tuvo y sus fechas.' },
    ],

    relacionados: [
        { titulo: 'Gestionar fuentes',                 ruta: '/ayuda_gestion_fuentes' },
        { titulo: 'Gestionar internos de equipos',     ruta: '/ayuda_gestion_interno_equipos' },
        { titulo: 'Cómo llega un equipo a un informe', ruta: '/ayuda_equipo_en_informe' },
        { titulo: 'Gestionar documentaciones',         ruta: '/ayuda_gestion_documentaciones' },
        { titulo: 'QR y documentación asociada',       ruta: '/ayuda_qr' },
        { titulo: 'Volver al índice de ayuda',         ruta: '/ayuda_general' },
    ],
};
