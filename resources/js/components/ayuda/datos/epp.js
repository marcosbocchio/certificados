const PEDIR_ACCESO = 'Pedile a quien administra los accesos que lo habilite si lo necesitás.';
const VER_REPORTE = 'En "REPORTES > Entrega EPP". Está explicado en la sección "Consultar las entregas en el reporte".';

export default {
    hero: {
        titulo: 'Asignación de EPP',
        descripcion:
            'Registra qué EPP (elementos de protección personal) recibió cada persona. ' +
            'Hay dos formas: desde un remito o desde el usuario, sin remito.',
    },

    variantes: [
        { id: 'remito', label: 'Desde un remito',
          hero: { titulo: 'Asignar EPP desde un remito', descripcion: 'Repartís entre los operadores los EPP (elementos de protección personal) que salieron en un remito. Queda registrado qué recibió cada uno.' },
          demoProps: { vista: 'remito' } },
        { id: 'manual', label: 'Sin remito',
          hero: { titulo: 'Asignar EPP sin remito', descripcion: 'Registrás una entrega directa de EPP (elementos de protección personal) a una persona, desde su usuario. En este caso el sistema también descuenta el stock.' },
          demoProps: { vista: 'manual' } },
    ],

    ir_a: {
        label: 'Ir al listado de remitos',
        ruta: '/area/enod/remitos/listado',
        ruta_key: 'remitos',
        icono: 'clipboard',
        permiso: 'REMITOS',
    },

    acciones: {
        remito: [
            { icono: 'users',       titulo: 'Ver quién recibió EPP',  detalle: 'La pantalla "EPP Remito" lista los operadores que ya tienen algo asignado de ese remito.' },
            { icono: 'plus-circle', titulo: 'Asignar a un operador',  detalle: 'Elegís la persona, los productos del remito y la cantidad.' },
            { icono: 'edit',        titulo: 'Corregir una entrega',   detalle: 'Podés cambiar cantidades o sumar productos.' },
        ],
        manual: [
            { icono: 'list',        titulo: 'Ver las entregas de una persona', detalle: 'La pantalla "EPP Operador" muestra todas, con remito y sin remito.' },
            { icono: 'plus-circle', titulo: 'Registrar una entrega',  detalle: 'Elegís productos y cantidades, y se descuentan del stock.' },
            { icono: 'eye',         titulo: 'Consultar una entrega',  detalle: 'Las que no tienen remito se pueden ver, pero no modificar.' },
        ],
    },

    dependencias: {
        remito: [
            { entidad: 'Remito definitivo', descripcion: 'Con los productos cargados. En un borrador no se puede asignar EPP.', ruta: '/ayuda_creacion_remito', critico: true },
            { entidad: 'Usuario del operador', descripcion: 'En Maestros > Usuarios. Se ofrecen los que no son de un cliente.', ruta: '/gestionar_usuarios', critico: true },
        ],
        manual: [
            { entidad: 'Usuario de la persona', descripcion: 'La entrega se carga desde su fila, en Maestros > Usuarios.', ruta: '/gestionar_usuarios', critico: true },
            { entidad: 'Productos con stock', descripcion: 'Se ofrecen los que tienen marcada la opción STOCK en Maestros > Productos.', ruta: '/ayuda_gestion_productos', critico: true },
        ],
    },

    acceso: {
        remito: {
            texto: 'No tiene una opción propia en el menú. Entrá a "REMISIONES > Listado" y tocá el botón con un portapapeles en la fila del remito.',
            items: [
                { icono: 'edit', titulo: 'Quién puede entrar', detalle: 'Quienes pueden modificar remitos. Al resto el botón le queda en gris.' },
                { icono: 'lock', titulo: 'Con qué remitos',    detalle: 'Solo con los definitivos. En los borradores el botón está en gris.' },
            ],
        },
        manual: {
            texto: 'No tiene una opción propia en el menú. Entrá a "MAESTROS > Usuarios" y tocá el botón con un portapapeles en la fila de la persona.',
            items: [
                { icono: 'edit', titulo: 'Quién puede entrar', detalle: 'Quienes pueden modificar usuarios. Al resto el botón le queda en gris.' },
            ],
        },
    },

    pasos: {
        remito: [
            { titulo: 'Abrí el EPP del remito',
              detalle: 'En "REMISIONES > Listado", tocá el portapapeles de la fila del remito.',
              resultado: 'Se abre "EPP Remito", con el número y los operadores que ya recibieron algo.' },
            { titulo: 'Elegí el operador',
              detalle: 'Tocá el botón con el signo más, elegí la persona y después "Seleccionar".',
              resultado: 'Se abre la carga, con el operador y el remito ya puestos.' },
            { titulo: 'Agregá cada producto',
              detalle: 'Elegí el Producto, escribí la Cantidad y tocá el signo más. Debajo de Cantidad se ve cuántos quedan disponibles de ese remito.',
              resultado: 'El producto pasa a la tabla de abajo.' },
            { titulo: 'Tocá "Guardar"',
              detalle: 'Está al final de la pantalla.',
              resultado: 'Aparece «Asignación guardada correctamente» y volvés a la lista de operadores del remito.' },
        ],
        manual: [
            { titulo: 'Abrí las entregas de la persona',
              detalle: 'En "MAESTROS > Usuarios", tocá el portapapeles de su fila.',
              resultado: 'Se abre "EPP Operador", con sus entregas.' },
            { titulo: 'Tocá el signo más',
              detalle: 'Está al lado del nombre del operador.',
              resultado: 'Se abre la carga, con el operador ya puesto.' },
            { titulo: 'Agregá cada producto',
              detalle: 'Elegí el Producto, escribí la Cantidad y tocá el signo más.',
              resultado: 'El producto pasa a la tabla de abajo.' },
            { titulo: 'Revisá la tabla y tocá "Guardar"',
              detalle: 'Una vez guardada, esta entrega no se puede modificar.',
              resultado: 'La entrega queda registrada, se descuenta el stock y volvés a las entregas de la persona.' },
        ],
    },

    titulos: { bloques: 'Lo que ves y lo que cargás' },
    bloques: {
        remito: [
            { titulo: 'La carga', icono: 'clipboard', descripcion: 'Lo que recibe un operador de ese remito.',
              campos: [
                  { nombre: 'Operador y Remito', detalle: 'Vienen puestos y no se cambian.' },
                  { nombre: 'Producto', obligatorio: true, detalle: 'Solo los del remito que llevan stock. No se puede repetir en la misma entrega.' },
                  { nombre: 'Cantidad', obligatorio: true, detalle: 'Mayor que cero. El sistema muestra los disponibles, pero no frena si cargás de más: revisalo vos.' },
                  { nombre: 'Observaciones', detalle: 'Hasta 200 caracteres. En una entrega nueva no quedan guardadas la primera vez: después de guardar, abrila con el lápiz, escribilas y guardá de nuevo.' },
              ] },
        ],
        manual: [
            { titulo: 'La lista de entregas', icono: 'list', descripcion: 'Las de esa persona. Las últimas modificadas van primero.',
              campos: [
                  { nombre: 'Fecha', detalle: 'Cuándo se registró, en formato año-mes-día.' },
                  { nombre: 'Remito', detalle: 'Su número, o «no asignado» si se cargó sin remito.' },
                  { nombre: 'Asignó', detalle: 'El usuario que registró la entrega.' },
                  { nombre: 'Acciones', detalle: 'Un lápiz si tiene remito, para modificarla. Un ojo si no tiene, para verla.' },
              ] },
            { titulo: 'La carga', icono: 'clipboard', descripcion: 'Lo que recibe la persona.',
              campos: [
                  { nombre: 'Operador', detalle: 'Viene puesto y no se cambia.' },
                  { nombre: 'Producto', obligatorio: true, detalle: 'Todos los que llevan stock. No se puede repetir en la misma entrega.' },
                  { nombre: 'Cantidad', obligatorio: true, detalle: 'El sistema no la compara con el stock ni avisa si dejás 0: revisala antes de agregar.' },
                  { nombre: 'Observaciones', detalle: 'Quedan en el movimiento de stock, no en la entrega.' },
              ] },
        ],
    },

    demo: 'ayuda-demo-epp',

    botones: {
        remito: [
            { label: 'EPP',         icono: 'clipboard',    estilo: 'gris', descripcion: 'Portapapeles en cada fila de REMISIONES > Listado. Abre "EPP Remito".' },
            { label: '',            icono: 'plus-circle',  estilo: 'gris', descripcion: 'Junto al remito, abre la ventana para elegir un operador. En la carga, pasa el producto a la tabla.' },
            { label: 'Seleccionar', icono: '',             estilo: '',     descripcion: 'Confirma el operador elegido y abre su carga.' },
            { label: '',            icono: 'edit',         estilo: '',     descripcion: 'Abre la entrega de ese operador para corregirla.' },
            { label: '',            icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita el producto de la tabla. Si ya estaba guardado, no lo borra de la entrega.' },
            { label: 'Guardar',     icono: '',             estilo: '',     descripcion: 'Registra la entrega.' },
        ],
        manual: [
            { label: 'EPP',         icono: 'clipboard',    estilo: 'gris', descripcion: 'Portapapeles en cada fila de MAESTROS > Usuarios. Abre "EPP Operador".' },
            { label: '',            icono: 'plus-circle',  estilo: 'gris', descripcion: 'Junto al operador, empieza una entrega nueva. En la carga, pasa el producto a la tabla.' },
            { label: '',            icono: 'eye',          estilo: 'gris', descripcion: 'Muestra una entrega sin remito, con Guardar en gris.' },
            { label: '',            icono: 'edit',         estilo: '',     descripcion: 'Abre una entrega con remito para corregirla.' },
            { label: '',            icono: 'minus-circle', estilo: 'gris', descripcion: 'Quita el producto de la tabla antes de guardar.' },
            { label: 'Guardar',     icono: '',             estilo: '',     descripcion: 'Registra la entrega y descuenta el stock.' },
        ],
    },

    errores: {
        remito: [
            { mensaje: 'Debes seleccionar un operador',
              causa: 'Tocaste Seleccionar sin elegir a nadie.',
              solucion: 'Elegí la persona en la lista.' },
            { mensaje: 'Producto o cantidad no válidos',
              causa: 'Falta el producto o la cantidad es 0.',
              solucion: 'Completá los dos y tocá el signo más.' },
            { mensaje: 'El producto ya ha sido agregado',
              causa: 'Ese producto ya está en la tabla.',
              solucion: 'Quitalo con el signo menos y agregalo con la cantidad total.' },
            { mensaje: 'Toqué Guardar y no pasó nada',
              causa: 'Suele pasar cuando la tabla está vacía. En ese caso el sistema no muestra ningún aviso.',
              solucion: 'Agregá al menos un producto con el signo más y volvé a guardar.' },
            { mensaje: 'Quité un producto guardado y volvió a aparecer',
              causa: 'Quitarlo de la tabla no lo borra de una entrega ya guardada.',
              solucion: 'Desde la pantalla solo podés cambiarle la cantidad. Si la entrega no corresponde, avisá a Sistemas.' },
        ],
        manual: [
            { mensaje: 'Producto requerido',
              causa: 'Tocaste el signo más sin elegir un producto.',
              solucion: 'Elegilo en la lista.' },
            { mensaje: 'El producto ya ha sido agregado',
              causa: 'Ese producto ya está en la tabla.',
              solucion: 'Quitalo con el signo menos y agregalo con la cantidad total.' },
            { mensaje: 'Debe agregar al menos un detalle de asignación',
              causa: 'La tabla está vacía.',
              solucion: 'Agregá un producto con el signo más antes de guardar.' },
            { mensaje: 'Error al guardar la asignación',
              causa: 'El sistema no pudo registrar la entrega. El stock no cambió.',
              solucion: 'Probá de nuevo. Si sigue igual, avisá a Sistemas.' },
            { mensaje: 'Error al actualizar el stock',
              causa: 'La entrega quedó registrada, pero no se descontó el stock.',
              solucion: 'No la cargues otra vez. Avisá a quien administra el stock para que lo ajuste.' },
        ],
    },

    edicion: {
        remito: {
            texto: 'Para cambiar una cantidad, abrí la entrega con el lápiz, quitá el producto con el signo menos, agregalo con la cantidad correcta y guardá. También podés sumar productos.',
        },
        manual: {
            texto: 'Una entrega sin remito no se puede modificar ni borrar desde la pantalla: el botón Guardar queda en gris.',
            callouts: [
                { tipo: 'warning', titulo: 'Revisá antes de guardar',
                  contenido: 'Si te equivocaste, avisá a quien administra el stock: la cantidad <strong>ya se descontó</strong>.' },
            ],
        },
    },

    impacto: {
        remito: [
            { modulo: 'Entregas de la persona', efecto: 'Se suma a su lista en "EPP Operador" y al reporte Entrega EPP.', reversible: 'parcial' },
            { modulo: 'Disponibles del remito', efecto: 'Baja lo que queda para repartir entre los demás operadores.', reversible: 'parcial' },
            { modulo: 'Stock', efecto: 'Esta carga no lo cambia. Lo que corresponda ya se descontó al guardar el remito.', reversible: true },
        ],
        manual: [
            { modulo: 'Entregas de la persona', efecto: 'Se suma a su lista en "EPP Operador" y al reporte Entrega EPP.', reversible: false },
            { modulo: 'Stock', efecto: 'Se descuenta la cantidad de cada producto y queda anotado el movimiento.', reversible: false },
        ],
    },

    no_veo: {
        remito: [
            { mensaje: 'El portapapeles está en gris',
              causa: 'El remito es un borrador, o tu usuario no puede modificar remitos.',
              solucion: 'Mirá la columna Borrador. Si no tiene tilde, pedile a quien administra los accesos que revise tu usuario.' },
            { mensaje: 'No veo REMISIONES en el menú',
              causa: 'Tu usuario no tiene habilitada esa sección.',
              solucion: PEDIR_ACCESO },
            { mensaje: 'Un producto del remito no aparece en Producto',
              causa: 'No tiene marcada la opción STOCK.',
              solucion: 'Pedí que la revisen en "MAESTROS > Productos".' },
        ],
        manual: [
            { mensaje: 'El portapapeles está en gris',
              causa: 'Tu usuario no puede modificar usuarios.',
              solucion: PEDIR_ACCESO },
            { mensaje: 'No veo MAESTROS > Usuarios',
              causa: 'Tu usuario no tiene habilitada esa pantalla.',
              solucion: PEDIR_ACCESO },
            { mensaje: 'Un producto no aparece en la lista',
              causa: 'No tiene marcada la opción STOCK.',
              solucion: 'Pedí que la revisen en "MAESTROS > Productos".' },
        ],
    },

    secciones_extras: [
        { titulo: 'Consultar las entregas en el reporte',
          html:
              '<p>En <strong>REPORTES &gt; Entrega EPP</strong> ves lo que recibió una persona, con remito y sin remito. La opción aparece si tu usuario la tiene habilitada.</p>' +
              '<ul>' +
              '<li>Elegí siempre el <strong>Operador</strong>: sin él, la búsqueda no trae nada.</li>' +
              '<li><strong>Desde</strong> y <strong>Hasta</strong> son opcionales. Si falta una entrega del último día, probá con un día más en Hasta.</li>' +
              '<li>Tocá <strong>Buscar</strong>. La tabla muestra Fecha, Remito, Operador, EPP y Cantidad, de a 10 por página. Un guion en Remito significa que se cargó sin remito.</li>' +
              '</ul>' },
    ],

    faq: {
        remito: [
            { p: '¿Dónde consulto todo lo que recibió una persona?', r: VER_REPORTE },
            { p: '¿Es lo mismo que los EPP de la OT (orden de trabajo)?',
              r: 'No. En la OT se indica qué elementos de seguridad lleva el trabajo. Acá se registra qué se entregó y a quién.' },
        ],
        manual: [
            { p: '¿Dónde consulto todo lo que recibió una persona?', r: VER_REPORTE },
            { p: 'El producto salió en un remito, ¿lo cargo por acá?',
              r: 'No. Cargalo desde ese remito: por acá se descuenta el stock, y el remito ya pudo haberlo descontado.' },
        ],
    },

    relacionados: [
        { titulo: 'Remitos',                   ruta: '/ayuda_creacion_remito' },
        { titulo: 'Gestionar usuarios',        ruta: '/gestionar_usuarios' },
        { titulo: 'Gestionar productos',       ruta: '/ayuda_gestion_productos' },
        { titulo: 'Stock y compras',           ruta: '/ayuda_stock' },
        { titulo: 'Volver al índice de ayuda', ruta: '/ayuda_general' },
    ],
};
