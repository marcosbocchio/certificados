const PEDIR_ACCESO = 'Pedile a quien administra los accesos que lo habilite si lo necesitás.';

export default {
    hero: {
        titulo: 'Modelos 3D',
        descripcion:
            'Es la lista de modelos en tres dimensiones que se pueden agregar a los informes. ' +
            'De cada uno se guarda el archivo y una captura, que es la imagen que sale en el PDF del informe.',
    },

    ir_a: {
        label: 'Ir a Modelos 3D',
        ruta: '/area/enod/modelos_3d',
        ruta_key: 'pantalla',
        icono: 'cube',
        permiso: 'M_modelos_3d',
    },

    acciones: [
        { icono: 'list',        titulo: 'Ver los modelos',    detalle: 'Con su código y su descripción.' },
        { icono: 'plus-circle', titulo: 'Crear un modelo',    detalle: 'Subís el archivo y sacás la captura.' },
        { icono: 'edit',        titulo: 'Corregir un modelo', detalle: 'Su nombre, su descripción, el archivo o la captura.' },
        { icono: 'trash',       titulo: 'Eliminar un modelo', detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'El archivo del modelo', descripcion: 'De hasta 30000 KB (unos 30 MB). Conviene que sea obj: es el formato que muestra el visualizador.', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Modelos 3D". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar modelos 3D. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué modelos se ven',    detalle: 'Todos, ordenados por código de la Z a la A y de a 10 por página. Esta pantalla no tiene buscador.' },
            { icono: 'cube', titulo: 'Dónde está el visualizador', detalle: 'No se abre desde esta lista. Se abre desde el PDF de un informe, con el enlace "Abrir en visualizador 3D". Hay que tener la sesión iniciada.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'modelos-3d', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un modelo:',
    pasos: [
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Escribí el nombre y la descripción',
          detalle: 'El nombre es el que después se elige en el informe. La descripción es opcional.',
          resultado: 'El nombre va a aparecer en la columna Código de la lista.' },
        { titulo: 'Elegí el archivo',
          detalle: 'Se sube apenas lo elegís. Esperá a que la barra se complete.',
          resultado: 'Aparece el modelo en la misma ventana. Lo podés girar y acercar con el mouse.' },
        { titulo: 'Acomodalo y tocá "Captura"',
          detalle: 'Dejalo en la posición que querés mostrar. El botón está arriba a la izquierda del modelo.',
          resultado: 'La imagen aparece en un recuadro, a la derecha. Si no te convence, movelo y tocá "Captura" otra vez.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al pie de la ventana.',
          resultado: 'Aparece el aviso «Nuevo registro creado con éxito» y el modelo se suma a la lista.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Sin captura no se guarda',
          texto: 'Si tocás Guardar sin haber sacado la captura, la ventana queda abierta y no aparece ningún aviso. Sacala y guardá de nuevo.' },
        { tipo: 'warning', titulo: 'No repitas el nombre del archivo',
          texto: 'Si subís un archivo que se llama igual que otro ya cargado, lo reemplaza, aunque sea de otro modelo. Poneles nombres distintos antes de subirlos.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos del modelo', icono: 'cube', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Nombre', obligatorio: true, detalle: 'Hasta 20 caracteres. En la lista se ve en la columna Código.' },
              { nombre: 'Descripción', detalle: 'Hasta 500 caracteres. Se ve en la lista y en el visualizador.' },
              { nombre: 'Archivo', obligatorio: true, detalle: 'Se aceptan obj, json, stl, dae, ply, ctm, fbx y gltf, de hasta 30000 KB. La vista previa y el visualizador están preparados solo para obj. Con el botón x lo quitás.' },
              { nombre: 'Captura', obligatorio: true, detalle: 'La imagen que sale en el PDF del informe. Se saca con el botón Captura, que aparece cuando el archivo terminó de subir.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'modelos-3d', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un modelo.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos, el archivo y la captura del modelo.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el modelo.' },
        { label: 'Captura',  icono: '',            estilo: 'gris', descripcion: 'Toma una imagen del modelo tal como lo ves en ese momento. Reemplaza a la anterior.' },
        { label: 'x',        icono: '',            estilo: 'gris', descripcion: 'Quita el archivo elegido para poder elegir otro.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos, el archivo y la captura.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo código es obligatorio.',
          causa: 'Falta el Nombre. El aviso lo llama código.',
          solucion: 'Completá el campo Nombre.' },
        { mensaje: 'No hay archivo seleccionado',
          causa: 'Tocaste Guardar sin subir el archivo, o antes de que terminara de subir.',
          solucion: 'Elegilo y esperá a que aparezca el modelo.' },
        { mensaje: 'El tipo de archivo no es aceptado',
          causa: 'El archivo no es de uno de los formatos permitidos.',
          solucion: 'Convertilo, si podés a obj, y volvé a elegirlo.' },
        { mensaje: 'Archivo demasiado grande. (Max 30000 KB)',
          causa: 'El archivo pesa más de lo permitido.',
          solucion: 'Reducí su tamaño y volvé a elegirlo.' },
        { mensaje: 'Toco Guardar y no pasa nada',
          causa: 'Al crear un modelo, falta la captura.',
          solucion: 'Tocá "Captura" y después "Guardar".' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar los cambios de un modelo que estabas editando.',
          solucion: 'Sacá la captura de nuevo y guardá. Si sigue igual, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el modelo.',
          solucion: 'Consultá a Sistemas.' },
    ],

    edicion: {
        texto: 'Con Editar corregís cualquier dato. Al guardar, la ventana se cierra y la lista se actualiza, sin otro aviso.',
        callouts: [
            { tipo: 'tip', titulo: 'Si cambiás el archivo, sacá otra captura',
              contenido: 'La captura no cambia sola: si no tocás <strong>Captura</strong>, queda la imagen del archivo anterior.' },
        ],
    },

    impacto: [
        { modulo: 'Informes', efecto: 'El modelo aparece en la lista Modelos 3D de los informes RI, RD, PM, LP, US, CV, RG, PMI y DZ.', reversible: true },
        { modulo: 'PDF del informe', efecto: 'Salen la captura, el nombre y el enlace al visualizador de hasta 4 modelos. Si corregís el modelo, los PDF que abras después salen con los datos nuevos.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el modelo deja de ofrecerse en los informes. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Modelos 3D',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: PEDIR_ACCESO },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: PEDIR_ACCESO },
        { mensaje: 'No veo el botón Captura',
          causa: 'Aparece recién cuando el archivo terminó de subir.',
          solucion: 'Elegí el archivo y esperá a que se complete la barra.' },
        { mensaje: 'Subí el archivo y el modelo no se ve',
          causa: 'La vista previa está preparada para archivos obj.',
          solucion: 'Si el tuyo es de otro formato, convertilo a obj y subilo de nuevo.' },
        { mensaje: 'No encuentro el botón para abrir el visualizador',
          causa: 'La lista no lo tiene.',
          solucion: 'Abrí el PDF de un informe que use el modelo y tocá "Abrir en visualizador 3D". Si podés modificar modelos, también lo ves con Editar.' },
    ],

    faq: [
        { p: '¿Cómo agrego un modelo a un informe?',
          r: 'En el formulario del informe, elegilo en Modelos 3D y tocá el signo más. Podés sumar varios, pero en el PDF salen hasta 4.' },
        { p: '¿Puedo eliminar un modelo que ya está en un informe?',
          r: 'Antes de hacerlo, consultá a Sistemas. La confirmación no avisa si el modelo está en uso.' },
        { p: '¿Qué muestra el visualizador?',
          r: 'El modelo, que podés girar y acercar, con su nombre y su descripción.' },
    ],

    relacionados: [
        { titulo: 'Creación de informes',      ruta: '/generar_informes', permiso: 'enod' },
        { titulo: 'Visualización de informes', ruta: '/visualizar_informes' },
        { titulo: 'Volver al índice de ayuda', ruta: '/ayuda_general' },
    ],
};
