export default {
    hero: {
        titulo: 'Remitos',
        descripcion:
            'Un remito registra el envío de productos y equipos de un frente a otro. En esta sección ves los remitos cargados, creás uno nuevo, ' +
            'lo imprimís y, si hace falta, lo anulás.',
    },

    ir_a: {
        label: 'Ir al listado de remitos',
        ruta: '/area/enod/remitos/listado',
        ruta_key: 'listado',
        icono: 'file-text-o',
        permiso: 'REMITOS',
    },

    acciones: [
        { icono: 'plus-circle', titulo: 'Crear un remito',               detalle: 'Botón "Nuevo". Indicás de qué frente sale, a cuál va, quién lo recibe y qué lleva.' },
        { icono: 'edit',        titulo: 'Corregir un borrador',          detalle: 'Mientras el remito es un borrador lo podés editar. Cuando lo guardás como definitivo, ya no.' },
        { icono: 'print',       titulo: 'Imprimir un remito',            detalle: 'Se abre en una pestaña nueva, con la ventana de impresión del navegador.' },
        { icono: 'times',       titulo: 'Anular o desanular un remito',  detalle: 'Solo en remitos definitivos. Mueve el stock y devuelve los equipos a su frente.' },
        { icono: 'clipboard',   titulo: 'Asignar EPP a los operadores',  detalle: 'Desde un remito definitivo podés registrar qué EPP (elementos de protección personal) recibe cada operador.' },
        { icono: 'search',      titulo: 'Buscar un remito',              detalle: 'Por lugar de destino o por frente destino.' },
    ],

    dependencias_intro: 'El formulario ofrece datos que se cargan antes en otras pantallas.',
    dependencias: [
        { entidad: 'Frentes', descripcion: 'En Maestros > Frentes. Hacen falta dos distintos: el de origen y el de destino.', ruta: '/ayuda_gestion_frentes', critico: true },
        { entidad: 'Productos', descripcion: 'En Maestros > Productos. El remito solo ofrece los que tienen marcada la opción STOCK.', ruta: '/ayuda_gestion_productos', critico: false },
        { entidad: 'Medidas', descripcion: 'En Maestros > Medidas. Cada producto ofrece las medidas de su unidad.', ruta: '/ayuda_gestion_medidas', critico: false },
        { entidad: 'Internos de equipos', descripcion: 'En Maestros > Interno Equipos. Tienen que estar activos y en el frente de origen.', ruta: '/ayuda_gestion_interno_equipos', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "REMISIONES > Listado".',
        items: [
            { icono: 'eye',  titulo: 'Quién ve la sección',     detalle: 'REMISIONES aparece en el menú solo si tu usuario tiene habilitados los remitos.' },
            { icono: 'edit', titulo: 'Quién puede modificar',   detalle: 'El botón "Nuevo" lo ven quienes pueden modificar remitos. El resto ve el listado y puede imprimir; Editar, EPP y Anular le quedan en gris.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-tabla-remitos', titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un remito:',
    pasos: [
        { titulo: 'Abrí el formulario',
          detalle: 'En REMISIONES > Listado, tocá "Nuevo".',
          resultado: 'Se abre el formulario vacío, con la fecha de hoy y la casilla "Guardar como Borrador" tildada.' },
        { titulo: 'Escribí el número',
          detalle: 'Completá Prefijo N° (hasta 4 dígitos) y Remito N° (hasta 8 dígitos). El sistema no los propone: los escribís vos.',
          resultado: 'Al salir de cada campo se completa con ceros adelante. Por ejemplo, 1 y 123 quedan 0001 y 00000123.' },
        { titulo: 'Elegí el frente de origen y después el de destino',
          detalle: 'Frente destino se habilita cuando elegís el origen, y no ofrece ese mismo frente.',
          resultado: 'La lista Equipo muestra los internos activos que están en el frente de origen.' },
        { titulo: 'Indicá quién recibe y dónde',
          detalle: 'Completá Receptor (hasta 45 caracteres) y Lugar Destino (hasta 100 caracteres).',
          resultado: 'Son los datos que salen impresos en el remito.' },
        { titulo: 'Agregá lo que se envía',
          detalle: 'Productos: elegí el producto, la medida y la cantidad. Equipo: elegí el interno. Otros: escribí el detalle y la cantidad. En cada bloque, tocá el botón con el signo más para agregarlo.',
          resultado: 'Cada cosa que agregás aparece en la tabla de su bloque. Lo que quede escrito sin tocar el signo más no se guarda.' },
        { titulo: 'Decidí si es borrador o definitivo',
          detalle: 'Dejá tildada "Guardar como Borrador" si todavía puede cambiar. Destildala cuando el envío ya está confirmado.',
          resultado: 'Un borrador no mueve stock ni equipos. Uno definitivo sí, y ya no se puede editar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final del formulario.',
          resultado: 'Aparece el aviso «Remito N° … fue creado con éxito», se abre el remito para imprimir en una pestaña nueva y volvés al listado.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Al editar un borrador, la casilla vuelve a aparecer tildada',
          texto: 'Para pasarlo a definitivo tenés que abrirlo con Editar, destildar "Guardar como Borrador" y guardar.' },
    ],

    titulos: { bloques: 'Los campos del formulario y las columnas del listado' },
    bloques_intro: 'Los asteriscos marcan lo que el sistema exige realmente para guardar. En la pantalla también tienen asterisco Equipo y la Cantidad de Otros, pero no son obligatorios.',
    bloques: [
        { titulo: 'Datos del remito', icono: 'file-text-o', descripcion: 'El primer bloque del formulario.',
          campos: [
              { nombre: 'Guardar como Borrador', detalle: 'Viene tildada. Un borrador se imprime con la marca BORRADOR.' },
              { nombre: 'Fecha', obligatorio: true, detalle: 'Viene con la de hoy. Es la fecha que sale impresa.' },
              { nombre: 'Prefijo N°', obligatorio: true, detalle: 'De 1 a 9999.' },
              { nombre: 'Remito N°', obligatorio: true, detalle: 'De 1 a 99999999.' },
              { nombre: 'Frente origen', obligatorio: true, detalle: 'De dónde sale. Si lo cambiás, se vacían el frente destino y los equipos que habías agregado.' },
              { nombre: 'Frente destino', obligatorio: true, detalle: 'A dónde va.' },
              { nombre: 'Receptor', obligatorio: true, detalle: 'Quién lo recibe. Hasta 45 caracteres.' },
              { nombre: 'Lugar Destino', obligatorio: true, detalle: 'Dirección u obra de entrega. Hasta 100 caracteres.' },
          ] },
        { titulo: 'Productos', icono: 'cubes', descripcion: 'Lo que se envía y se controla por stock.',
          campos: [
              { nombre: 'Productos', detalle: 'Cada producto se puede agregar una sola vez. El botón "Nuevo" de este bloque carga un producto que falta en la lista.' },
              { nombre: 'Medidas', detalle: 'Se cargan cuando elegís el producto.' },
              { nombre: 'Cant.', detalle: 'Cantidad que se envía.' },
          ] },
        { titulo: 'Equipo', icono: 'wrench', descripcion: 'Los equipos que se trasladan.',
          campos: [
              { nombre: 'Equipo', detalle: 'Se elige el interno, es decir, la unidad concreta con su número, no el equipo en general. Solo aparecen los internos activos del frente de origen.' },
          ] },
        { titulo: 'Otros y Observaciones', icono: 'pencil', descripcion: 'Lo que no está cargado como producto ni como equipo.',
          campos: [
              { nombre: 'Otros', detalle: 'Texto libre, hasta 200 caracteres. No mueve stock.' },
              { nombre: 'Cantidad', detalle: 'Viene con 1.' },
              { nombre: 'Observaciones', detalle: 'Nota general del remito, hasta 200 caracteres. Sale impresa al final.' },
          ] },
        { titulo: 'Columnas del listado', icono: 'list', descripcion: 'El remito más nuevo aparece primero, de a 10 por página.',
          campos: [
              { nombre: 'N°', detalle: 'Prefijo y número, con sus ceros.' },
              { nombre: 'Frente origen, Frente destino, Receptor y Destino', detalle: 'Los datos que cargaste en el formulario.' },
              { nombre: 'Fecha', detalle: 'El día en que se cargó el remito en el sistema. Puede ser distinta de la fecha impresa.' },
              { nombre: 'Anulado', detalle: 'Muestra un tilde si el remito está anulado.' },
              { nombre: 'Borrador', detalle: 'Muestra un tilde si todavía es un borrador.' },
          ] },
    ],

    demo: 'ayuda-demo-form-remito',

    botones: [
        { label: 'Nuevo',     icono: 'plus-circle', estilo: '',     descripcion: 'Arriba del listado. Abre el formulario vacío.' },
        { label: 'Buscar',    icono: 'search',      estilo: '',     descripcion: 'Filtra por lugar de destino o por frente destino. También funciona con Enter.' },
        { label: 'Editar',    icono: 'edit',        estilo: '',     descripcion: 'Abre el remito para corregirlo. Solo está activo en los borradores.' },
        { label: 'EPP',       icono: 'clipboard',   estilo: 'gris', descripcion: 'Abre la pantalla "EPP Remito", donde elegís un operador y cargás lo que recibe. Se activa cuando el remito es definitivo.' },
        { label: 'Imprimir',  icono: 'print',       estilo: 'gris', descripcion: 'Abre el remito en una pestaña nueva con la ventana de impresión. También funciona con borradores.' },
        { label: 'Anular',    icono: 'times',       estilo: 'gris', descripcion: 'Pide confirmación y anula el remito. Solo en remitos definitivos.' },
        { label: 'Desanular', icono: 'check',       estilo: 'gris', descripcion: 'Reemplaza a Anular en los remitos anulados. Pide confirmación y lo vuelve a dejar vigente.' },
        { label: 'Quitar',    icono: 'minus-circle', estilo: 'gris', descripcion: 'En las tablas del formulario. Saca esa fila sin pedir confirmación.' },
        { label: 'Guardar',   icono: 'save',        estilo: '',     descripcion: 'Al final del formulario. Guarda el remito como borrador o definitivo, según la casilla.' },
    ],

    errores: [
        { mensaje: 'El campo … es obligatorio.',
          causa: 'Falta la fecha, el prefijo, el número, alguno de los frentes, el receptor o el lugar de destino.',
          solucion: 'Completá el campo que nombra el aviso y volvé a tocar Guardar. Lo que ya cargaste no se pierde.' },
        { mensaje: 'El campo producto es obligatorio / El campo medida es obligatorio / El campo cantidad de producto es obligatorio',
          causa: 'Tocaste el signo más de Productos sin completar los tres datos.',
          solucion: 'Elegí producto y medida, escribí la cantidad y volvé a tocar el signo más.' },
        { mensaje: 'Este producto ya ha sido agregado',
          causa: 'El producto ya está en la tabla, aunque sea con otra medida.',
          solucion: 'Quitá la fila y agregalo de nuevo con la cantidad correcta.' },
        { mensaje: 'El Equipo existe en el Remito',
          causa: 'Ese interno ya está en la tabla.',
          solucion: 'No hace falta agregarlo otra vez.' },
        { mensaje: 'Por favor, ingresa una observación.',
          causa: 'Tocaste el signo más de Otros con el texto vacío.',
          solucion: 'Escribí el detalle en Otros y volvé a tocar el signo más.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar el remito. Una causa posible es que tu usuario no pueda modificar remitos.',
          solucion: 'Volvé a intentar. Si se repite, avisale a quien administra el sistema.' },
    ],

    calculos: [
        { que: 'Número con ceros', como: 'el prefijo se completa a 4 dígitos y el número a 8.' },
        { que: 'Stock', como: 'al guardar un remito definitivo que sale de un frente marcado como Centro de Distribución, se descuentan las cantidades de los productos. Si sale de otro frente, no se descuenta.' },
        { que: 'Frente de los equipos', como: 'al guardar un remito definitivo, cada interno pasa al frente de destino.' },
    ],

    impacto: [
        { modulo: 'Guardar como borrador', efecto: 'El remito queda en el listado y se puede editar. No cambian ni el stock ni el frente de los equipos.', reversible: true },
        { modulo: 'Guardar como definitivo', efecto: 'Los equipos pasan al frente de destino y, si el origen es un Centro de Distribución, se descuenta el stock. El remito ya no se edita: si está mal, se anula y se carga otro.', reversible: 'parcial' },
        { modulo: 'Anular', efecto: 'Se suman al stock las cantidades de todos los productos del remito y los equipos vuelven al frente de origen. El remito sigue en el listado, con el tilde en Anulado.', reversible: true },
        { modulo: 'Desanular', efecto: 'Se vuelven a descontar del stock las cantidades y los equipos pasan otra vez al frente de destino.', reversible: true },
    ],

    secciones_extras: [
        { titulo: 'Antes de anular un remito',
          html:
              '<ul>' +
              '<li><strong>Revisá de dónde salió.</strong> El descuento de stock se hace solo si el origen es un Centro de Distribución, pero al anular las cantidades se suman siempre. Si el origen era otro frente, controlá después el stock de esos productos.</li>' +
              '<li><strong>Revisá dónde está cada equipo.</strong> Al anular, el equipo vuelve al frente de origen de ese remito, aunque después lo hayan trasladado con otro.</li>' +
              '</ul>' },
    ],

    no_veo_intro: 'Casi siempre se debe a los accesos de tu usuario o al estado del remito.',
    no_veo: [
        { mensaje: 'No veo REMISIONES en el menú',
          causa: 'Tu usuario no tiene habilitados los remitos.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No aparece el botón "Nuevo"',
          causa: 'Tu usuario puede ver los remitos pero no modificarlos.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Editar está en gris',
          causa: 'El remito ya es definitivo, o tu usuario no puede modificar remitos.',
          solucion: 'Mirá la columna Borrador. Si no tiene tilde, el remito es definitivo: para corregirlo hay que anularlo y cargar otro.' },
        { mensaje: 'EPP y Anular están en gris',
          causa: 'El remito es un borrador, o tu usuario no puede modificar remitos.',
          solucion: 'Si es un borrador, primero guardalo como definitivo.' },
        { mensaje: 'Un equipo no aparece en la lista',
          causa: 'El interno no está activo o figura en un frente distinto del de origen.',
          solucion: 'Revisá su frente y su estado en Maestros > Interno Equipos.' },
        { mensaje: 'Un producto no aparece en la lista',
          causa: 'El producto no existe o no tiene marcada la opción STOCK.',
          solucion: 'Revisalo en Maestros > Productos, o cargalo con el botón "Nuevo" del bloque Productos.' },
    ],

    faq: [
        { p: '¿El sistema me avisa si no hay stock suficiente?',
          r: 'No. Al guardar un remito definitivo descuenta la cantidad sin comparar con el stock que hay. Revisalo antes en STOCK > Stock.' },
        { p: '¿Por qué la fecha del listado no coincide con la que cargué?',
          r: 'El listado muestra el día en que se cargó el remito. La fecha que elegiste es la que sale impresa y la que ves al editar.' },
        { p: '¿Puedo buscar por número de remito?',
          r: 'No. El buscador filtra por lugar de destino o por frente destino.' },
        { p: '¿Puedo borrar un remito?',
          r: 'No hay botón para borrar. Un remito definitivo se anula; un borrador se corrige con Editar.' },
        { p: '¿Qué cambia si agrego algo en Otros?',
          r: 'Sale impreso en el remito con su cantidad, pero no mueve stock.' },
    ],

    relacionados: [
        { titulo: 'Gestionar internos de equipos',      ruta: '/ayuda_gestion_interno_equipos' },
        { titulo: 'Cómo llega un equipo a un informe',  ruta: '/ayuda_equipo_en_informe' },
        { titulo: 'Gestionar frentes',                  ruta: '/ayuda_gestion_frentes' },
        { titulo: 'Stock y compras',                    ruta: '/ayuda_stock' },
        { titulo: 'Volver al índice de ayuda',          ruta: '/ayuda_general' },
    ],
};
