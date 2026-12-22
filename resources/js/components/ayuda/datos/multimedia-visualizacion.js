const PEDIR_ACCESO = 'Pedile a quien administra los accesos que lo habilite si lo necesitás.';

export default {
    hero: {
        titulo: 'Visualizar contenido',
        descripcion:
            'Acá mirás los videos cargados en el sistema, agrupados por tema. Algunos tienen además un documento PDF. ' +
            'Es una pantalla de consulta: no modifica nada.',
    },

    ir_a: {
        label: 'Ir a Visualizar contenido',
        ruta: '/multimedia',
        ruta_key: 'pantalla',
        icono: 'film',
        permiso: 'C_visualiza_cursos',
    },

    acciones: [
        { icono: 'th-large',     titulo: 'Recorrer los temas', detalle: 'Cada categoría muestra sus subcategorías en tarjetas.' },
        { icono: 'youtube-play', titulo: 'Mirar un video',     detalle: 'Dentro de la misma pantalla, sin salir del sistema.' },
        { icono: 'file-pdf-o',   titulo: 'Abrir el documento', detalle: 'Si el video tiene un PDF, se abre en una pestaña nueva.' },
    ],

    dependencias: [
        { entidad: 'Contenido cargado', descripcion: 'Los videos se cargan en Multimedia > Gestionar contenido.', ruta: '/ayuda_multimedia_gestion', critico: true },
        { entidad: 'Una conexión que permita abrir YouTube', descripcion: 'Los videos se reproducen desde ahí. Si tu red lo bloquea, no se van a ver.', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MULTIMEDIA > Visualizar contenido". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'unlock', titulo: 'Con acceso a todo el contenido', detalle: 'Ves todas las categorías, subcategorías y secciones.' },
            { icono: 'lock',   titulo: 'Con acceso limitado',            detalle: 'No ves lo que está marcado como restringido, ni lo que tiene adentro. La pantalla no avisa que falta algo.' },
        ],
    },

    pasos_intro: 'Para mirar un video:',
    pasos: [
        { titulo: 'Buscá el tema',
          detalle: 'Cada franja es una categoría. Pasá sus tarjetas con las flechas de los costados o los puntos de abajo.',
          resultado: 'Cada tarjeta muestra el nombre y la descripción de una subcategoría.' },
        { titulo: 'Tocá la tarjeta',
          detalle: 'La de la subcategoría que te interesa.',
          resultado: 'Se abre la pantalla VIDEOS, con las secciones y el reproductor.' },
        { titulo: 'Abrí una sección',
          detalle: 'Tocá su signo más. Al entrar están todas cerradas.',
          resultado: 'Se despliega la lista de sus videos.' },
        { titulo: 'Elegí el video',
          detalle: 'Tocá su título.',
          resultado: 'El video aparece en el reproductor, con su descripción debajo.' },
        { titulo: 'Reproducilo',
          detalle: 'Tocá el botón de reproducir sobre el video.',
          resultado: 'Lo manejás con los controles de YouTube. También podés verlo en pantalla completa.' },
    ],

    titulos: { bloques: 'Cómo leer la pantalla' },
    bloques: [
        { titulo: 'Inicio', icono: 'th-large', descripcion: 'Una franja por categoría.',
          campos: [
              { nombre: 'Título de la franja', detalle: 'El nombre de la categoría.' },
              { nombre: 'Número de la derecha', detalle: 'Cuántas subcategorías ves en esa categoría. No se muestra en pantallas chicas.' },
              { nombre: 'Tarjetas', detalle: 'Las subcategorías, con su descripción.' },
          ] },
        { titulo: 'Pantalla VIDEOS', icono: 'youtube-play', descripcion: 'Lo que se abre al tocar una tarjeta.',
          campos: [
              { nombre: 'Secciones', detalle: 'Agrupan los videos. Una sección puede estar vacía.' },
              { nombre: 'Ícono de PDF', detalle: 'Aparece al lado de los videos que tienen un documento.' },
              { nombre: 'Reproductor', detalle: 'Al entrar no tiene ningún video: se carga cuando elegís uno.' },
          ] },
    ],

    demo: 'ayuda-demo-multimedia',
    demoProps: { vista: 'visualizacion' },

    botones: [
        { label: 'Flechas y puntos', icono: 'chevron-right', estilo: 'gris', descripcion: 'Pasan las tarjetas de una categoría.' },
        { label: 'Abrir sección',    icono: 'plus',          estilo: 'gris', descripcion: 'Muestra u oculta los videos de esa sección. Tiene solo el ícono.' },
        { label: 'PDF',              icono: 'file-pdf-o',    estilo: 'gris', descripcion: 'Abre el documento del video en una pestaña nueva. Tiene solo el ícono.' },
    ],

    no_veo: [
        { mensaje: 'No veo MULTIMEDIA > Visualizar contenido',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: PEDIR_ACCESO },
        { mensaje: 'La pantalla se abre vacía',
          causa: 'No hay contenido cargado, o tu usuario puede entrar pero no tiene definido qué contenido ver.',
          solucion: 'Pedile a quien administra los accesos que lo revise.' },
        { mensaje: 'Falta una categoría, una subcategoría o una sección que otra persona ve',
          causa: 'Está restringida y tu usuario tiene acceso limitado.',
          solucion: PEDIR_ACCESO },
        { mensaje: 'Un video no tiene el ícono de PDF',
          causa: 'No se le cargó un documento.',
          solucion: 'Si debería tenerlo, avisá a quien gestiona el contenido.' },
        { mensaje: 'No encuentro el buscador',
          causa: 'Esta pantalla no tiene.',
          solucion: 'Recorré las categorías y sus tarjetas.' },
    ],

    faq: [
        { p: 'Elegí un video y no se ve, ¿qué hago?',
          r: 'Probá abrir YouTube en otra pestaña. Si no abre, tu red puede estar bloqueándolo. Si abre, avisá a quien gestiona el contenido para que revise el enlace del video.' },
        { p: '¿Queda registrado qué videos miré?',
          r: 'No, esta pantalla no lo registra.' },
        { p: '¿Cómo vuelvo a las categorías?',
          r: 'Tocá de nuevo "MULTIMEDIA > Visualizar contenido" en el menú lateral.' },
    ],

    relacionados: [
        { titulo: 'Gestionar contenido multimedia', ruta: '/ayuda_multimedia_gestion', permiso: 'C_edita' },
        { titulo: 'Modelos 3D',                     ruta: '/ayuda_modelos_3d', permiso: 'M_modelos_3d' },
        { titulo: 'Volver al índice de ayuda',      ruta: '/ayuda_general' },
    ],
};
