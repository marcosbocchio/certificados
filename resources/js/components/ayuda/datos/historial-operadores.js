export default {
    hero: {
        titulo: 'Historial Operadores',
        descripcion:
            'Muestra, para un mes, la dosis de radiación cargada día por día a cada operador. ' +
            'Sirve para revisar un mes completo, comparar operadores y exportarlo a PDF.',
    },

    ir_a: {
        label: 'Ir a Historial Operadores',
        ruta: '/area/enod/dosimetria/historial-operadores',
        ruta_key: 'pantalla',
        icono: 'bar-chart',
        permiso: 'D_resumen',
    },

    acciones: [
        { icono: 'calendar',   titulo: 'Ver un mes día por día', detalle: 'Una fila por operador y una columna por cada día.' },
        { icono: 'users',      titulo: 'Filtrar por operador',   detalle: 'Podés elegir uno o varios.' },
        { icono: 'file-pdf-o', titulo: 'Exportar a PDF',         detalle: 'Con los operadores elegidos o con todos los del mes.' },
    ],

    dependencias: [
        { entidad: 'Mediciones cargadas', descripcion: 'Se cargan en "DOSIMETRIA > Operador". Esta pantalla solo las muestra.', ruta: '/ayuda_dosimetria_operador', critico: true },
        { entidad: 'Film del operador', descripcion: 'El filtro Operador ofrece a las personas que tienen número de film en Maestros > Usuarios.', ruta: '/gestionar_usuarios', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "DOSIMETRIA > Historial Operadores". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'users', titulo: 'Qué operadores se ven', detalle: 'Todos los que tienen datos en el mes elegido, no solo vos.' },
            { icono: 'eye',   titulo: 'Es solo de consulta',   detalle: 'Acá no se carga ni se corrige nada.' },
        ],
    },

    pasos_intro: 'Para revisar un mes:',
    pasos: [
        { titulo: 'Abrí la pantalla',
          detalle: 'En el menú lateral, "DOSIMETRIA > Historial Operadores".',
          resultado: 'Ves el mes actual, con todos los operadores que tienen datos.' },
        { titulo: 'Elegí el año',
          detalle: 'Hay opciones desde 2019 hasta el año actual.',
          resultado: 'La tabla desaparece y el mes queda vacío: es normal.' },
        { titulo: 'Elegí el mes',
          detalle: 'En el año actual se ofrecen los meses hasta el que está en curso.',
          resultado: 'Se carga la tabla de ese mes.' },
        { titulo: 'Si querés, filtrá por operador',
          detalle: 'En Operador podés elegir varios. Para volver a ver todos, quitá los nombres.',
          resultado: 'La tabla se ajusta sola: no hay botón Buscar.' },
        { titulo: 'Tocá "Exportar PDF" si lo necesitás',
          detalle: 'Está arriba de la tabla.',
          resultado: 'Se abre el PDF en una pestaña nueva, con los mismos operadores que ves.' },
    ],

    titulos: { bloques: 'Cómo leer la pantalla' },
    bloques: [
        { titulo: 'Los filtros', icono: 'filter', descripcion: 'Están arriba de la tabla.',
          campos: [
              { nombre: 'Operador', detalle: 'Uno o varios. Vacío muestra todos.' },
              { nombre: 'Año y Mes', detalle: 'Se ve un mes por vez.' },
          ] },
        { titulo: 'La tabla', icono: 'table', descripcion: 'Una fila por operador.',
          campos: [
              { nombre: 'OPERADOR', detalle: 'El nombre sale en amarillo si la persona tiene tildado Habilitado Arn en su usuario, y en blanco si no.' },
              { nombre: 'DNI y FILM', detalle: 'Los que tiene cargados en su usuario.' },
              { nombre: '1, 2, 3…', detalle: 'Los días del mes. Cada casilla es la medición de ese día, en μSv (microsievert). Si está vacía, no hay medición cargada.' },
          ] },
    ],

    demo: 'ayuda-demo-historial-operadores',

    botones: [
        { label: 'Exportar PDF', icono: '', estilo: 'gris', descripcion: 'Abre el mes en PDF, en una pestaña nueva. Aparece solo cuando hay datos en la tabla.' },
    ],

    errores: [
        { mensaje: 'Cambié el año y desapareció la tabla',
          causa: 'Al cambiar el año se borra el mes.',
          solucion: 'Elegí el mes de nuevo.' },
        { mensaje: 'Elegí el mes y no aparece ninguna tabla',
          causa: 'No hay datos para ese mes, o el operador que filtraste no tiene.',
          solucion: 'Quitá el filtro Operador. Si sigue vacía, probá con otro mes.' },
        { mensaje: 'Toco Exportar PDF y no se abre nada',
          causa: 'El navegador puede estar bloqueando las ventanas emergentes.',
          solucion: 'Permitilas para este sitio y volvé a tocar el botón.' },
    ],

    no_veo: [
        { mensaje: 'No veo DOSIMETRIA > Historial Operadores',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'No encuentro a un operador en la tabla',
          causa: 'Puede no tener mediciones en ese mes, o hay otro nombre elegido en Operador.',
          solucion: 'Quitá el filtro y revisá sus cargas en "DOSIMETRIA > Operador".' },
        { mensaje: 'Una persona no aparece en el filtro Operador',
          causa: 'No tiene número de film cargado, o es un usuario de cliente.',
          solucion: 'Pedile a quien administra los usuarios que revise el Film en "MAESTROS > Usuarios".' },
    ],

    faq: [
        { p: '¿Puedo ver varios meses juntos?',
          r: 'No en esta pantalla. Para ver los doce meses de un año usá "DOSIMETRIA > Resumen".' },
        { p: 'Un valor está mal, ¿dónde lo corrijo?',
          r: 'En "DOSIMETRIA > Operador", con el mismo operador, año y mes.' },
    ],

    relacionados: [
        { titulo: 'Dosimetría de operador',    ruta: '/ayuda_dosimetria_operador' },
        { titulo: 'Resumen de dosimetría',     ruta: '/ayuda_dosimetria_resumen' },
        { titulo: 'Gestionar usuarios',        ruta: '/gestionar_usuarios' },
        { titulo: 'Volver al índice de ayuda', ruta: '/ayuda_general' },
    ],
};
