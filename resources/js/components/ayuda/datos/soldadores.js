export default {
    hero: {
        titulo: 'Soldadores',
        descripcion:
            'Es la lista de los soldadores de cada cliente. ' +
            'Desde acá los cargás para poder asignarlos después a una OT (orden de trabajo) y usarlos en sus informes.',
    },

    ir_a: {
        label: 'Ir a Soldadores',
        ruta: '/area/enod/soldadores',
        ruta_key: 'pantalla',
        icono: 'fire',
        permiso: 'M_soldadores',
    },

    acciones: [
        { icono: 'building',    titulo: 'Elegir un cliente',     detalle: 'La tabla muestra solo los soldadores del cliente elegido.' },
        { icono: 'plus-circle', titulo: 'Crear un soldador',     detalle: 'Con su código y su nombre.' },
        { icono: 'edit',        titulo: 'Corregir un soldador',  detalle: 'Su código o su nombre.' },
        { icono: 'trash',       titulo: 'Eliminar un soldador',  detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Cliente', descripcion: 'En Maestros > Clientes. Cada soldador pertenece a un cliente.', ruta: '/ayuda_gestion_cliente', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Soldadores". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar soldadores. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué soldadores se ven', detalle: 'Los del cliente elegido, de a 10 por página. Los últimos que se cargaron van primero. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'soldadores', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un soldador:',
    pasos: [
        { titulo: 'Elegí el cliente',
          detalle: 'En la lista "SELECCIONE EL CLIENTE".',
          resultado: 'La tabla muestra los soldadores de ese cliente. Si está vacía, todavía no tiene ninguno.' },
        { titulo: 'Fijate si ya existe',
          detalle: 'Compará el código con los de la tabla.',
          resultado: 'Si está, usá Editar. El sistema no avisa si repetís un código.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba de la tabla, a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Completá código y nombre',
          detalle: 'Los dos son obligatorios.',
          resultado: 'Con esos dos datos ya podés guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Soldador creado con éxito» y el soldador queda primero en la tabla.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Primero el cliente, después Nuevo',
          texto: 'El botón Nuevo está habilitado aunque no hayas elegido un cliente. Revisá que esté elegido el correcto: el soldador queda asociado a ese, y con Editar no se puede cambiar.' },
        { tipo: 'info', titulo: 'Cargarlo acá no lo suma a la OT',
          texto: 'Después hay que asignarlo desde el tablero de la OT, en la tarjeta Cuños | Usuarios.' },
    ],

    titulos: { bloques: 'Lo que cargás en la pantalla' },
    bloques: [
        { titulo: 'Arriba de la tabla', icono: 'building', descripcion: 'Define de quién son los soldadores.',
          campos: [
              { nombre: 'Seleccione el cliente', obligatorio: true, detalle: 'Se elige por su nombre.' },
          ] },
        { titulo: 'En la ventana', icono: 'fire', descripcion: 'Los datos del soldador.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 10 caracteres. Es lo que lo identifica al cargar soldaduras.' },
              { nombre: 'Nombre', obligatorio: true, detalle: 'Hasta 100 caracteres.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'soldadores', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un soldador del cliente elegido.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con el código y el nombre.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el soldador.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio. / El campo nombre es obligatorio.',
          causa: 'Falta ese dato.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo código no debe contener más de 10 caracteres.',
          causa: 'El código es muy largo.',
          solucion: 'Acortalo.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar. Puede pasar si no elegiste un cliente.',
          solucion: 'Cerrá la ventana, elegí el cliente y probá de nuevo.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'Suele pasar cuando el soldador está asignado a una OT o cargado en las soldaduras de un informe.',
          solucion: 'Dejalo en la lista: hace falta para esos trabajos. Si tiene un dato mal, corregilo con Editar.' },
    ],

    edicion: {
        texto: 'Con Editar cambiás el código y el nombre. Al guardar aparece el aviso «Soldador editado con éxito». Si lo cargaste en el cliente equivocado, eliminalo y crealo en el correcto.',
    },

    impacto: [
        { modulo: 'OT', efecto: 'El soldador aparece en la tarjeta Cuños | Usuarios de las OT de ese cliente, para asignarlo.', reversible: true },
        { modulo: 'Informes', efecto: 'Una vez asignado a la OT, se lo puede elegir al cargar las soldaduras de sus informes.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el soldador sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Soldadores',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'La tabla está vacía',
          causa: 'No elegiste un cliente o ese cliente no tiene soldadores.',
          solucion: 'Elegí el cliente arriba de la tabla.' },
        { mensaje: 'El soldador no aparece al cargar un informe',
          causa: 'No está asignado a la OT.',
          solucion: 'Asignalo desde el tablero de la OT, en Cuños | Usuarios.' },
    ],

    faq: [
        { p: '¿Por qué hay soldadores que se llaman "nn"?',
          r: 'Los crea el sistema cuando se importan soldaduras en un informe y el código no existía en ese cliente. Usá Editar para ponerles el nombre.' },
        { p: 'Un soldador trabaja para dos clientes, ¿lo cargo dos veces?',
          r: 'Sí. Cada soldador pertenece a un solo cliente, así que hay que cargarlo en los dos.' },
    ],

    relacionados: [
        { titulo: 'Asignar soldadores y usuarios de cliente', ruta: '/asignar_soldadores_y_usuarios', permiso: 'enod' },
        { titulo: 'Gestionar clientes',                       ruta: '/ayuda_gestion_cliente' },
        { titulo: 'Creación de informes',                     ruta: '/generar_informes', permiso: 'enod' },
        { titulo: 'Visualización general de una OT',          ruta: '/visualizar_ot' },
        { titulo: 'Volver al índice de ayuda',                ruta: '/ayuda_general' },
    ],
};
