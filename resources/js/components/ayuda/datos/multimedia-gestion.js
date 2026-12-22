const PEDIR_ACCESO = 'Pedile a quien administra los accesos que lo habilite si lo necesitás.';

export default {
    hero: {
        titulo: 'Gestionar contenido',
        descripcion:
            'Acá se cargan los videos que después se ven en Multimedia > Visualizar contenido. ' +
            'Se ordenan en cuatro niveles: categoría, subcategoría, sección y video.',
    },

    ir_a: {
        label: 'Ir a Gestionar contenido',
        ruta: '/crear-contenido',
        ruta_key: 'pantalla',
        icono: 'film',
        permiso: 'C_edita',
    },

    acciones: [
        { icono: 'sitemap',      titulo: 'Armar la estructura',    detalle: 'Creás categorías, subcategorías y secciones para agrupar los videos.' },
        { icono: 'youtube-play', titulo: 'Agregar un video',       detalle: 'Con su título, su enlace de YouTube y, si querés, una descripción y un documento PDF.' },
        { icono: 'lock',         titulo: 'Restringir quién lo ve', detalle: 'Con la casilla Restringido de cada categoría, subcategoría o sección.' },
        { icono: 'edit',         titulo: 'Corregir lo cargado',    detalle: 'Cualquier título, descripción, enlace o documento.' },
        { icono: 'trash',        titulo: 'Eliminar',               detalle: 'Un video o cualquiera de los niveles. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'El video publicado en YouTube', descripcion: 'Acá no se suben videos: se carga su enlace. Tené a mano la dirección del video.', critico: true },
        { entidad: 'El documento en PDF', descripcion: 'Es opcional. Puede pesar hasta 10000 KB (unos 10 MB).', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MULTIMEDIA > Gestionar contenido". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Todos los que ven esta pantalla pueden crear, editar y eliminar.' },
            { icono: 'eye',  titulo: 'Qué contenido ves acá', detalle: 'Todo, incluido lo restringido.' },
        ],
    },

    pasos_intro: 'Para publicar un video desde cero:',
    pasos: [
        { titulo: 'Elegí la categoría',
          detalle: 'Usá la lista del recuadro Categoría. Si no existe, tocá el botón verde con el signo más, escribí el título y tocá "Guardar".',
          resultado: 'La categoría queda elegida y abajo aparece el recuadro Subcategorías.' },
        { titulo: 'Elegí la subcategoría',
          detalle: 'De la lista o con el signo más. Al crearla podés sumarle una descripción.',
          resultado: 'Aparece el recuadro Secciones.' },
        { titulo: 'Elegí la sección',
          detalle: 'De la lista o con el signo más.',
          resultado: 'Aparece el recuadro Videos.' },
        { titulo: 'Agregá el video',
          detalle: 'Tocá el signo más del recuadro Videos. Completá el título y el enlace de YouTube. La descripción y el documento son opcionales.',
          resultado: 'Si elegís un documento, se sube en ese momento. "Guardar" queda en gris hasta que termina.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al pie de la ventana.',
          resultado: 'Aparece el aviso «El video se guardó con éxito» y el video ya se puede ver en Visualizar contenido.' },
    ],
    pasos_callouts: [
        { tipo: 'info', titulo: 'Los recuadros aparecen de a uno',
          texto: 'Cada nivel se muestra recién cuando elegís el anterior. Si cambiás la categoría, tenés que volver a elegir la subcategoría y la sección.' },
    ],

    titulos: { bloques: 'Los campos de cada nivel' },
    bloques: [
        { titulo: 'Categoría y sección', icono: 'folder-open-o', descripcion: 'Las dos ventanas piden lo mismo.',
          campos: [
              { nombre: 'Título', obligatorio: true, detalle: 'Hasta 50 caracteres.' },
              { nombre: 'Restringido', detalle: 'Si la tildás, solo la ven quienes tienen acceso a todo el contenido.' },
          ] },
        { titulo: 'Subcategoría', icono: 'folder-o', descripcion: 'Es la tarjeta que la persona toca en Visualizar contenido.',
          campos: [
              { nombre: 'Título', obligatorio: true, detalle: 'Hasta 50 caracteres.' },
              { nombre: 'Restringido', detalle: 'Funciona igual que en la categoría.' },
              { nombre: 'Descripción', detalle: 'Hasta 450 caracteres. Se ve en la tarjeta, debajo del título.' },
          ] },
        { titulo: 'Video', icono: 'youtube-play', descripcion: 'No tiene casilla Restringido: depende de los niveles que lo contienen.',
          campos: [
              { nombre: 'Título del video', obligatorio: true, detalle: 'Hasta 50 caracteres.' },
              { nombre: 'Descripción', detalle: 'Hasta 450 caracteres. Se ve debajo del video.' },
              { nombre: 'Link del video', obligatorio: true, detalle: 'El enlace completo del video en YouTube. Por ejemplo, https://www.youtube.com/watch?v=… o https://youtu.be/…' },
              { nombre: 'Documento', detalle: 'Un solo archivo PDF, de hasta 10000 KB. Con el botón x lo quitás.' },
          ] },
    ],

    demo: 'ayuda-demo-multimedia',
    demoProps: { vista: 'gestion' },

    botones: [
        { label: 'Agregar',  icono: 'plus-circle', estilo: '',     descripcion: 'Botón verde con el signo más, sin texto. Hay uno en cada recuadro y crea un elemento de ese nivel.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Aparece cuando hay algo elegido en la lista. Abre la ventana con sus datos.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Aparece cuando hay algo elegido en la lista. Pide confirmación con Aceptar o Cancelar.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda lo que cargaste en la ventana.' },
        { label: 'Cerrar',   icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo título es obligatorio.',
          causa: 'Tocaste Guardar sin escribir el título.',
          solucion: 'Completalo y guardá de nuevo.' },
        { mensaje: 'El campo link es obligatorio.',
          causa: 'Falta el enlace del video.',
          solucion: 'Copiá la dirección del video en YouTube y pegala en Link del video.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'Al guardar un video, suele ser el enlace: no es de YouTube, es de una lista de reproducción, o es de un video corto (shorts) o en vivo (live).',
          solucion: 'Usá un enlace con la forma youtube.com/watch?v=… o youtu.be/… Si sigue igual, avisá a Sistemas.' },
        { mensaje: 'El tipo de archivo no es aceptado',
          causa: 'El documento no es un PDF.',
          solucion: 'Convertilo a PDF y volvé a elegirlo.' },
        { mensaje: 'Archivo demasiado grande. (Max 10000 KB)',
          causa: 'El PDF pesa más de lo permitido.',
          solucion: 'Reducí su tamaño y volvé a elegirlo.' },
    ],

    edicion: {
        texto: 'Elegí el elemento en su lista, tocá Editar, corregí y guardá. Lo que no se puede cambiar es su lugar: un video no se pasa a otra sección, ni una sección a otra subcategoría.',
        callouts: [
            { tipo: 'warning', titulo: 'Revisá Restringido al crear varias subcategorías seguidas',
              contenido: 'La ventana de una subcategoría nueva <strong>conserva la casilla como la dejaste</strong> en la anterior.' },
        ],
    },

    impacto: [
        { modulo: 'Visualizar contenido', efecto: 'Lo que guardás se ve al abrir o recargar esa pantalla. No hay un paso aparte para publicar.', reversible: true },
        { modulo: 'Tildar Restringido', efecto: 'Esa categoría, subcategoría o sección, con todo lo que tiene adentro, deja de verse para quienes tienen acceso limitado.', reversible: true },
        { modulo: 'Eliminar un video', efecto: 'Sale de la sección. El video sigue en YouTube.', reversible: false },
        { modulo: 'Eliminar una categoría, subcategoría o sección', efecto: 'Sale de la lista. La confirmación no avisa si tiene contenido adentro, y no hay forma de recuperarla desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MULTIMEDIA > Gestionar contenido',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: PEDIR_ACCESO },
        { mensaje: 'No veo el recuadro Secciones o el recuadro Videos',
          causa: 'Falta elegir el nivel anterior.',
          solucion: 'Elegí la categoría, después la subcategoría y después la sección.' },
        { mensaje: 'No veo los botones Editar y Eliminar',
          causa: 'No hay nada elegido en la lista de ese recuadro.',
          solucion: 'Elegí un elemento de la lista.' },
        { mensaje: 'Cargué una categoría y no aparece en Visualizar contenido',
          causa: 'Todavía no tiene subcategorías, o está restringida y tu usuario tiene acceso limitado.',
          solucion: 'Agregale al menos una subcategoría y revisá la casilla Restringido.' },
    ],

    faq: [
        { p: '¿Puedo subir un video desde mi computadora?',
          r: 'No. Tiene que estar en YouTube. Acá se carga solo su enlace.' },
        { p: '¿Puedo cambiar el orden de los videos o las categorías?',
          r: 'No, la pantalla no tiene esa opción.' },
        { p: '¿Cómo paso un video a otra sección?',
          r: 'Cargalo de nuevo en la sección correcta y eliminá el anterior.' },
        { p: '¿Puedo eliminar una categoría que tiene videos?',
          r: 'Eliminá primero su contenido, de adentro hacia afuera: videos, secciones, subcategorías y, al final, la categoría. Así no queda nada suelto.' },
    ],

    relacionados: [
        { titulo: 'Visualizar contenido multimedia', ruta: '/ayuda_multimedia_visualizacion' },
        { titulo: 'Modelos 3D',                      ruta: '/ayuda_modelos_3d' },
        { titulo: 'Volver al índice de ayuda',       ruta: '/ayuda_general' },
    ],
};
