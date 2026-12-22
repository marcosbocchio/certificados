const PEDIR_ACCESO = 'Pedile a quien administra los accesos que lo habilite si lo necesitás.';

// Textos que valen igual para la carga de horas y la de servicios.
const FRENTE_USUARIO = { entidad: 'Tu usuario asociado al frente', descripcion: 'Se hace en Maestros > Frentes, con el botón Usuarios. Solo podés cargar y editar en tus frentes.', ruta: '/ayuda_gestion_frentes', critico: true };
const FRENTE_CONTROL = { entidad: 'Frente con Control de Horas Extras', descripcion: 'Es una casilla del frente. Si no está tildada, el frente no aparece para cargar.', ruta: '/ayuda_gestion_frentes', critico: true };
const EDICION = {
    texto: 'Con el lápiz del listado abrís el día cargado. Podés sumar, corregir o quitar personas. El frente y la fecha no se pueden cambiar. Al guardar aparece el aviso «Detalles actualizados con éxito».',
    callouts: [
        { tipo: 'warning', titulo: 'Editar borra las marcas de pago de ese día',
          contenido: 'Si alguna fila ya estaba pagada o marcada como No Pagar, al guardar la edición <strong>vuelve a quedar pendiente</strong> en las pantallas de pago. Avisá a quien carga los pagos.' },
    ],
};
const ERRORES_CARGA = [
    { mensaje: 'Debe seleccionar un frente / Debe seleccionar una fecha / Debe agregar al menos un detalle',
      causa: 'Tocaste Guardar sin ese dato. «Detalle» es cada fila de la tabla.',
      solucion: 'Completalo. Para sumar una fila, tocá el signo más.' },
    { mensaje: 'El operador tiene el mes cerrado / El operador tiene la semana 1 cerrada',
      causa: 'Esa persona ya tiene registrado el cierre de ese mes o de esa semana.',
      solucion: 'No se la puede agregar en esa fecha. Consultá a quien administra los pagos.' },
    { mensaje: 'Error al guardar / Error al actualizar los detalles',
      causa: 'El sistema no pudo guardar.',
      solucion: 'Probá de nuevo. Si sigue igual, avisá a Sistemas.' },
];
const NO_VEO_CARGA = [
    { mensaje: 'La lista Frente está vacía o falta uno',
      causa: 'Tu usuario no está asociado a ese frente, o el frente no tiene tildado Control de Horas Extras.',
      solucion: 'Pedí que lo revisen en "MAESTROS > Frentes".' },
    { mensaje: 'Una fecha está en gris en el calendario',
      causa: 'Ese día ya está cargado para ese frente.',
      solucion: 'Buscalo en el listado y abrilo con el lápiz.' },
    { mensaje: 'El lápiz está en gris',
      causa: 'Tu usuario no está asociado al frente de esa fila.',
      solucion: 'Pedí que te asocien en "MAESTROS > Frentes".' },
    { mensaje: 'Una persona no aparece en Operador',
      causa: 'Su usuario no está habilitado, o es de un cliente.',
      solucion: 'Pedí que lo revisen en "MAESTROS > Usuarios".' },
];
const FAQ_BORRAR = { p: 'Cargué un día por error, ¿cómo lo borro?',
    r: 'No hay botón para eliminar. Abrilo con el lápiz, quitá todas las filas con el signo menos y guardá: el día deja de verse en el listado y la fecha se puede volver a cargar.' };
const LISTADO = { titulo: 'El listado', icono: 'list', descripcion: 'Lo primero que ves. Una fila por frente y día.',
    campos: [
        { nombre: 'Fecha', detalle: 'Filtra por mes.' },
        { nombre: 'Frente', detalle: 'Filtra por frente. Se ven los de todos los frentes, aunque no estés asociado.' },
    ] };

export default {
    hero: {
        titulo: 'Asistencias',
        descripcion: 'Acá se cargan las horas y los servicios extras del personal, se consultan por mes y se marcan como pagados.',
    },

    variantes: [
        { id: 'horas', label: 'Carga Horas Extras',
          hero: { titulo: 'Carga Horas Extras', descripcion: 'Registrás, para un frente y un día, a qué hora entró y salió cada persona, y si corresponde pagarle hora extra, sábado, domingo o feriado.' },
          demoProps: { vista: 'horas' } },
        { id: 'servicios', label: 'Carga Servicios Extras',
          hero: { titulo: 'Carga Servicios Extras', descripcion: 'Registrás, para un frente y un día, los servicios extras: qué operador lo hizo, con qué ayudante, para qué cliente y en qué parte diario figura.' },
          demoProps: { vista: 'servicios' } },
        { id: 'resumen', label: 'Resúmenes',
          hero: { titulo: 'Resumen Horas Extras y Resumen Servicios Extras', descripcion: 'Son dos pantallas de consulta. Muestran un mes completo de un frente, con una fila por persona y una columna por día, y lo exportan a PDF.' },
          demoProps: { vista: 'resumen' } },
        { id: 'pagos', label: 'Pagos',
          hero: { titulo: 'Pagar Horas Extras y Pagar Servicios Extras', descripcion: 'Son dos pantallas que muestran lo pendiente de pago. Marcás qué se paga, con qué fecha, y qué no se paga.' },
          demoProps: { vista: 'pagos' } },
    ],

    ir_a: {
        label: 'Ir a Carga Horas Extras',
        ruta: '/area/enod/asistencia/horas',
        ruta_key: 'horas',
        icono: 'calendar',
        permiso: 'A_asistencia_acceder',
    },

    acciones: {
        horas: [
            { icono: 'search',      titulo: 'Ver los días cargados',  detalle: 'Se filtran por mes y por frente.' },
            { icono: 'plus-circle', titulo: 'Cargar un día',          detalle: 'Con todas las personas de un frente y sus horarios.' },
            { icono: 'edit',        titulo: 'Corregir un día',        detalle: 'Solo en los frentes a los que está asociado tu usuario.' },
        ],
        servicios: [
            { icono: 'search',      titulo: 'Ver los días cargados',  detalle: 'Se filtran por mes y por frente.' },
            { icono: 'plus-circle', titulo: 'Cargar los servicios de un día', detalle: 'Con su cliente y su número de parte.' },
            { icono: 'edit',        titulo: 'Corregir un día',        detalle: 'Solo en los frentes a los que está asociado tu usuario.' },
        ],
        resumen: [
            { icono: 'calendar',   titulo: 'Revisar un mes',          detalle: 'Día por día, para todas las personas de un frente.' },
            { icono: 'calculator', titulo: 'Ver los totales',         detalle: 'Horas extras, sábados, domingos y feriados, o cantidad de servicios.' },
            { icono: 'file-pdf-o', titulo: 'Exportar a PDF',          detalle: 'El frente completo o una sola persona.' },
        ],
        pagos: [
            { icono: 'list',           titulo: 'Ver lo pendiente',    detalle: 'De todos los frentes, o filtrado por frente y mes.' },
            { icono: 'check-square-o', titulo: 'Marcar lo que se paga', detalle: 'Con la fecha de pago.' },
            { icono: 'ban',            titulo: 'Marcar lo que no se paga', detalle: 'Sale de la lista de pendientes.' },
            { icono: 'file-excel-o',   titulo: 'Exportar a Excel',    detalle: 'Solo en Pagar Servicios Extras.' },
        ],
    },

    dependencias: {
        horas: [
            FRENTE_USUARIO,
            FRENTE_CONTROL,
            { entidad: 'Horas Laborales del frente', descripcion: 'Con ese dato el sistema sabe desde cuándo hay hora extra.', ruta: '/ayuda_gestion_frentes', critico: true },
        ],
        servicios: [
            FRENTE_USUARIO,
            FRENTE_CONTROL,
            { entidad: 'Parte diario', descripcion: 'Tiene que existir: el sistema comprueba su número.', ruta: '/crear_parte_diario', critico: true },
            { entidad: 'Cliente', descripcion: 'En Maestros > Clientes.', ruta: '/ayuda_gestion_cliente', critico: true },
        ],
        resumen: [
            { entidad: 'Días cargados', descripcion: 'En Carga Horas Extras o en Carga Servicios Extras. Los resúmenes solo los muestran.', critico: true },
        ],
        pagos: [
            { entidad: 'Días cargados', descripcion: 'En Pagar Horas Extras aparecen solo las filas que se cargaron con la casilla de pagar tildada.', critico: true },
        ],
    },

    acceso: {
        horas: {
            texto: 'Entrás desde el menú lateral, en "ASISTENCIAS > Carga Horas Extras". La opción aparece solo si tu usuario la tiene habilitada.',
            items: [
                { icono: 'edit', titulo: 'Dónde podés cargar', detalle: 'En los frentes a los que está asociado tu usuario. En los demás ves el listado, con el lápiz en gris.' },
            ],
        },
        servicios: {
            texto: 'Entrás desde el menú lateral, en "ASISTENCIAS > Carga Servicios Extras". La opción aparece solo si tu usuario la tiene habilitada.',
            items: [
                { icono: 'edit', titulo: 'Dónde podés cargar', detalle: 'En los frentes a los que está asociado tu usuario. En los demás ves el listado, con el lápiz en gris.' },
            ],
        },
        resumen: {
            texto: 'Entrás desde el menú lateral, en "ASISTENCIAS > Resumen Horas Extras" o "ASISTENCIAS > Resumen Servicios Extras". Las opciones aparecen solo si tu usuario las tiene habilitadas.',
            items: [
                { icono: 'eye',  titulo: 'Son solo de consulta', detalle: 'Acá no se carga ni se corrige nada.' },
                { icono: 'list', titulo: 'Qué frentes se ven',   detalle: 'Todos los que tienen tildado Control de Horas Extras.' },
            ],
        },
        pagos: {
            texto: 'Entrás desde el menú lateral, en "ASISTENCIAS > Pagar Horas Extras" o "ASISTENCIAS > Pagar Servicios Extras". Las opciones aparecen solo si tu usuario las tiene habilitadas.',
            items: [
                { icono: 'list', titulo: 'Qué frentes se ven', detalle: 'Al entrar, los pendientes de todos los frentes, aunque no estés asociado.' },
            ],
        },
    },

    pasos: {
        horas: [
            { titulo: 'Tocá "Nuevo"',
              detalle: 'Está arriba del listado, a la izquierda.',
              resultado: 'Se abre la pantalla de carga.' },
            { titulo: 'Elegí el Frente y después la Fecha',
              detalle: 'Hacelo en ese orden y antes de cargar personas. Los días que ya están cargados para ese frente aparecen en gris.',
              resultado: 'Si más tarde cambiás la fecha, la tabla se vacía.' },
            { titulo: 'Cargá a la persona y su horario',
              detalle: 'Elegí el Operador y corregí la Entrada y la Salida, que vienen en 08:00 y 16:00.',
              resultado: 'Si corresponde, aparece tildada la casilla "Pagar Hora Extra" o "Pagar Sab. / Dom. / Feriado". Destildala si no se paga.' },
            { titulo: 'Tocá el signo más',
              detalle: 'Repetí con cada persona del frente.',
              resultado: 'La persona pasa a la tabla. Ahí podés corregir su responsabilidad, sus horarios y la casilla de pago.' },
            { titulo: 'Tocá "Guardar"',
              detalle: 'Está al final de la pantalla.',
              resultado: 'Aparece un aviso de guardado exitoso y volvés al listado.' },
        ],
        servicios: [
            { titulo: 'Tocá "Nuevo"',
              detalle: 'Está arriba del listado, a la izquierda.',
              resultado: 'Se abre la pantalla de carga.' },
            { titulo: 'Elegí el Frente y después la Fecha',
              detalle: 'Hacelo en ese orden y antes de cargar servicios. Los días que ya tienen servicios para ese frente aparecen en gris.',
              resultado: 'Si más tarde cambiás la fecha, la tabla se vacía.' },
            { titulo: 'Completá el servicio',
              detalle: 'Elegí Operador y Cliente, corregí Entrada y Salida, y escribí el número de Parte. Ayudante y Técnica son opcionales.',
              resultado: 'Si el servicio abarca dos partes, escribilos con un guion: 1523-1524.' },
            { titulo: 'Tocá el signo más',
              detalle: 'El sistema comprueba que el parte exista.',
              resultado: 'El servicio pasa a la tabla. Repetí con los demás.' },
            { titulo: 'Tocá "Guardar"',
              detalle: 'Está al final de la pantalla.',
              resultado: 'Aparece un aviso de guardado exitoso y volvés al listado.' },
        ],
        resumen: [
            { titulo: 'Abrí el resumen que necesitás',
              detalle: 'Horas Extras o Servicios Extras, en el menú ASISTENCIAS.',
              resultado: 'Ves los filtros y la tabla vacía.' },
            { titulo: 'Elegí el Frente y después el Mes y Año',
              detalle: 'Hacen falta los dos.',
              resultado: 'La tabla se carga sola y se completa "Días Hábiles del Mes".' },
            { titulo: 'Leé la fila de cada persona',
              detalle: 'Las columnas de los totales están al final, a la derecha.',
              resultado: 'Los colores de los días distinguen días de semana, sábados, domingos y feriados.' },
            { titulo: 'Exportá si lo necesitás',
              detalle: 'Tocá "Exportar PDF" para el frente completo, o el nombre de una persona para ver solo su mes.',
              resultado: 'El PDF se abre en una pestaña nueva.' },
        ],
        pagos: [
            { titulo: 'Abrí la pantalla de pago',
              detalle: 'Horas Extras o Servicios Extras, en el menú ASISTENCIAS.',
              resultado: 'Ves todo lo pendiente. En Horas Extras hay un recuadro por persona.' },
            { titulo: 'Filtrá por Frente y Mes',
              detalle: 'La pantalla los marca con asterisco, pero podés usar uno, los dos o ninguno.',
              resultado: 'La lista se actualiza sola.' },
            { titulo: 'Marcá cada fila',
              detalle: 'Tildá Pagar o No Pagar. Para pagar todo, usá la casilla junto al nombre de la persona (Horas Extras) o la del título Pagar (Servicios Extras).',
              resultado: 'Las filas sin marcar quedan pendientes.' },
            { titulo: 'Tocá "Pagar" y elegí la fecha',
              detalle: 'El botón está debajo de la lista. No te olvides de la fecha: sin ella no se registra ningún pago.',
              resultado: 'Se abre la ventana "Seleccionar Fecha de Pago".' },
            { titulo: 'Tocá "Confirmar"',
              detalle: 'Revisá antes las marcas: después no hay botón para deshacerlo.',
              resultado: 'Aparece «Pagos guardados exitosamente» y las filas marcadas salen de la lista.' },
        ],
    },

    titulos: { bloques: 'Cómo leer la pantalla y qué se carga' },
    bloques: {
        horas: [
            LISTADO,
            { titulo: 'La carga', icono: 'clock-o', descripcion: 'Los datos de cada persona.',
              campos: [
                  { nombre: 'Frente y Fecha', obligatorio: true, detalle: 'Un registro por frente y por día.' },
                  { nombre: 'Operador', obligatorio: true, detalle: 'Personal habilitado. No se puede repetir en el mismo día.' },
                  { nombre: 'Entrada y Salida', obligatorio: true, detalle: 'Con ellas se calculan las horas trabajadas.' },
                  { nombre: 'Pagar Hora Extra', detalle: 'Aparece, ya tildada, de lunes a viernes si las horas superan las Horas Laborales del frente.' },
                  { nombre: 'Pagar Sab. / Dom. / Feriado', detalle: 'Aparece, ya tildada, en sábados, domingos y feriados.' },
              ] },
            { titulo: 'La tabla', icono: 'table', descripcion: 'Se puede corregir antes de guardar.',
              campos: [
                  { nombre: 'Responsabilidad', detalle: 'Operador o Ayudante. Viene puesta según si la persona tiene tildado Habilitado Arn en su usuario.' },
                  { nombre: 'Entrada y Salida', detalle: 'Si las cambiás de lunes a viernes, la casilla Horas Extras se tilda o destilda sola. Revisala.' },
                  { nombre: 'Horas Extras o Sab. Dom. Fer.', detalle: 'La columna cambia según el día. Tildada significa que se paga.' },
                  { nombre: 'Observación', detalle: 'Hasta 200 caracteres, con el ícono de globo. Se ve relleno cuando hay texto.' },
              ] },
        ],
        servicios: [
            LISTADO,
            { titulo: 'La carga', icono: 'briefcase', descripcion: 'Los datos de cada servicio.',
              campos: [
                  { nombre: 'Frente y Fecha', obligatorio: true, detalle: 'Un registro por frente y por día.' },
                  { nombre: 'Operador', obligatorio: true, detalle: 'Personal habilitado.' },
                  { nombre: 'Ayudante', detalle: 'Si lo cargás, también suma el servicio en el resumen.' },
                  { nombre: 'Entrada y Salida', obligatorio: true, detalle: 'Vienen en 08:00 y 16:00.' },
                  { nombre: 'Cliente', obligatorio: true, detalle: 'Para quién se hizo el servicio.' },
                  { nombre: 'Parte', obligatorio: true, detalle: 'El número del parte diario, o dos números separados por un guion.' },
                  { nombre: 'Técnica', detalle: 'El método de ensayo. Es opcional.' },
              ] },
            { titulo: 'La tabla', icono: 'table', descripcion: 'Se puede corregir antes de guardar.',
              campos: [
                  { nombre: 'Horarios, Cliente, Parte y Técnica', detalle: 'Se cambian en la misma fila.' },
                  { nombre: 'Observación', detalle: 'Hasta 200 caracteres, con el ícono de globo. Se ve relleno cuando hay texto.' },
              ] },
        ],
        resumen: [
            { titulo: 'Resumen Horas Extras', icono: 'clock-o', descripcion: 'Qué muestra cada casilla.',
              campos: [
                  { nombre: 'De lunes a viernes', detalle: 'Las horas trabajadas, por ejemplo 9:30.' },
                  { nombre: 'Sábado, domingo o feriado', detalle: 'Un 1 si la persona trabajó.' },
                  { nombre: '0', detalle: 'No hay carga ese día.' },
                  { nombre: 'Subrayado', detalle: 'Se cargó con la casilla de pagar tildada.' },
                  { nombre: 'E', detalle: 'Total de horas extras a pagar: lo que supera las Horas Laborales del frente.' },
                  { nombre: 'S y D/F', detalle: 'Cantidad de sábados, y de domingos y feriados, a pagar.' },
              ] },
            { titulo: 'Resumen Servicios Extras', icono: 'briefcase', descripcion: 'Qué muestra cada casilla.',
              campos: [
                  { nombre: 'Cada día', detalle: 'El número de parte. Si hubo más de uno, van separados por una barra.' },
                  { nombre: 'Un guion', detalle: 'No hay servicios ese día.' },
                  { nombre: 'Responsabilidad', detalle: 'Quien trabajó como operador y también como ayudante tiene dos filas.' },
                  { nombre: 'SE', detalle: 'Total de servicios extras del mes.' },
              ] },
        ],
        pagos: [
            { titulo: 'Pagar Horas Extras', icono: 'clock-o', descripcion: 'Un recuadro por persona. El botón + o − lo abre o lo cierra.',
              campos: [
                  { nombre: 'Hora Extra', detalle: 'Pagar o No Pagar, según la casilla de la carga.' },
                  { nombre: 'SDF', detalle: 'Sábado, domingo o feriado: Pagar Sábado, Pagar D/F o No Pagar.' },
                  { nombre: 'Pagar y No Pagar', detalle: 'Las casillas que marcás. Al tildar una se destilda la otra.' },
              ] },
            { titulo: 'Pagar Servicios Extras', icono: 'briefcase', descripcion: 'Una sola tabla, ordenada por frente y fecha.',
              campos: [
                  { nombre: 'Operador, Ayudante, Técnica, Cliente y Parte', detalle: 'Los datos de la carga.' },
                  { nombre: 'Pagar y No Pagar', detalle: 'Si un operador tiene más de un servicio en el mismo frente y día, al marcar uno se registran todos igual.' },
              ] },
        ],
    },

    demo: 'ayuda-demo-asistencia',
    demos: [
        { despues_de: 'botones', variante: 'resumen', componente: 'ayuda-demo-asistencia', props: { vista: 'resumen-servicios' }, titulo: 'Así se ve Resumen Servicios Extras' },
    ],

    botones: {
        horas: [
            { label: 'Nuevo',   icono: 'plus-circle',  estilo: '',     descripcion: 'Abre la carga de un día.' },
            { label: '',        icono: 'pencil',       estilo: '',     descripcion: 'Lápiz de cada fila del listado. Abre ese día para corregirlo.' },
            { label: '',        icono: 'plus-circle',  estilo: 'gris', descripcion: 'Pasa a la persona a la tabla.' },
            { label: '',        icono: 'comment-o',    estilo: 'gris', descripcion: 'Agrega una observación a esa fila.' },
            { label: '',        icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita la fila de la tabla.' },
            { label: 'Guardar', icono: '',             estilo: '',     descripcion: 'Guarda el día completo.' },
        ],
        servicios: [
            { label: 'Nuevo',   icono: 'plus-circle',  estilo: '',     descripcion: 'Abre la carga de un día.' },
            { label: '',        icono: 'pencil',       estilo: '',     descripcion: 'Lápiz de cada fila del listado. Abre ese día para corregirlo.' },
            { label: '',        icono: 'plus-circle',  estilo: 'gris', descripcion: 'Comprueba el parte y pasa el servicio a la tabla.' },
            { label: '',        icono: 'comment-o',    estilo: 'gris', descripcion: 'Agrega una observación a esa fila.' },
            { label: '',        icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita la fila de la tabla.' },
            { label: 'Guardar', icono: '',             estilo: '',     descripcion: 'Guarda el día completo.' },
        ],
        resumen: [
            { label: 'Exportar PDF', icono: '', estilo: 'gris', descripcion: 'Abre el PDF del frente y el mes elegidos.' },
            { label: 'Nombre de la persona', icono: '', estilo: 'gris', descripcion: 'Es un enlace: abre el PDF del mes de esa persona.' },
        ],
        pagos: [
            { label: 'Pagar',          icono: '', estilo: '',     descripcion: 'Abre la ventana para elegir la fecha de pago.' },
            { label: 'Confirmar',      icono: '', estilo: '',     descripcion: 'Registra las filas marcadas, tanto Pagar como No Pagar.' },
            { label: 'Cerrar',         icono: '', estilo: 'gris', descripcion: 'Cierra la ventana sin registrar nada.' },
            { label: 'Exportar Excel', icono: '', estilo: '',     descripcion: 'Solo en Pagar Servicios Extras. Descarga la lista que estás viendo.' },
        ],
    },

    errores: {
        horas: [
            { mensaje: 'Debe seleccionar un operador',
              causa: 'Tocaste el signo más sin elegir a nadie.',
              solucion: 'Elegí la persona en Operador.' },
            { mensaje: 'Operador ya seleccionado',
              causa: 'Esa persona ya está en la tabla.',
              solucion: 'Corregí su horario en la misma fila.' },
            ...ERRORES_CARGA,
            { mensaje: 'Al editar un día, toco Guardar en la observación y la ventana no se cierra',
              causa: 'El texto queda en la fila, pero la ventana no se cierra sola.',
              solucion: 'Tocá Cancelar para cerrarla y después el Guardar del final de la pantalla.' },
        ],
        servicios: [
            { mensaje: 'Debe seleccionar un operador / Debe seleccionar un cliente / Debe ingresar un parte',
              causa: 'Falta ese dato.',
              solucion: 'Completalo y volvé a tocar el signo más.' },
            { mensaje: 'Formato de parte inválido. Use solo números o "-" para separar.',
              causa: 'El parte tiene letras, espacios o más de dos números.',
              solucion: 'Escribí un número, o dos separados por un guion.' },
            { mensaje: 'El parte 1523 no existe.',
              causa: 'No hay un parte diario con ese número.',
              solucion: 'Revisalo en el listado de partes de la OT (orden de trabajo).' },
            { mensaje: 'El operador ya está registrado con el mismo cliente y técnica',
              causa: 'Ese servicio ya está en la tabla.',
              solucion: 'Corregilo en la misma fila.' },
            { mensaje: 'Operador ya seleccionado / Ayudante seleccionado como operador',
              causa: 'Aparecen al editar un día: esa persona ya está cargada como operador, o elegiste a la misma como operador y ayudante.',
              solucion: 'Elegí a otra persona o corregí la fila que ya existe.' },
            ...ERRORES_CARGA,
        ],
        resumen: [
            { mensaje: 'La tabla está vacía',
              causa: 'Falta elegir el frente o el mes, o no hay días cargados.',
              solucion: 'Elegí los dos. Si sigue vacía, revisá la carga de ese mes.' },
            { mensaje: 'Toco Exportar PDF y no pasa nada',
              causa: 'Falta elegir el frente o el mes, o el navegador bloquea las ventanas emergentes.',
              solucion: 'Elegí los dos datos y permití las ventanas emergentes para este sitio.' },
        ],
        pagos: [
            { mensaje: 'Dice «Pagos guardados exitosamente», pero las filas siguen en la lista',
              causa: 'Confirmaste sin elegir la fecha de pago, o no había filas marcadas.',
              solucion: 'Marcalas otra vez, tocá Pagar y elegí la fecha antes de confirmar.' },
            { mensaje: 'Error al guardar los pagos',
              causa: 'El sistema no pudo registrarlos.',
              solucion: 'Probá de nuevo. Si sigue igual, avisá a Sistemas.' },
            { mensaje: 'Volvió a aparecer algo que ya había pagado',
              causa: 'Alguien editó ese día en la carga: al guardarlo se borran sus marcas de pago.',
              solucion: 'Confirmá con quien lo editó y volvé a marcarlo.' },
        ],
    },

    // Sin una clave propia, el artículo muestra la de la primera variante: por eso van las listas vacías.
    calculos: {
        servicios: [],
        pagos: [],
        horas: [
            { que: 'Hora extra', como: 'si la persona trabajó más que las Horas Laborales del frente, la casilla se tilda sola. Por ejemplo, con 8 horas laborales, de 08:00 a 17:30 hay extra.' },
            { que: 'Feriados', como: 'salen de un calendario que mantiene Sistemas. Si un feriado no se reconoce, avisales.' },
        ],
        resumen: [
            { que: 'Días Hábiles del Mes', como: 'cuenta los días de lunes a viernes que no son feriado.' },
        ],
    },

    edicion: {
        horas: EDICION,
        servicios: EDICION,
        resumen: { texto: 'Los resúmenes no guardan nada. Si corregís un día en la carga, volvé a elegir el mes para ver el cambio.' },
        pagos: { texto: 'Una vez confirmadas, las filas salen de la lista y no se pueden modificar desde estas pantallas.' },
    },

    impacto: {
        resumen: [],
        horas: [
            { modulo: 'Resumen Horas Extras', efecto: 'El día aparece en la fila de cada persona.', reversible: true },
            { modulo: 'Pagar Horas Extras', efecto: 'Aparecen como pendientes las filas con la casilla de pagar tildada.', reversible: true },
        ],
        servicios: [
            { modulo: 'Resumen Servicios Extras', efecto: 'El servicio suma para el operador y para el ayudante.', reversible: true },
            { modulo: 'Pagar Servicios Extras', efecto: 'Todos los servicios aparecen como pendientes.', reversible: true },
        ],
        pagos: [
            { modulo: 'Filas con Pagar', efecto: 'Queda registrada la fecha de pago y salen de la lista de pendientes. El sistema no calcula importes.', reversible: false },
            { modulo: 'Filas con No Pagar', efecto: 'También salen de la lista de pendientes, sin fecha de pago.', reversible: false },
            { modulo: 'Resúmenes', efecto: 'No cambian: siguen mostrando lo que se cargó.', reversible: true },
        ],
    },

    no_veo: {
        horas: [
            { mensaje: 'No veo ASISTENCIAS > Carga Horas Extras', causa: 'Tu usuario no tiene habilitada esta pantalla.', solucion: PEDIR_ACCESO },
            ...NO_VEO_CARGA,
        ],
        servicios: [
            { mensaje: 'No veo ASISTENCIAS > Carga Servicios Extras', causa: 'Tu usuario no tiene habilitada esta pantalla.', solucion: PEDIR_ACCESO },
            ...NO_VEO_CARGA,
        ],
        resumen: [
            { mensaje: 'No veo los resúmenes en ASISTENCIAS', causa: 'Tu usuario no los tiene habilitados. Se habilitan aparte de la carga.', solucion: PEDIR_ACCESO },
            { mensaje: 'Falta un frente en la lista', causa: 'No tiene tildado Control de Horas Extras.', solucion: 'Pedí que lo revisen en "MAESTROS > Frentes".' },
        ],
        pagos: [
            { mensaje: 'No veo las pantallas de pago en ASISTENCIAS', causa: 'Tu usuario no las tiene habilitadas.', solucion: PEDIR_ACCESO },
            { mensaje: 'Una persona no aparece en Pagar Horas Extras', causa: 'Se cargó con la casilla de pagar destildada, o ya se marcó Pagar o No Pagar.', solucion: 'Revisá ese día en Resumen Horas Extras: si está subrayado, se cargó para pagar.' },
        ],
    },

    faq: {
        horas: [
            { p: 'Faltó cargar a una persona, ¿hago un registro nuevo?',
              r: 'No: ese día ya está ocupado para el frente. Abrilo con el lápiz y agregá a la persona.' },
            FAQ_BORRAR,
            { p: '¿Los servicios extras se cargan acá?',
              r: 'No. Van en "ASISTENCIAS > Carga Servicios Extras", con su cliente y su parte.' },
        ],
        servicios: [
            { p: 'Un operador hizo dos servicios el mismo día, ¿cómo lo cargo?',
              r: 'Agregá una fila por cada uno, con distinto cliente o técnica, antes de guardar. Al editar un día ya cargado no se puede sumar otra fila del mismo operador.' },
            FAQ_BORRAR,
        ],
        resumen: [
            { p: 'Un dato está mal, ¿dónde lo corrijo?',
              r: 'En la carga de horas o de servicios de ese frente y ese día, con el lápiz del listado.' },
        ],
        pagos: [
            { p: 'Marqué algo por error, ¿lo puedo deshacer?',
              r: 'Antes de confirmar, sí: destildalo. Después no hay un botón para deshacerlo; consultá a Sistemas.' },
            { p: '¿Puedo pagar varias personas a la vez?',
              r: 'Sí. La fecha que elijas se aplica a todas las filas marcadas con Pagar.' },
        ],
    },

    relacionados: [
        { titulo: 'Gestionar frentes',         ruta: '/ayuda_gestion_frentes' },
        { titulo: 'Creación de partes diarios', ruta: '/crear_parte_diario' },
        { titulo: 'Gestionar usuarios',        ruta: '/gestionar_usuarios' },
        { titulo: 'Volver al índice de ayuda', ruta: '/ayuda_general' },
    ],
};
