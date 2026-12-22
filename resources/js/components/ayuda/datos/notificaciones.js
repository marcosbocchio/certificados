const PEDIR_ACCESO = 'Pedile a quien administra los accesos que lo habilite si lo necesitás.';
const ERROR_GENERAL = {
    mensaje: 'Ocurrió un error al procesar la solicitud.',
    causa: 'El sistema no pudo guardar los cambios.',
    solucion: 'Revisá los datos y probá de nuevo. Si sigue igual, avisá a Sistemas.',
};

export default {
    hero: {
        titulo: 'Notificaciones y alarmas',
        descripcion: 'Acá se leen los avisos del sistema, se define con cuánta anticipación salen y quién los recibe.',
    },

    variantes: [
        { id: 'ver', label: 'Ver notificaciones',
          hero: { titulo: 'Ver notificaciones', descripcion: 'Son tus avisos: documentación que está por vencer y demoras en la carga de dosimetría. Los leés, los marcás como leídos o los borrás.' },
          demoProps: { vista: 'ver' } },
        { id: 'alarmas', label: 'Alarmas',
          hero: { titulo: 'Alarmas', descripcion: 'Definís qué avisos están activos y cuántos días antes del vencimiento salen.' },
          demoProps: { vista: 'alarmas' } },
        { id: 'asignar', label: 'Asignar Alarmas',
          hero: { titulo: 'Asignar Alarmas', descripcion: 'Elegís qué personas reciben los avisos de cada alarma. El sistema las llama receptores.' },
          demoProps: { vista: 'asignar' } },
    ],

    ir_a: {
        label: 'Ir a Ver notificaciones',
        ruta: '/area/enod/notificaciones',
        ruta_key: 'notificaciones',
        icono: 'bell-o',
        permiso: 'NOTIFICACIONES',
    },

    acciones: {
        ver: [
            { icono: 'bell-o',       titulo: 'Leer tus avisos',             detalle: 'Del más nuevo al más viejo, con su fecha.' },
            { icono: 'check-circle', titulo: 'Marcarlos como leídos',       detalle: 'De a uno o todos juntos. También podés volver atrás.' },
            { icono: 'trash',        titulo: 'Borrarlos',                   detalle: 'De a uno o todos juntos. No pide confirmación.' },
        ],
        alarmas: [
            { icono: 'toggle-on',    titulo: 'Activar o desactivar avisos', detalle: 'Con la casilla Activo de cada alarma.' },
            { icono: 'calendar',     titulo: 'Definir la anticipación',     detalle: 'Hasta dos avisos por documento, cada uno con su cantidad de días.' },
            { icono: 'tint',         titulo: 'Configurar dosimetría',       detalle: 'Cada cuántas semanas se avisan las demoras en la carga.' },
        ],
        asignar: [
            { icono: 'list',         titulo: 'Ver quién recibe cada aviso', detalle: 'Elegís la alarma y a la derecha aparecen sus receptores.' },
            { icono: 'user-plus',    titulo: 'Sumar una persona',           detalle: 'La elegís en Receptor y tocás el signo más.' },
            { icono: 'user-times',   titulo: 'Quitar una persona',          detalle: 'Con el signo menos de su fila.' },
        ],
    },

    dependencias: {
        ver: [
            { entidad: 'La forma de aviso de tu usuario', descripcion: 'En "MAESTROS > Usuarios", el bloque Alarmas define si recibís avisos por web, por mail o por los dos medios.', ruta: '/gestionar_usuarios', critico: false },
        ],
        alarmas: [
            { entidad: 'Documentación con fecha de caducidad', descripcion: 'Es la fecha que se controla. Se carga en Maestros > Documentaciones.', ruta: '/ayuda_gestion_documentaciones', critico: true },
            { entidad: 'Receptores', descripcion: 'Son quienes reciben los avisos. Se cargan en Notificaciones > Asignar Alarmas.', critico: true },
        ],
        asignar: [
            { entidad: 'La alarma activa', descripcion: 'Si está desactivada, no sale ningún aviso aunque tenga receptores. Se activa en Notificaciones > Alarmas.', critico: true },
            { entidad: 'El usuario de cada receptor', descripcion: 'Tiene que ser personal de Enod y estar habilitado.', ruta: '/gestionar_usuarios', critico: true },
        ],
    },

    acceso: {
        ver: {
            texto: 'Entrás desde el menú lateral, en "NOTIFICACIONES > Ver notificaciones", o con la campana de arriba a la derecha y "Ver detalle". La opción del menú aparece solo si tu usuario la tiene habilitada.',
            items: [
                { icono: 'user',   titulo: 'Qué avisos ves', detalle: 'Solo los tuyos.' },
                { icono: 'bell-o', titulo: 'La campana',     detalle: 'Muestra cuántos avisos tenés sin leer. Al tocarla los ves agrupados por tipo. Esos renglones no abren nada: usá "Ver detalle".' },
            ],
        },
        alarmas: {
            texto: 'Entrás desde el menú lateral, en "NOTIFICACIONES > Alarmas". La opción aparece solo si tu usuario la tiene habilitada.',
            items: [
                { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Todos los que ven esta pantalla. Los cambios valen para todo el sistema, no solo para tu usuario.' },
            ],
        },
        asignar: {
            texto: 'Entrás desde el menú lateral, en "NOTIFICACIONES > Asignar Alarmas". La opción aparece solo si tu usuario la tiene habilitada.',
            items: [
                { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Todos los que ven esta pantalla.' },
            ],
        },
    },

    pasos: {
        ver: [
            { titulo: 'Abrí tus avisos',
              detalle: 'Desde la campana o desde el menú lateral.',
              resultado: 'Ves la lista, con el más nuevo arriba.' },
            { titulo: 'Leé el aviso',
              detalle: 'El título dice de qué se trata. El texto dice qué documento vence y cuándo, o qué persona tiene demora y en qué fechas.',
              resultado: 'Con esos datos ya sabés qué buscar. El título no abre el documento.' },
            { titulo: 'Tocá "Marcar leído"',
              detalle: 'Está al pie de cada aviso.',
              resultado: 'El texto pasa a gris, el botón cambia a "Desmarcar leído" y baja el número de la campana.' },
            { titulo: 'Borrá los que ya no necesites',
              detalle: 'Tocá "Borrar" en el aviso. Se borra en el momento, sin preguntar.',
              resultado: 'El aviso sale de la lista.' },
        ],
        alarmas: [
            { titulo: 'Buscá la alarma',
              detalle: 'La tabla "Alarmas de documentaciones" tiene una fila por tipo.',
              resultado: 'Ves su descripción, los días de cada aviso y si está activa.' },
            { titulo: 'Tocá la celda que querés cambiar',
              detalle: 'La descripción, los días del primer aviso o los del segundo.',
              resultado: 'La fila se abre para escribir. El tipo no se puede cambiar.' },
            { titulo: 'Escribí los días de cada aviso',
              detalle: 'Es cuántos días antes del vencimiento sale. Por ejemplo, 30 y 15.',
              resultado: 'Con ese ejemplo, un documento que vence el 31 de enero se avisa el 1 y el 16 de enero.' },
            { titulo: 'Tildá "Activo"',
              detalle: 'O destildalo, si no querés que esa alarma avise.',
              resultado: 'El cambio todavía no está guardado.' },
            { titulo: 'Tocá "Actualizar"',
              detalle: 'Está al final de la pantalla, debajo de "Alarmas de dosimetría". Guarda las dos partes juntas.',
              resultado: 'Aparece el aviso «Solicitud procesada con éxito.»' },
        ],
        asignar: [
            { titulo: 'Elegí la alarma',
              detalle: 'En la lista Alarmas, a la izquierda. Al entrar ya viene elegida la primera.',
              resultado: 'A la derecha aparecen las personas que hoy la reciben.' },
            { titulo: 'Elegí a la persona',
              detalle: 'En la lista Receptor.',
              resultado: 'Queda elegida, pero todavía no está en la tabla.' },
            { titulo: 'Tocá el signo más',
              detalle: 'Está al lado de Receptor. Para quitar a alguien, usá el signo menos de su fila.',
              resultado: 'La persona pasa a la tabla de la derecha.' },
            { titulo: 'Tocá "Actualizar"',
              detalle: 'Guarda los receptores de la alarma elegida.',
              resultado: 'Aparece el aviso «Solicitud procesada con éxito.»' },
            { titulo: 'Repetí con las otras alarmas',
              detalle: 'Cada una tiene su propia lista. Guardá antes de cambiar de alarma: si no, se pierde lo que hiciste.',
              resultado: 'Cada alarma queda con sus receptores.' },
        ],
    },

    titulos: { bloques: 'Cómo leer la pantalla' },
    bloques: {
        ver: [
            { titulo: 'Cada aviso', icono: 'bell-o', descripcion: 'Uno debajo del otro, en una línea de tiempo.',
              campos: [
                  { nombre: 'Fecha', detalle: 'El día en que salió el aviso.' },
                  { nombre: 'Vencimiento documentación de…', detalle: 'Un documento está por vencer. El título termina con su tipo, por ejemplo USUARIO, EQUIPO o VEHICULO.' },
                  { nombre: 'Aviso demora en carga de dosimetría', detalle: 'A una persona le faltan cargar días. El texto dice quién y qué fechas.' },
                  { nombre: 'Texto en gris', detalle: 'El aviso ya está marcado como leído.' },
              ] },
        ],
        alarmas: [
            { titulo: 'Alarmas de documentaciones', icono: 'file-text-o', descripcion: 'Una fila por tipo de documentación o de equipamiento.',
              campos: [
                  { nombre: 'Tipo', detalle: 'Qué controla la alarma. No se puede cambiar acá.' },
                  { nombre: 'Descripción', detalle: 'Un texto para reconocerla.' },
                  { nombre: 'Días 1.º aviso', detalle: 'Cuántos días antes del vencimiento sale el primer aviso.' },
                  { nombre: 'Días 2.º aviso', detalle: 'Cuántos días antes sale el segundo. Tiene que ser un número menor que el primero para que funcione como recordatorio.' },
                  { nombre: 'Activo', detalle: 'Si está destildada, esa alarma no avisa.' },
              ] },
            { titulo: 'Alarmas de dosimetría', icono: 'tint', descripcion: 'Avisa cuando alguien está atrasado en la carga de su dosimetría.',
              campos: [
                  { nombre: 'Activo', detalle: 'Si está destildada, no se avisan las demoras.' },
                  { nombre: 'Período notificación', obligatorio: true, detalle: 'Cada cuánto se repite el aviso: 1, 2, 3 o 4 semanas.' },
                  { nombre: 'Días para el aviso', obligatorio: true, detalle: 'La cantidad de días que usa el sistema para considerar que una carga está demorada.' },
              ] },
        ],
        asignar: [
            { titulo: 'Datos de la pantalla', icono: 'users', descripcion: 'A la izquierda elegís y a la derecha ves el resultado.',
              campos: [
                  { nombre: 'Alarmas', detalle: 'Las mismas de la pantalla Alarmas, incluida la de dosimetría. Se ven todas, estén activas o no.' },
                  { nombre: 'Receptor', detalle: 'El personal de Enod habilitado. Los usuarios de clientes no aparecen.' },
                  { nombre: 'NOMBRE', detalle: 'La tabla con los receptores de la alarma elegida.' },
              ] },
        ],
    },

    demo: 'ayuda-demo-notificaciones',

    botones: {
        ver: [
            { label: 'Marcar leído', icono: '', estilo: '',     descripcion: 'Marca ese aviso como leído. Después el mismo botón dice "Desmarcar leído".' },
            { label: 'Borrar',       icono: '', estilo: 'rojo', descripcion: 'Borra ese aviso en el momento, sin pedir confirmación.' },
            { label: 'Más opciones', icono: 'ellipsis-v', estilo: 'gris', descripcion: 'Los tres puntos de arriba a la izquierda. Abre las opciones para todos los avisos: Borrar todos, Marcar todos como leídos y Desmarcar todos como leídos.' },
        ],
        alarmas: [
            { label: 'Actualizar', icono: '', estilo: '', descripcion: 'Guarda todos los cambios de la pantalla: las dos partes y todas las filas.' },
        ],
        asignar: [
            { label: 'Agregar',    icono: 'plus-circle',  estilo: 'gris', descripcion: 'Signo más, al lado de Receptor. Pasa la persona a la tabla.' },
            { label: 'Quitar',     icono: 'minus-circle', estilo: 'gris', descripcion: 'Signo menos de cada fila. Saca a la persona de la tabla, sin pedir confirmación.' },
            { label: 'Actualizar', icono: '',             estilo: '',     descripcion: 'Guarda la tabla. Hasta que no lo toques, los cambios no quedan.' },
        ],
    },

    errores: {
        ver: [
            { mensaje: 'No tienes notificaciones',
              causa: 'No recibiste avisos o ya los borraste todos.',
              solucion: 'No hace falta hacer nada. Si esperabas un aviso, mirá las preguntas frecuentes.' },
        ],
        alarmas: [ERROR_GENERAL],
        asignar: [
            { mensaje: 'El registro ya existe.',
              causa: 'Esa persona ya está en la tabla.',
              solucion: 'No la agregues de nuevo.' },
            ERROR_GENERAL,
        ],
    },

    calculos: {
        ver: [
            { que: 'Número de la campana', como: 'cuenta tus avisos sin leer. Baja cuando marcás uno como leído o borrás uno sin leer.' },
        ],
        alarmas: [
            { que: 'Control diario', como: 'una vez por día el sistema compara la fecha de caducidad de cada documento con los días de su alarma. Avisa solo el día en que coinciden exactamente.' },
            { que: 'Avisos por mail', como: 'los vencimientos del día llegan juntos en un correo de resumen, no uno por uno.' },
            { que: 'Alarmas nuevas', como: 'al crear un tipo de equipamiento se agrega su alarma, con 30 y 15 días y desactivada. Hay que activarla acá.' },
        ],
        asignar: [
            { que: 'Documentos de una persona', como: 'el aviso le llega a la persona y también a los receptores. A cada uno, por web o por mail, según lo que tenga tildado en su usuario. Si la persona está exceptuada, ese vencimiento no se le avisa a nadie.' },
            { que: 'Documentos institucionales, procedimientos, fuentes, equipos y vehículos', como: 'el aviso les llega solo a los receptores, siempre por web y por mail.' },
            { que: 'Demoras de dosimetría', como: 'el aviso le llega a la persona demorada y a los receptores, según lo que tenga tildado cada uno.' },
        ],
    },

    impacto: {
        ver: [
            { modulo: 'Marcar leído', efecto: 'Cambia solo tu lista y tu campana. No modifica el documento ni lo que ven los demás.', reversible: true },
            { modulo: 'Borrar', efecto: 'El aviso sale de tu lista. No se puede recuperar desde la pantalla. El documento sigue igual.', reversible: false },
        ],
        alarmas: [
            { modulo: 'Días de aviso', efecto: 'Valen desde el próximo control diario, para todos los documentos de ese tipo.', reversible: true },
            { modulo: 'Destildar Activo', efecto: 'Nadie recibe avisos de esa alarma hasta que la vuelvas a activar. Los que ya salieron no se borran.', reversible: true },
        ],
        asignar: [
            { modulo: 'Agregar un receptor', efecto: 'Recibe los avisos que salgan de ahora en más. No le llegan los anteriores.', reversible: true },
            { modulo: 'Quitar un receptor', efecto: 'Deja de recibir avisos de esa alarma. Los que ya tenía siguen en su lista.', reversible: true },
        ],
    },

    no_veo: {
        ver: [
            { mensaje: 'No veo NOTIFICACIONES en el menú',
              causa: 'Tu usuario no tiene habilitada esta sección. La campana la ven todos, pero "Ver detalle" no abre si falta el acceso.',
              solucion: PEDIR_ACCESO },
            { mensaje: 'No encuentro un buscador o un filtro',
              causa: 'Esta pantalla no tiene.',
              solucion: 'Recorré la lista: está ordenada por fecha.' },
        ],
        alarmas: [
            { mensaje: 'No veo NOTIFICACIONES > Alarmas',
              causa: 'Tu usuario no tiene habilitada esta pantalla. Se habilita aparte de Ver notificaciones.',
              solucion: PEDIR_ACCESO },
            { mensaje: 'No encuentro un botón para crear o eliminar alarmas',
              causa: 'Esta pantalla no lo tiene.',
              solucion: 'Si una no hace falta, destildá Activo. Las de equipos se agregan al crear el tipo en "MAESTROS > Tipos Equipamiento".' },
        ],
        asignar: [
            { mensaje: 'No veo NOTIFICACIONES > Asignar Alarmas',
              causa: 'Tu usuario no tiene habilitada esta pantalla. Se habilita aparte de las otras dos.',
              solucion: PEDIR_ACCESO },
            { mensaje: 'Una persona no aparece en Receptor',
              causa: 'Su usuario no está habilitado, o es de un cliente.',
              solucion: 'Pedí que lo revisen en "MAESTROS > Usuarios".' },
            { mensaje: 'La lista Receptor está en gris',
              causa: 'No hay ninguna alarma elegida.',
              solucion: 'Elegí primero la alarma.' },
        ],
    },

    faq: {
        ver: [
            { p: 'Me venció un documento y no me avisaron, ¿por qué?',
              r: 'Puede ser que la alarma esté desactivada, que tu usuario esté exceptuado o no tenga tildado Notificar por web, o que el documento se haya cargado cuando ya faltaban menos días que los del aviso.' },
            { p: '¿Puedo abrir el documento desde el aviso?',
              r: 'No. Buscalo en Maestros > Documentaciones con los datos que dice el texto.' },
            { p: 'Borré todos los avisos sin querer, ¿los recupero?',
              r: 'Desde la pantalla no se puede. Los vencimientos los podés revisar en Maestros > Documentaciones.' },
        ],
        alarmas: [
            { p: 'Cambié los días y no salió ningún aviso, ¿está mal?',
              r: 'No necesariamente. El aviso sale solo cuando faltan exactamente esos días. Si pusiste 30 y a un documento le faltan 20, recién se va a avisar con el segundo aviso, si es de menos de 20 días.' },
            { p: '¿Se avisa cuando un documento ya venció?',
              r: 'No por separado. Los avisos salen los días que definís acá. Si ponés 0, sale el mismo día del vencimiento.' },
            { p: '¿Todos los documentos tienen alarma?',
              r: 'No. Los documentos de tipo OT no generan avisos.' },
        ],
        asignar: [
            { p: 'Agregué a una persona y al volver no estaba, ¿qué pasó?',
              r: 'Faltó tocar Actualizar antes de cambiar de alarma o de salir de la pantalla.' },
            { p: '¿Puedo asignar varias alarmas a la vez?',
              r: 'No. Se guardan de a una.' },
            { p: '¿Hace falta agregar como receptor al dueño del documento?',
              r: 'Para sus propios documentos, no: el aviso le llega igual, salvo que esté exceptuado en su usuario.' },
        ],
    },

    relacionados: [
        { titulo: 'Gestionar documentaciones', ruta: '/ayuda_gestion_documentaciones' },
        { titulo: 'Gestionar usuarios',        ruta: '/gestionar_usuarios' },
        { titulo: 'Volver al índice de ayuda', ruta: '/ayuda_general' },
    ],
};
