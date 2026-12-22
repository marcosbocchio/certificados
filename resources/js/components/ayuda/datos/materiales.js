export default {
    hero: {
        titulo: 'Materiales',
        descripcion:
            'Es la lista de los materiales de las piezas que se ensayan. ' +
            'Al cargar un informe se elige uno de estos materiales, por su código.',
    },

    ir_a: {
        label: 'Ir a Materiales',
        ruta: '/area/enod/materiales',
        ruta_key: 'pantalla',
        icono: 'cube',
        permiso: 'M_materiales',
    },

    acciones: [
        { icono: 'search',      titulo: 'Buscar un material',    detalle: 'Por código o por descripción.' },
        { icono: 'plus-circle', titulo: 'Crear un material',     detalle: 'Con su código y su descripción.' },
        { icono: 'edit',        titulo: 'Corregir un material',  detalle: 'Su código o su descripción.' },
        { icono: 'trash',       titulo: 'Eliminar un material',  detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Materiales". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar',  detalle: 'Quienes pueden modificar materiales. El resto ve la lista y puede buscar, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué materiales se ven',  detalle: 'Todos, de a 10 por página. Están ordenados por código de mayor a menor: los que empiezan con Z van antes que los que empiezan con A.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'materiales', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un material:',
    pasos: [
        { titulo: 'Buscá si ya existe',
          detalle: 'Escribí parte del código o de la descripción en Buscar y tocá la lupa o Enter.',
          resultado: 'Si está, usalo o corregilo con Editar. El sistema no avisa si repetís un código.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Completá código y descripción',
          detalle: 'Usá un código que se entienda solo: al cargar un informe se ve el código, no la descripción.',
          resultado: 'Con esos dos datos ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Registro guardado con éxito.» y el material se suma a la lista.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos del material', icono: 'cube', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 15 caracteres. Es lo que se elige en los informes.' },
              { nombre: 'Descripción', obligatorio: true, detalle: 'Hasta 100 caracteres.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'materiales', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un material.' },
        { label: 'Buscar',   icono: 'search',      estilo: '',     descripcion: 'Filtra por código o descripción. También funciona con Enter. Con el cuadro vacío vuelve a mostrar todos.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con el código y la descripción.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el material.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio. / El campo descripción es obligatorio.',
          causa: 'Falta ese dato.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo código no debe contener más de 15 caracteres.',
          causa: 'El código es muy largo.',
          solucion: 'Acortalo y dejá el detalle para la descripción.' },
        { mensaje: 'Otro usuario modificó el registro que intenta actualizar, recargue la página y vuelva a intentarlo',
          causa: 'Alguien guardó cambios en ese material después de que abriste la lista.',
          solucion: 'Recargá la pantalla, fijate cómo quedó y volvé a editarlo si hace falta.' },
        { mensaje: 'Toqué Guardar en un material nuevo y no pasó nada',
          causa: 'El sistema no pudo guardarlo, y en este caso la ventana no muestra ningún aviso.',
          solucion: 'Probá de nuevo. Si sigue igual, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el material. Puede estar usado en un informe.',
          solucion: 'Si ya se usó, dejalo en la lista.' },
    ],

    edicion: {
        texto: 'Con Editar cambiás el código y la descripción. Al guardar aparece el aviso «Registro editado con éxito.».',
        callouts: [
            { tipo: 'warning', titulo: 'El cambio también se ve en los informes ya cargados',
              contenido: 'Los informes que usan ese material pasan a mostrar el dato nuevo, también en su PDF. Si es otro material, creá uno nuevo en lugar de editar.' },
        ],
    },

    impacto: [
        { modulo: 'Informes', efecto: 'El material aparece en el campo Material de los informes y en el segundo Material, que es opcional.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el material sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Materiales',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No encuentro un material en la lista',
          causa: 'Está en otra página, o quedó texto escrito en el buscador.',
          solucion: 'Buscalo por una parte de su código. Para ver todos, borrá el texto y tocá la lupa.' },
        { mensaje: 'El material nuevo no aparece en el informe',
          causa: 'Tenías abierto el informe antes de crear el material.',
          solucion: 'Volvé a abrir el informe. Lo que no hayas guardado se pierde, así que conviene crear el material antes.' },
    ],

    faq: [
        { p: 'La pieza une dos materiales distintos, ¿cómo lo cargo?',
          r: 'Cargá acá los dos por separado. En el informe elegís uno en Material y el otro en el segundo campo Material.' },
        { p: '¿Los materiales se eligen en Productos o en la OT (orden de trabajo)?',
          r: 'No. Se eligen al cargar los informes.' },
    ],

    relacionados: [
        { titulo: 'Creación de informes',       ruta: '/generar_informes', permiso: 'enod' },
        { titulo: 'Gestionar normas',           ruta: '/ayuda_gestion_normas' },
        { titulo: 'Gestionar productos',        ruta: '/ayuda_gestion_productos' },
        { titulo: 'Volver al índice de ayuda',  ruta: '/ayuda_general' },
    ],
};
