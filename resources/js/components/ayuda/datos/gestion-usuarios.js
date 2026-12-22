const ADMIN_ACCESOS = ['M_roles', 'M_roles_edita', 'M_usuarios', 'M_usuarios_edita'];

export default {
    hero: {
        titulo: 'Usuarios',
        descripcion:
            'Es la lista de las personas que pueden ingresar al sistema, tanto de Enod como de los clientes. ' +
            'Desde acá las das de alta, corregís sus datos y elegís sus roles, que definen qué puede hacer cada una.',
    },

    ir_a: {
        label: 'Ir a Usuarios',
        ruta: '/area/enod/usuarios',
        ruta_key: 'usuarios',
        icono: 'users',
        permiso: 'M_usuarios',
    },

    acciones: [
        { icono: 'plus-circle', titulo: 'Crear un usuario',        detalle: 'De personal de Enod o de un cliente.' },
        { icono: 'edit',        titulo: 'Corregir un usuario',     detalle: 'Sus datos, su contraseña, sus roles y su firma.' },
        { icono: 'key',         titulo: 'Definir sus accesos',     detalle: 'Tildás uno o más roles. Los accesos son la suma de todos.' },
        { icono: 'pencil',      titulo: 'Habilitarlo para firmar', detalle: 'Elegís qué informes puede firmar y cargás la imagen de su firma.' },
        { icono: 'clipboard',   titulo: 'Ver su EPP',              detalle: 'Abrís los EPP (elementos de protección personal) asignados a esa persona.' },
        { icono: 'trash',       titulo: 'Eliminar un usuario',     detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Roles', descripcion: 'En Maestros > Roles. Tienen que existir para poder tildarlos.', critico: true },
        { entidad: 'Cliente', descripcion: 'En Maestros > Clientes. Solo si el usuario es de un cliente.', ruta: '/ayuda_gestion_cliente', critico: false },
        { entidad: 'Imagen de la firma', descripcion: 'Un archivo png, bmp o jpg, el doble de ancho que de alto. Solo si va a firmar informes.', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Usuarios". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar usuarios. El resto ve la lista, con los botones Nuevo, Editar, EPP y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué usuarios se ven',   detalle: 'Todos, activos o no, ordenados por nombre y de a 10 por página.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-usuarios', props: { vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un usuario:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Escribí su nombre o su email en "Buscar..." y tocá la lupa o Enter.',
          resultado: 'Si aparece, usá Editar en lugar de crear otro.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Elegí Enod o Cliente',
          detalle: 'Hacelo primero, porque cambia los campos. Si es Cliente, elegí también a qué cliente pertenece.',
          resultado: 'Con Cliente desaparecen DNI, Film, las firmas y las alarmas.' },
        { titulo: 'Completá sus datos',
          detalle: 'Nombre, email y la contraseña dos veces. El email es con el que va a ingresar.',
          resultado: 'Con eso ya cubrís los datos obligatorios.' },
        { titulo: 'Si va a firmar informes, cargá su firma',
          detalle: 'En "Informes a firmar" elegí los métodos y en "Firma Digital" subí la imagen.',
          resultado: 'Debajo del campo aparece la imagen que subiste.' },
        { titulo: 'Tildá sus roles',
          detalle: 'Revisalos antes de guardar, sobre todo si cambiaste entre Enod y Cliente: al volver a Enod se destildan todos.',
          resultado: 'Los roles tildados son los que va a tener.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Registro guardado con éxito.» y el usuario se suma a la lista.' },
    ],
    pasos_callouts: [
        { tipo: 'info', titulo: 'Crear el usuario no alcanza para que vea una OT',
          texto: 'También hay que asignarlo a la OT (orden de trabajo): al personal de Enod, desde la tarjeta Operadores; a un usuario de cliente, desde Cuños | Usuarios.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques_intro: 'Los asteriscos marcan lo que el sistema exige realmente para guardar.',
    bloques: [
        { titulo: 'Para todos los usuarios', icono: 'user', descripcion: 'Datos de ingreso y accesos.',
          campos: [
              { nombre: 'Enod o Cliente', detalle: 'Define si es personal de la empresa o de un cliente.' },
              { nombre: 'Nombre', obligatorio: true, detalle: 'Hasta 30 caracteres.' },
              { nombre: 'ACTIVO', detalle: 'Viene tildada. Si la destildás, la persona deja de aparecer en las listas para elegir usuarios, por ejemplo al asignar operadores a una OT.' },
              { nombre: 'Email', obligatorio: true, detalle: 'Con el que ingresa. No puede repetirse.' },
              { nombre: 'Contraseña y Repetir Contraseña', obligatorio: true, detalle: 'Al menos 8 caracteres. Las dos iguales.' },
              { nombre: 'Roles', detalle: 'Uno o más. "Usuario Enod" y "Usuario Cliente" aparecen en gris y no se pueden tildar.' },
          ] },
        { titulo: 'Solo para usuarios de Cliente', icono: 'building', descripcion: 'Aparece al elegir Cliente.',
          campos: [
              { nombre: 'Cliente', obligatorio: true, detalle: 'La empresa a la que pertenece.' },
          ] },
        { titulo: 'Solo para personal de Enod', icono: 'id-card-o', descripcion: 'Aparecen al elegir Enod.',
          campos: [
              { nombre: 'Local Neuquén', detalle: 'Marca al usuario como local de Neuquén. Se usa en Asistencias.' },
              { nombre: 'DNI', detalle: 'De 7 u 8 dígitos, sin puntos. No puede repetirse. En la pantalla tiene asterisco, pero el sistema deja guardar sin completarlo.' },
              { nombre: 'Film', detalle: 'Su número de film de dosimetría, de 1 a 3 dígitos. No puede repetirse.' },
              { nombre: 'Habilitado Arn', detalle: 'Distingue a la persona en los resúmenes de dosimetría.' },
              { nombre: 'Informes a firmar', detalle: 'Los métodos de ensayo cuyos informes puede firmar.' },
              { nombre: 'Firma Digital', detalle: 'La imagen de su firma. Formatos png, bmp o jpg, con relación 2:1, por ejemplo 400 x 200 píxeles.' },
          ] },
        { titulo: 'Alarmas', icono: 'bell-o', descripcion: 'Solo para personal de Enod. Qué avisos recibe y por dónde.',
          campos: [
              { nombre: 'Exceptuar vencimiento doc.', detalle: 'Si la tildás, no se avisan los vencimientos de su documentación.' },
              { nombre: 'Exceptuar demora dosimetría', detalle: 'Marca a la persona como exceptuada de los avisos por demora en la carga de dosimetría.' },
              { nombre: 'Notificar por web', detalle: 'Recibe los avisos dentro del sistema.' },
              { nombre: 'Notificar por mail', detalle: 'Recibe los avisos en su correo.' },
          ] },
    ],

    demo: 'ayuda-demo-usuarios',
    demoProps: { vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un usuario.' },
        { label: 'Buscar',   icono: 'search',      estilo: '',     descripcion: 'Filtra por nombre, email o cliente. También funciona con Enter.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la misma ventana con los datos del usuario.' },
        { label: 'EPP',      icono: 'clipboard',   estilo: 'gris', descripcion: 'Botón con un portapapeles. Abre los EPP asignados a esa persona.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el usuario.' },
        { label: 'Firmas',   icono: '',            estilo: '',     descripcion: 'Dentro del formulario, al lado de "Informes a firmar". Permite cargar una firma distinta para cada método. Si un método no tiene firma propia, se usa la Firma Digital.' },
        { label: 'Guardar',  icono: 'save',        estilo: '',     descripcion: 'Guarda el usuario. Las firmas por método también se guardan recién con este botón.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'Las contraseñas ingresadas no coinciden',
          causa: 'Contraseña y Repetir Contraseña son distintas.',
          solucion: 'Escribilas de nuevo.' },
        { mensaje: 'El campo contraseña debe contener al menos 8 caracteres.',
          causa: 'La contraseña es muy corta.',
          solucion: 'Usá 8 caracteres o más.' },
        { mensaje: 'El valor del campo … ya está en uso.',
          causa: 'Otro usuario tiene ese email, ese DNI o ese film.',
          solucion: 'Buscalo por nombre o email: puede que la persona ya tenga usuario.' },
        { mensaje: 'El campo … es obligatorio.',
          causa: 'Falta el nombre, el email, la contraseña o, si es de un cliente, el cliente.',
          solucion: 'Completá el campo que nombra el aviso.' },
        { mensaje: 'El tipo de archivo no es aceptado',
          causa: 'La imagen de la firma no es png, bmp ni jpg.',
          solucion: 'Guardala en uno de esos formatos y volvé a subirla.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el usuario.',
          solucion: 'Si querés que deje de aparecer en las listas, editalo y destildá ACTIVO.' },
        { mensaje: 'La tabla desapareció después de buscar',
          causa: 'Ningún usuario coincide con el texto. En ese caso no se muestra la tabla.',
          solucion: 'Borrá el texto y tocá la lupa.' },
    ],

    edicion: {
        texto: 'Con Editar corregís cualquier dato del usuario, incluidos los roles.',
        callouts: [
            { tipo: 'info', titulo: 'La contraseña aparece con asteriscos',
              contenido: 'No es la contraseña real. Si no la tocás, queda la que tenía. Para poner una nueva, escribila en <strong>los dos campos</strong>.' },
            { tipo: 'warning', titulo: 'Controlá los roles antes de guardar',
              contenido: 'Al guardar, el usuario queda <strong>solo con los roles que están tildados</strong>. Si los que ves no son los que tenía, cerrá con Cancelar, recargá la pantalla y volvé a abrirlo.' },
        ],
    },

    impacto: [
        { modulo: 'Ingreso al sistema', efecto: 'La persona puede ingresar con su email y su contraseña. El sistema no le envía un aviso: pasale vos los datos.', reversible: true },
        { modulo: 'Accesos', efecto: 'Si cambiaste los roles, la persona ve la diferencia al recargar la pantalla.', reversible: true },
        { modulo: 'Destildar ACTIVO', efecto: 'Deja de aparecer en las listas para elegir usuarios y de recibir avisos de vencimiento de documentación. Se puede volver a tildar.', reversible: true },
        { modulo: 'Eliminar', efecto: 'El usuario se borra y ya no puede ingresar. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Usuarios',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Nuevo, Editar, EPP y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No aparecen DNI, Film, las firmas o las alarmas',
          causa: 'Está elegida la opción Cliente.',
          solucion: 'Esos campos son solo para personal de Enod.' },
        { mensaje: 'Un usuario no aparece al asignar operadores',
          causa: 'No está activo o es de un cliente.',
          solucion: 'Editalo y revisá la casilla ACTIVO y la opción Enod o Cliente.' },
    ],

    faq: [
        { p: '¿Conviene eliminar un usuario o destildar ACTIVO?',
          r: 'Si la persona ya trabajó en el sistema, destildá ACTIVO: su usuario y sus datos se conservan. Eliminar no se puede deshacer.' },
        { p: 'Una persona olvidó su contraseña, ¿qué hago?',
          r: 'Puede restablecerla sola desde la pantalla de ingreso. Si no le llega el correo, editá su usuario y escribí una nueva en los dos campos.' },
        { p: '¿Cómo cambio el email con el que ingresa?',
          r: 'Con Editar, desde esta pantalla. La persona no puede cambiarlo desde su Perfil.' },
        { p: 'Creé el usuario y no ve ninguna OT, ¿por qué?',
          r: 'Falta asignarlo a la OT. Al personal de Enod se lo asigna en Operadores; a un usuario de cliente, en Cuños | Usuarios.' },
    ],

    relacionados: [
        { titulo: 'Dar acceso a un usuario, paso a paso',    ruta: '/ayuda_guia_acceso_usuario', permiso: ADMIN_ACCESOS },
        { titulo: 'Gestionar roles',                         ruta: '/ayuda_gestionar_roles',     permiso: ADMIN_ACCESOS },
        { titulo: 'Un usuario no ve una OT o una sección',   ruta: '/ayuda_guia_no_veo',         permiso: ADMIN_ACCESOS },
        { titulo: 'Gestionar permisos',                      ruta: '/ayuda_gestion_permisos',    permiso: 'M_permisos' },
        { titulo: 'Cambiar o restablecer la contraseña',     ruta: '/cambiar_clave' },
        { titulo: 'Volver al índice de ayuda',               ruta: '/ayuda_general' },
    ],
};
