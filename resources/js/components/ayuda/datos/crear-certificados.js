export default {
    hero: {
        titulo: 'Creación de certificados',
        descripcion:
            'Un certificado reúne los servicios y productos de uno o más partes diarios de una OT (orden de trabajo). ' +
            'En esta pantalla elegís los partes, revisás las cantidades y guardás el certificado para obtener su PDF.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'certificate',
    },

    acciones: [
        { icono: 'check-square-o', titulo: 'Elegir los partes',           detalle: 'Tildás los partes de la OT que todavía no tienen certificado.' },
        { icono: 'list',           titulo: 'Revisar servicios y productos', detalle: 'Se cargan solos desde los partes elegidos. Podés corregir cantidades y quitar servicios.' },
        { icono: 'link',           titulo: 'Combinar o separar servicios', detalle: 'El sistema propone combinar los servicios del mismo día y vos lo podés cambiar.' },
        { icono: 'edit',           titulo: 'Corregir un certificado',      detalle: 'La misma pantalla se usa para editar uno ya guardado.' },
        { icono: 'file-pdf-o',     titulo: 'Obtener el PDF',               detalle: 'Se abre al guardar.' },
    ],

    dependencias: [
        { entidad: 'Partes diarios de la OT', descripcion: 'El certificado se arma con partes ya cargados que todavía no están en otro certificado.', ruta: '/crear_parte_diario', critico: true },
        { entidad: 'Servicios y productos de la OT', descripcion: 'Definen qué servicios se pueden combinar y si los productos se cuentan por placas o por costuras.', ruta: '/crear_ot', critico: true },
    ],

    acceso: {
        texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida.',
        items: [
            { icono: 'clipboard',   titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Tocá la fila de la OT, después la tarjeta CERTIFICADOS y por último "Nuevo".' },
            { icono: 'edit',        titulo: 'Para corregir uno', detalle: 'En el mismo listado, tocá el botón amarillo con un lápiz de la fila (Editar).' },
            { icono: 'lock',        titulo: 'Quién puede hacerlo', detalle: 'Quienes pueden modificar certificados. El resto puede ver el listado y abrir los PDF, pero no ve "Nuevo" y Editar le queda en gris.' },
            { icono: 'list-alt',    titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Quien puede ver todas las OT no tiene esa restricción.' },
        ],
    },

    pasos_intro: 'Para crear un certificado:',
    pasos: [
        { titulo: 'Abrí el formulario',
          detalle: 'En los certificados de la OT, tocá "Nuevo".',
          resultado: 'Arriba ves los datos de la OT; debajo, la fecha de hoy, el número que propone el sistema y la tabla "Partes sin certificados".' },
        { titulo: 'Tildá el último parte que querés incluir',
          detalle: 'Usá la casilla de la columna Sel.',
          resultado: 'Se tildan también todos los partes que están más arriba en la tabla. El Título se completa con la fecha del primero y la del que tildaste, y aparecen las tablas Servicios y Productos.' },
        { titulo: 'Sacá los partes que no van',
          detalle: 'Destildá uno por uno los que no corresponden.',
          resultado: 'Se quitan los servicios y productos de ese parte. El Título no cambia solo: corregilo si hace falta.' },
        { titulo: 'Revisá los servicios',
          detalle: 'Controlá la combinación y la cantidad de cada fila. Para cambiar una cantidad, tocá la fila y escribila. Para excluir un servicio, tocá el signo menos.',
          resultado: 'La tabla queda con lo que va a salir en el certificado.' },
        { titulo: 'Revisá los productos',
          detalle: 'Tocá una fila para corregir la cantidad de placas o de costuras.',
          resultado: 'La medida (CM o Pulgadas) no se modifica en esta pantalla.' },
        { titulo: 'Completá la fecha, el título y la información adicional',
          detalle: 'Solo la fecha es obligatoria. La información adicional sale en el PDF.',
          resultado: 'El certificado queda listo para guardar.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la pantalla.',
          resultado: 'Aparece el aviso «Certificado N° … fue creado con éxito», se abre el PDF agrupado en una pestaña nueva y volvés al listado.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Elegí los partes antes de corregir cantidades',
          texto: 'Cada vez que tildás un parte, las tablas Servicios y Productos se arman de nuevo y se pierden los cambios que hiciste a mano. Destildar un parte no borra los cambios del resto.' },
    ],

    titulos: { bloques: 'Los campos de la pantalla' },
    bloques: [
        { titulo: 'Datos de la OT', icono: 'clipboard', descripcion: 'Cliente, Proyecto, Obra N° y Orden de Trabajo N°. Son de consulta: no se modifican acá.' },
        { titulo: 'Datos del certificado', icono: 'certificate', descripcion: 'La identificación del certificado.',
          campos: [
              { nombre: 'Fecha', obligatorio: true, detalle: 'Viene con la de hoy.' },
              { nombre: 'Certificado N°', detalle: 'Lo pone el sistema: es el siguiente al último certificado de todas las OT. No se modifica.' },
              { nombre: 'Título', detalle: 'Hasta 40 caracteres. Se completa con las fechas de los partes y lo podés cambiar.' },
              { nombre: 'Información adicional', detalle: 'Texto libre, hasta 100 caracteres.' },
          ] },
        { titulo: 'Partes sin certificados', icono: 'calendar-check-o', descripcion: 'Los partes de la OT que todavía no están en un certificado. Al editar, incluye también los del certificado abierto.',
          campos: [
              { nombre: 'Sel.', detalle: 'Casilla para incluir el parte.' },
              { nombre: 'Parte N°, Obra y Fecha', detalle: 'Para reconocer cada parte.' },
          ] },
        { titulo: 'Servicios', icono: 'wrench', descripcion: 'Aparece cuando hay partes tildados con servicios.',
          campos: [
              { nombre: 'Parte N°, Obra, Servicio, Descripción y Fecha', detalle: 'De qué parte viene cada servicio.' },
              { nombre: 'Combinación', detalle: 'Un número que comparten los servicios combinados y, al lado, cuáles son. Un servicio sin combinar muestra solo su abreviatura.' },
              { nombre: 'Cantidad', detalle: 'Viene del parte. Se edita tocando la fila.' },
          ] },
        { titulo: 'Productos', icono: 'cube', descripcion: 'Aparece cuando hay partes tildados con productos. Tiene dos formas y el sistema elige una según los productos de la OT.',
          campos: [
              { nombre: 'Placas y CM', detalle: 'En las OT que se cobran por placa.' },
              { nombre: 'Costuras y Pulgadas', detalle: 'En las OT que se cobran por costura.' },
          ] },
    ],

    demo: 'ayuda-demo-form-certificado',

    botones: [
        { label: 'Limpiar Todo',         icono: 'trash',        estilo: 'gris', descripcion: 'En el encabezado de "Partes sin certificados". Destilda todos los partes y vacía el título, los servicios y los productos. No pide confirmación.' },
        { label: 'X',                    icono: '',             estilo: 'gris', descripcion: 'En la columna Combinación. Separa los servicios combinados.' },
        { label: 'Volver a combinación', icono: 'undo',         estilo: 'gris', descripcion: 'En la columna Combinación, en los servicios sin combinar. Los combina si ese día hay otro servicio distinto que se pueda combinar.' },
        { label: 'Quitar',               icono: 'minus-circle', estilo: 'gris', descripcion: 'Última columna de Servicios. Excluye ese servicio del certificado sin pedir confirmación. Si estaba combinado, primero lo separa.' },
        { label: 'Guardar',              icono: 'save',         estilo: '',     descripcion: 'Guarda el certificado y abre su PDF.' },
    ],

    errores: [
        { mensaje: 'El campo fecha es obligatorio.',
          causa: 'La fecha quedó vacía.',
          solucion: 'Elegí la fecha y volvé a guardar.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar el certificado.',
          solucion: 'Volvé a intentar. Si se repite, avisale a quien administra el sistema.' },
        { mensaje: 'Después de un error, "Guardar" quedó en gris',
          causa: 'La pantalla puede quedar en espera cuando el guardado falla.',
          solucion: 'Recargá la pantalla y volvé a cargar el certificado. Lo que no se guardó se pierde.' },
        { mensaje: 'Borré o cambié cantidades y volvieron a aparecer',
          causa: 'Tildaste otro parte después de corregirlas.',
          solucion: 'Terminá de elegir los partes y recién después corregí las cantidades.' },
    ],

    calculos: [
        { que: 'Número de certificado', como: 'es el siguiente al más alto que hay cargado en el sistema.' },
        { que: 'Combinación de servicios', como: 'junta los servicios distintos de un mismo día que estén marcados como combinables en la OT (casilla C de la tabla de servicios), aunque sean de distintas obras.' },
        { que: 'Placas o costuras', como: 'si la OT tiene un producto relacionado a placas que se mide en pulgadas, cuenta costuras. Si no, cuenta placas.' },
        { que: 'Informes RI corregidos', como: 'si un informe RI (radiografía industrial) y su revisión están en partes distintos del mismo certificado, se cuenta solo la revisión más nueva.' },
    ],

    edicion: {
        texto: 'Con Editar se abre la misma pantalla, con los datos del certificado. El número no cambia.',
        callouts: [
            { tipo: 'info', titulo: 'Los partes que quitás quedan libres',
              contenido: 'Si destildás un parte y guardás, ese parte vuelve a <strong>Partes sin certificados</strong> y lo podés usar en otro certificado.' },
            { tipo: 'warning', titulo: 'Si tildás un parte, se recalcula todo',
              contenido: 'Al tildar un parte se tildan todos los de arriba y las cantidades vuelven a ser las de los partes. Revisá otra vez las correcciones que ya tenía el certificado.' },
        ],
    },

    impacto: [
        { modulo: 'Partes incluidos', efecto: 'Dejan de aparecer en "Partes sin certificados" para los próximos certificados de la OT.', reversible: true },
        { modulo: 'Listado de certificados', efecto: 'El certificado aparece primero. Desde ahí abrís el PDF, lo exportás a Excel, subís el certificado escaneado y lo firmás.', reversible: true },
        { modulo: 'Cantidades corregidas', efecto: 'El certificado guarda las dos: la que venía del parte y la que corregiste. El parte no se modifica.', reversible: true },
        { modulo: 'El certificado en sí', efecto: 'Se puede corregir con Editar, pero no hay botón para borrarlo.', reversible: 'parcial' },
    ],

    secciones_extras: [
        { titulo: 'Un ejemplo de combinación',
          html:
              '<p>El 13/01 se hicieron RI y PM, y el 14/01 solo US:</p>' +
              '<ul>' +
              '<li>RI y PM quedan combinados: comparten un número y dicen <strong>RI + PM</strong>.</li>' +
              '<li>US queda solo, porque ese día no hay otro servicio para combinar.</li>' +
              '</ul>' +
              '<p>Si tocás la <strong>X</strong> y en esa obra hay dos o más servicios combinados, se separa todo el grupo. ' +
              'Si los demás servicios del grupo son de otras obras, se separa solo el que tocaste.</p>' },
    ],

    no_veo: [
        { mensaje: 'No aparece el botón "Nuevo" o Editar está en gris',
          causa: 'Tu usuario puede ver los certificados pero no modificarlos.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'La tarjeta CERTIFICADOS se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a los certificados.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Falta un parte en "Partes sin certificados"',
          causa: 'Ya está en otro certificado, o pertenece a otra OT.',
          solucion: 'Buscalo en los certificados de la OT. Si está en el equivocado, editá ese certificado, destildá el parte y guardá.' },
        { mensaje: 'No aparecen las tablas Servicios o Productos',
          causa: 'No hay partes tildados, o los que tildaste no tienen servicios o productos.',
          solucion: 'Tildá los partes. Si ya están tildados, revisá qué se cargó en ellos.' },
        { mensaje: 'Aparece «No tiene acceso a esta orden de trabajo.»',
          causa: 'Tu usuario no está asignado a esa OT.',
          solucion: 'Pedile a quien administra la OT que te asigne.' },
    ],

    faq: [
        { p: '¿Puedo incluir un solo parte del medio de la lista?',
          r: 'Sí. Tildalo y después destildá los que quedaron marcados más arriba.' },
        { p: '¿El sistema controla que haya elegido partes?',
          r: 'No. Al guardar solo exige la fecha. Antes de tocar Guardar, revisá que estén tildados los partes que corresponden.' },
        { p: '¿Por qué dos servicios del mismo día no se combinan?',
          r: 'Alguno no está marcado como combinable en la OT. Es la casilla C de la tabla de servicios de la OT.' },
        { p: '¿Qué diferencia hay entre este listado y el reporte de certificados?',
          r: 'Esta sección muestra los certificados de una sola OT. El reporte, en REPORTES > Certificados, junta los de todas.' },
    ],

    relacionados: [
        { titulo: 'Visualización de certificados',    ruta: '/visualizar_certificados' },
        { titulo: 'Creación de partes diarios',       ruta: '/crear_parte_diario' },
        { titulo: 'Crear una orden de trabajo',       ruta: '/crear_ot', permiso: 'enod' },
        { titulo: 'Visualización general de una OT',  ruta: '/visualizar_ot' },
        { titulo: 'Volver al índice de ayuda',        ruta: '/ayuda_general' },
    ],
};
