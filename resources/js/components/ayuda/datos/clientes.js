export default {
    hero: {
        titulo: 'Clientes',
        descripcion:
            'Es la lista de las empresas para las que trabaja Enod, con sus datos, su logo y sus personas de contacto. ' +
            'Lo que cargás acá se elige después al crear una OT (orden de trabajo), un usuario de cliente, una planta o un soldador.',
    },

    ir_a: {
        label: 'Ir a Clientes',
        ruta: '/area/enod/clientes',
        ruta_key: 'pantalla',
        icono: 'building',
        permiso: 'M_clientes',
    },

    acciones: [
        { icono: 'search',      titulo: 'Buscar un cliente',      detalle: 'Por nombre, razón social, email o localidad.' },
        { icono: 'plus-circle', titulo: 'Crear un cliente',       detalle: 'Con sus datos, su logo y sus contactos.' },
        { icono: 'edit',        titulo: 'Corregir un cliente',    detalle: 'Cualquiera de sus datos, incluidos los contactos.' },
        { icono: 'users',       titulo: 'Cargar sus contactos',   detalle: 'Son las personas que después se eligen en la OT.' },
        { icono: 'trash',       titulo: 'Eliminar un cliente',    detalle: 'Solo si no se usó en otras partes del sistema. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Datos de la empresa', descripcion: 'Código, razón social, dirección, código postal, teléfono y email. Son todos obligatorios.', critico: true },
        { entidad: 'Una persona de contacto', descripcion: 'Nombre, cargo y teléfono. El cliente se guarda sin contactos, pero para crear una OT hace falta al menos uno.', critico: false },
        { entidad: 'Logo', descripcion: 'Una imagen png, bmp o jpg de hasta 150 KB. Es opcional.', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Clientes". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar clientes. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué clientes se ven',   detalle: 'Todos, de a 10 por página. Los últimos que se cargaron van primero.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'clientes', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un cliente:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Escribí parte del nombre o de la razón social en "Buscar..." y tocá la lupa o Enter.',
          resultado: 'Si aparece, usá Editar en lugar de crear otro. El sistema no avisa si repetís un cliente.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear", con los bloques Datos Cliente y Contacto.' },
        { titulo: 'Completá los datos del cliente',
          detalle: 'Elegí primero la provincia y después la localidad.',
          resultado: 'La lista de localidades muestra solo las de esa provincia.' },
        { titulo: 'Subí el logo, si lo tenés',
          detalle: 'Elegí la imagen en el campo Logo.',
          resultado: 'La imagen aparece al lado del campo.' },
        { titulo: 'Agregá los contactos',
          detalle: 'Completá nombre, cargo y teléfono, y tocá el botón + (Agregar Contacto). Repetilo por cada persona.',
          resultado: 'El contacto pasa a la tabla de abajo y los campos quedan vacíos.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'La ventana se cierra y el cliente aparece primero en la lista. El aviso dice «Nuevo usuario creado con éxito», pero lo que se guardó es el cliente.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Tocá + antes de Guardar',
          texto: 'Un contacto que escribiste pero no pasaste a la tabla con el botón + no se guarda, y el sistema no avisa.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos Cliente', icono: 'building', descripcion: 'La identificación de la empresa.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 13 caracteres.' },
              { nombre: 'Nombre', obligatorio: true, detalle: 'Hasta 30 caracteres. Es el que se ve en las listas del sistema.' },
              { nombre: 'Razón Social', obligatorio: true, detalle: 'Hasta 100 caracteres.' },
              { nombre: 'Provincia', obligatorio: true, detalle: 'Al cambiarla se vacía la localidad.' },
              { nombre: 'Localidad', obligatorio: true, detalle: 'Se elige después de la provincia.' },
              { nombre: 'Código Postal', obligatorio: true, detalle: 'De 4 a 8 caracteres.' },
              { nombre: 'Dirección', obligatorio: true, detalle: 'Hasta 50 caracteres.' },
              { nombre: 'Teléfono', obligatorio: true, detalle: 'De 6 a 40 caracteres. Solo números, espacios, guiones, barras y paréntesis. Por ejemplo, 0299-4444-3333 (111).' },
              { nombre: 'Email', obligatorio: true, detalle: 'No puede ser el mismo con el que ingresa un usuario del sistema.' },
              { nombre: 'Logo', detalle: 'Imagen png, bmp o jpg de hasta 150 KB. Sale en los documentos de las OT que tengan tildada la casilla Mostrar logo.' },
          ] },
        { titulo: 'Contacto', icono: 'users', descripcion: 'Para pasar un contacto a la tabla hacen falta nombre, cargo y teléfono.',
          campos: [
              { nombre: 'Nombre', detalle: 'Hasta 30 caracteres.' },
              { nombre: 'Cargo', detalle: 'Hasta 30 caracteres.' },
              { nombre: 'Teléfono', detalle: 'Con el mismo formato que el teléfono del cliente.' },
              { nombre: 'Email', detalle: 'Es opcional.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'clientes', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',            icono: 'plus-circle',  estilo: '',     descripcion: 'Abre la ventana para crear un cliente.' },
        { label: 'Buscar',           icono: 'search',       estilo: '',     descripcion: 'Filtra por nombre, razón social, email o localidad. También funciona con Enter.' },
        { label: 'Editar',           icono: 'edit',         estilo: '',     descripcion: 'Abre la ventana con los datos y los contactos del cliente.' },
        { label: 'Eliminar',         icono: 'trash',        estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el cliente con sus contactos.' },
        { label: 'Agregar Contacto', icono: 'plus-circle',  estilo: 'gris', descripcion: 'Dentro de la ventana, botón +. Pasa el contacto a la tabla.' },
        { label: 'Quitar contacto',  icono: 'minus-circle', estilo: 'gris', descripcion: 'Ícono − de cada fila de la tabla de contactos. Se confirma recién al guardar.' },
        { label: 'Guardar',          icono: '',             estilo: '',     descripcion: 'Guarda el cliente y los contactos de la tabla.' },
        { label: 'Cancelar',         icono: '',             estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo … es obligatorio.',
          causa: 'Falta uno de los datos con asterisco. Si nombra un dato del contacto, falta en una fila de la tabla.',
          solucion: 'Completá el campo que nombra el aviso.' },
        { mensaje: 'El campo Nombre es obligatorio / El campo Cargo es obligatorio / El campo Teléfono es obligatorio',
          causa: 'Tocaste + sin completar ese dato del contacto.',
          solucion: 'Completalo y volvé a tocar +.' },
        { mensaje: 'El formato del campo teléfono es inválido.',
          causa: 'Tiene letras u otros signos, o es demasiado corto.',
          solucion: 'Usá solo números, espacios, guiones, barras y paréntesis. Si hay un interno, ponelo entre paréntesis.' },
        { mensaje: 'El valor del campo email ya está en uso.',
          causa: 'Un usuario del sistema ingresa con ese mismo email.',
          solucion: 'Poné otro email de la empresa.' },
        { mensaje: 'El tipo de archivo no es aceptado',
          causa: 'El logo no es png, bmp ni jpg.',
          solucion: 'Guardalo en uno de esos formatos y volvé a elegirlo.' },
        { mensaje: 'Archivo demasiado grande. (Max 150 KB)',
          causa: 'El logo pesa más de 150 KB.',
          solucion: 'Achicá la imagen y volvé a elegirla.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'Suele pasar cuando el cliente ya se usa en una OT, en un usuario o en un soldador.',
          solucion: 'Dejalo en la lista. Si sus datos cambiaron, corregilos con Editar.' },
        { mensaje: 'La tabla desapareció después de buscar',
          causa: 'Ningún cliente coincide con el texto. En ese caso no se muestra la tabla.',
          solucion: 'Borrá el texto y tocá la lupa.' },
    ],

    edicion: {
        texto: 'Con Editar corregís los datos del cliente y sus contactos. Para corregir un contacto, tocá su fila en la tabla, cambiá el dato y tocá Guardar.',
        callouts: [
            { tipo: 'info', titulo: 'Para cambiar solo la localidad',
              contenido: 'Borrá la provincia con la <strong>x</strong> y volvé a elegirla. Así se carga la lista de localidades.' },
            { tipo: 'warning', titulo: 'Si cambiás el nombre de un contacto',
              contenido: 'El sistema lo agrega como un contacto nuevo y también deja el anterior. Después de guardar, volvé a abrir el cliente y quitá con <strong>−</strong> el que sobra.' },
            { tipo: 'warning', titulo: 'No repitas el nombre de un contacto de otro cliente',
              contenido: 'El sistema reconoce a los contactos por su nombre. Si guardás uno que se llama <strong>exactamente igual</strong> que el de otro cliente, ese contacto pasa a este cliente. Diferencialos, por ejemplo, con el segundo nombre.' },
        ],
    },

    impacto: [
        { modulo: 'OT', efecto: 'El cliente aparece para elegirlo al crear una OT, con sus contactos.', reversible: true },
        { modulo: 'Usuarios, Plantas y Soldadores', efecto: 'El cliente aparece en las listas de esas pantallas.', reversible: true },
        { modulo: 'Documentos en PDF', efecto: 'Si cambiás el logo, los PDF que lo muestran usan el nuevo la próxima vez que los abras.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y se borran el cliente y sus contactos. No hay forma de recuperarlos desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Clientes',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'La lista Localidad está vacía',
          causa: 'Todavía no elegiste la provincia o estás editando un cliente ya cargado.',
          solucion: 'Elegí la provincia. Si ya está elegida, borrala con la x y volvé a elegirla.' },
    ],

    faq: [
        { p: 'Cargué un contacto y no quedó guardado, ¿por qué?',
          r: 'Faltó pasarlo a la tabla. Editá el cliente, completá los datos, tocá + y después Guardar.' },
        { p: 'Al crear una OT no aparece ningún contacto, ¿qué hago?',
          r: 'El cliente no tiene contactos cargados. Agregale al menos uno desde esta pantalla.' },
        { p: 'El aviso dice que creé un usuario, ¿está mal?',
          r: 'El aviso habla de un usuario, pero lo que se guardó es el cliente. No se crea ningún usuario.' },
        { p: '¿Cómo hago para que una persona del cliente entre al sistema?',
          r: 'Cargar el contacto no alcanza. Hay que crearle un usuario en Maestros > Usuarios, con la opción Cliente.' },
    ],

    relacionados: [
        { titulo: 'Cómo crear una OT',           ruta: '/crear_ot', permiso: 'enod' },
        { titulo: 'Gestionar usuarios',          ruta: '/gestionar_usuarios' },
        { titulo: 'Gestionar plantas',           ruta: '/ayuda_gestion_plantas' },
        { titulo: 'Gestionar soldadores',        ruta: '/ayuda_gestion_soldadores' },
        { titulo: 'Gestionar comitentes',        ruta: '/ayuda_gestion_comitente' },
        { titulo: 'Volver al índice de ayuda',   ruta: '/ayuda_general' },
    ],
};
