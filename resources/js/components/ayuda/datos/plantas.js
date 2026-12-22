export default {
    hero: {
        titulo: 'Plantas',
        descripcion:
            'Es la lista de las plantas de cada cliente. ' +
            'Las que cargás acá se eligen después en los informes y en los partes manuales de ese cliente.',
    },

    ir_a: {
        label: 'Ir a Plantas',
        ruta: '/area/enod/plantas',
        ruta_key: 'pantalla',
        icono: 'industry',
        permiso: 'M_plantas',
    },

    acciones: [
        { icono: 'building',    titulo: 'Elegir un cliente',    detalle: 'La tabla muestra solo las plantas del cliente elegido.' },
        { icono: 'plus-circle', titulo: 'Crear una planta',     detalle: 'Con su código y su nombre.' },
        { icono: 'edit',        titulo: 'Corregir una planta',  detalle: 'Su código o su nombre.' },
        { icono: 'trash',       titulo: 'Eliminar una planta',  detalle: 'La borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Cliente', descripcion: 'En Maestros > Clientes. Cada planta pertenece a un cliente.', ruta: '/ayuda_gestion_cliente', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Plantas". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar soldadores: las dos pantallas usan el mismo acceso. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué plantas se ven',    detalle: 'Las del cliente elegido, de a 10 por página. Las últimas que se cargaron van primero. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'plantas', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear una planta:',
    pasos: [
        { titulo: 'Elegí el cliente',
          detalle: 'En la lista "SELECCIONE EL CLIENTE".',
          resultado: 'La tabla muestra las plantas de ese cliente. Si está vacía, todavía no tiene ninguna.' },
        { titulo: 'Fijate si ya existe',
          detalle: 'Compará el código y el nombre con los de la tabla.',
          resultado: 'Si está, usá Editar. El sistema no avisa si repetís un código.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba de la tabla, a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Completá código y nombre',
          detalle: 'Usá un código fácil de reconocer: es lo que se ve al elegir la planta en un informe.',
          resultado: 'Con esos dos datos ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Planta creada con éxito» y la planta queda primera en la tabla.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Primero el cliente, después Nuevo',
          texto: 'El botón Nuevo está habilitado aunque no hayas elegido un cliente. Revisá que esté elegido el correcto: la planta queda asociada a ese, y con Editar no se puede cambiar.' },
    ],

    titulos: { bloques: 'Lo que cargás en la pantalla' },
    bloques: [
        { titulo: 'Arriba de la tabla', icono: 'building', descripcion: 'Define de quién son las plantas.',
          campos: [
              { nombre: 'Seleccione el cliente', obligatorio: true, detalle: 'Se elige por su nombre.' },
          ] },
        { titulo: 'En la ventana', icono: 'industry', descripcion: 'Los datos de la planta.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 10 caracteres.' },
              { nombre: 'Nombre', obligatorio: true, detalle: 'Hasta 100 caracteres.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'plantas', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear una planta del cliente elegido.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con el código y el nombre.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra la planta.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio. / El campo nombre es obligatorio.',
          causa: 'Falta ese dato.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo código no debe contener más de 10 caracteres.',
          causa: 'El código es muy largo.',
          solucion: 'Acortalo y dejá el detalle para el nombre.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar. Puede pasar si no elegiste un cliente.',
          solucion: 'Cerrá la ventana, elegí el cliente y probá de nuevo.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar la planta.',
          solucion: 'Fijate si se usa en algún informe. Si se usa, dejala en la lista.' },
    ],

    edicion: {
        texto: 'Con Editar cambiás el código y el nombre. Al guardar aparece el aviso «Planta editada con éxito». Si la cargaste en el cliente equivocado, eliminala y creala en el correcto.',
    },

    impacto: [
        { modulo: 'Informes', efecto: 'La planta aparece en el campo Planta de los informes de ese cliente, por su código.', reversible: true },
        { modulo: 'Partes manuales', efecto: 'Aparece en el campo Planta, también por su código. Se pueden elegir hasta dos.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y la planta sale de la lista. No hay forma de recuperarla desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Plantas',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que te habilite a modificar soldadores: es el mismo acceso que usa Plantas.' },
        { mensaje: 'La tabla está vacía',
          causa: 'No elegiste un cliente o ese cliente no tiene plantas.',
          solucion: 'Elegí el cliente arriba de la tabla.' },
        { mensaje: 'La planta no aparece al cargar un informe',
          causa: 'Está cargada en otro cliente. El informe ofrece solo las plantas del cliente de la OT (orden de trabajo).',
          solucion: 'Fijate cuál es el cliente de la OT y cargá la planta en ese cliente.' },
    ],

    faq: [
        { p: 'Dos clientes trabajan en la misma planta, ¿la cargo dos veces?',
          r: 'Sí. Cada planta pertenece a un solo cliente, así que hay que cargarla en los dos.' },
        { p: 'En un informe de radiografía el campo Planta está bloqueado, ¿por qué?',
          r: 'Se bloquea cuando el informe es de gasoducto.' },
    ],

    relacionados: [
        { titulo: 'Gestionar clientes',          ruta: '/ayuda_gestion_cliente' },
        { titulo: 'Creación de informes',        ruta: '/generar_informes', permiso: 'enod' },
        { titulo: 'Gestionar soldadores',        ruta: '/ayuda_gestion_soldadores' },
        { titulo: 'Gestionar comitentes',        ruta: '/ayuda_gestion_comitente' },
        { titulo: 'Volver al índice de ayuda',   ruta: '/ayuda_general' },
    ],
};
