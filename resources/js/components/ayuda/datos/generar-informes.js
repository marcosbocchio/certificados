export default {
    hero: {
        titulo: 'Creación de informes',
        descripcion:
            'Es la pantalla Informes de una OT (orden de trabajo): el listado de los informes de ensayo de esa OT y el lugar desde donde se crea uno nuevo. ' +
            'Ahí elegís el método de ensayo (RI, PM, LP, US, etc.), abrís el formulario de carga y después corregís, clonás, firmás o anulás cada informe.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'file-text-o',
    },

    acciones: [
        { icono: 'plus-circle',  titulo: 'Crear un informe nuevo',              detalle: 'Elegí el método en "Agregar Informes" y tocá Nuevo. Se abre el formulario de ese método.' },
        { icono: 'search',       titulo: 'Buscar un informe',                   detalle: 'Escribí en Buscar y tocá la lupa o Enter. Filtra por método, número, obra, usuario de alta, fecha o solicitante.' },
        { icono: 'edit',         titulo: 'Corregir un informe',                 detalle: 'Botón Editar de la fila. Si el informe está firmado, el cambio genera una revisión nueva.' },
        { icono: 'clone',        titulo: 'Clonar un informe',                   detalle: 'Botón Clonar de la fila: Clonado o Clonado Completo, para cargar más rápido informes parecidos.' },
        { icono: 'pencil',       titulo: 'Firmar un informe',                   detalle: 'Botón Firmar de la fila. Solo se habilita si tu usuario tiene asignado el método del informe.' },
        { icono: 'ban',          titulo: 'Anular o desanular un informe',       detalle: 'Botón Anular de la fila; en un informe anulado el mismo lugar muestra Desanular.' },
        { icono: 'file-pdf-o',   titulo: 'Abrir el PDF y ver las revisiones',   detalle: 'Informe abre el PDF; Revisiones lista las versiones del informe, cada una con su PDF.' },
    ],

    dependencias_intro: 'Para crear un informe, la OT tiene que tener estos datos cargados:',
    dependencias: [
        { entidad: 'Servicios del método en la OT', descripcion: 'En "Agregar Informes" solo aparecen los métodos de los servicios que tiene la OT. Si falta un método, agregá el servicio al editar la OT.', ruta: '/crear_ot', critico: true },
        { entidad: 'Procedimientos de la OT', descripcion: 'El formulario ofrece los procedimientos del método asignados a la OT. Si no hay ninguno, el sistema avisa «No existe ningún procedimiento para el método de ensayo seleccionado».', ruta: '/asignar_procedimientos', critico: true },
        { entidad: 'Operadores de la OT', descripcion: 'El campo Ejecutor Ensayo se elige entre los operadores asignados a la OT.', ruta: '/asignar_operadores', critico: true },
        { entidad: 'Soldadores de la OT', descripcion: 'Los formularios que piden el código del soldador (RI y LP, y las mediciones de US) usan los soldadores asignados a la OT.', ruta: '/asignar_soldadores_y_usuarios', critico: false },
        { entidad: 'Equipos', descripcion: 'El equipo del informe se elige entre los internos de equipos activos que tienen ese método.', ruta: '/ayuda_equipo_en_informe', critico: true },
        { entidad: 'Firma de informes', descripcion: 'Para firmar, tu usuario tiene que tener el método en "Informes a firmar" (Maestros > Usuarios).', ruta: '/gestionar_usuarios', critico: false },
    ],

    acceso: {
        texto: 'Esta pantalla no está en el menú lateral: se abre desde el tablero principal, con una OT elegida.',
        items: [
            { icono: 'clipboard', titulo: 'Camino', detalle: 'Menú lateral, "TABLERO PRINCIPAL". Tocá la fila de la OT y después la tarjeta INFORMES. El título de la pantalla muestra el cliente y el número de la OT.' },
            { icono: 'lock',      titulo: 'Quién puede entrar', detalle: 'La tarjeta INFORMES se ve atenuada y no abre si tu usuario no tiene acceso a esta sección.' },
            { icono: 'edit',      titulo: 'Quién puede modificar', detalle: 'El bloque "Agregar Informes" solo lo ven quienes pueden modificar informes. Quien solo puede consultar ve el listado, el PDF y las revisiones; Editar, Clonar, Informes escaneados y Anular quedan en gris.' },
            { icono: 'list-alt',  titulo: 'Qué OT podés abrir', detalle: 'Las OT en las que tu usuario está asignado. Si abrís una OT ajena aparece «No tiene acceso a esta orden de trabajo.».' },
        ],
    },

    pasos_intro: 'Para cargar un informe nuevo:',
    pasos: [
        { titulo: 'Entrá a Informes de la OT',
          detalle: 'En el tablero principal, tocá la fila de la OT y después la tarjeta INFORMES.',
          resultado: 'Ves el bloque "Agregar Informes", el buscador y la tabla "Informes asignados a la orden de trabajo".' },
        { titulo: 'Elegí el tipo de informe',
          detalle: 'En "Agregar Informes", abrí la lista Tipo y elegí el método (por ejemplo RI, PM, LP o US).',
          resultado: 'El botón Nuevo, que estaba en gris, se habilita.',
          demo: { componente: 'ayuda-demo-selector-metodo', props: {} } },
        { titulo: 'Tocá Nuevo',
          detalle: 'El sistema revisa que la OT no tenga informes viejos sin parte diario (ver "Si te pasa esto…") y abre el formulario del método.',
          resultado: 'Se abre el formulario con el número de informe ya asignado. Cada método tiene su propia ayuda: Informe RI, Informe PM, Informe LP e Informe US.' },
        { titulo: 'Completá el formulario y guardá',
          detalle: 'Completá los datos del informe y tocá "Guardar", abajo a la derecha.',
          resultado: 'Aparece «informe N° … fue creado con éxito», se abre el PDF del informe en una pestaña nueva y volvés al listado de informes de la OT.' },
        { titulo: 'Revisá el informe en el listado',
          detalle: 'Buscalo en la tabla. Con el botón Informe abrís el PDF y con Firmar lo cerrás cuando esté correcto.',
          resultado: 'El informe aparece en la lista, con su número y su revisión.' },
    ],

    titulos: { bloques: 'Lo que ves en la pantalla' },
    bloques: [
        { titulo: 'Agregar Informes', icono: 'plus-circle', descripcion: 'Para elegir el método del informe nuevo. Solo lo ven quienes pueden modificar informes.',
          campos: [
              { nombre: 'Tipo', obligatorio: true, detalle: 'Lista de los métodos de ensayo de los servicios de la OT, con su descripción.' },
              { nombre: 'Nuevo', obligatorio: false, detalle: 'Abre el formulario del método elegido. Está en gris hasta que elegís un tipo.' },
          ] },
        { titulo: 'Buscar', icono: 'search', descripcion: 'Arriba a la derecha de la tabla.',
          campos: [
              { nombre: 'Buscar', obligatorio: false, detalle: 'Escribí y tocá la lupa amarilla o Enter. Busca en método, número, obra, usuario de alta, fecha y solicitante. Con el cuadro vacío vuelve a mostrar todos.' },
          ] },
        { titulo: 'Informes asignados a la orden de trabajo', icono: 'list', descripcion: 'La tabla se ordena por fecha, del más nuevo al más viejo, de a 10 informes por página.',
          campos: [
              { nombre: 'Tipo', detalle: 'Método del informe (RI, PM, LP, US, etc.).' },
              { nombre: 'N°', detalle: 'Número del informe. Si dos informes del mismo método tienen el mismo número, el segundo muestra un guion y un número (por ejemplo -2).' },
              { nombre: 'Nº Rev.', detalle: 'Número de revisión. Cada corrección de un informe firmado suma una.' },
              { nombre: 'Obra', detalle: 'Obra a la que pertenece el informe.' },
              { nombre: 'Usuario alta', detalle: 'Quién cargó esa revisión.' },
              { nombre: 'Fecha', detalle: 'Fecha del informe.' },
              { nombre: 'Anulado', detalle: 'Muestra un check si el informe está anulado.' },
          ] },
    ],

    botones: [
        { label: 'Editar', icono: 'edit', estilo: 'amarillo', descripcion: 'Botón amarillo con un lápiz. Abre el informe para corregirlo. Si está firmado, antes aparece «El informe … está firmado, la modificación generará una nueva revisión.» y la corrección se guarda como revisión nueva. Queda en gris si no podés modificar informes o si el informe está anulado.' },
        { label: 'Clonar', icono: 'clone', estilo: 'gris', descripcion: 'Menú con dos opciones: Clonado y Clonado Completo. Pide confirmación («Está seguro que quiere clonar el informe N° … ?») y crea un informe nuevo a partir de este. Está disponible para RI, RD, PM, LP, US, CV, TT y PMI; en gris si no podés modificar informes o el informe está anulado.' },
        { label: 'Digitalización', icono: 'picture-o', estilo: 'gris', descripcion: 'Solo en informes RI, US y RD. Abre la pantalla de placas del informe.' },
        { label: 'Informe', icono: 'file-pdf-o', estilo: 'gris', descripcion: 'Abre el PDF del informe en una pestaña nueva.' },
        { label: 'Informes escaneados', icono: 'cloud-upload', estilo: 'gris', descripcion: 'Abre la pantalla Documentos escaneados del informe. En gris si no podés modificar informes o el informe está anulado.' },
        { label: 'Firmar / Firmado', icono: 'pencil', estilo: 'gris', descripcion: 'Firmar pide confirmación («Está seguro de firmar el informe N° … ?»). Una vez firmado, el botón pasa a mostrar el sello de Firmado. Está en gris si tu usuario no tiene asignado el método del informe o si el informe está anulado.' },
        { label: 'Revisiones', icono: 'table', estilo: 'gris', descripcion: 'Abre una ventana con las revisiones del informe (número, usuario de alta y fecha), cada una con su botón de PDF.' },
        { label: 'Anular / Desanular', icono: 'remove', estilo: 'gris', descripcion: 'Anular pide confirmación y marca el informe como anulado. En un informe anulado aparece Desanular en su lugar. En gris si no podés modificar informes.' },
        { label: 'Lápiz junto al N°', icono: 'pencil', estilo: 'gris', descripcion: 'Aparece al tocar la fila de un informe, al lado del número. Abre la ventana "Modificacion N°" para escribir otro número de informe y guardarlo.' },
    ],

    demos: [
        { despues_de: 'botones', componente: 'ayuda-demo-tabla-informes', props: {}, titulo: 'Así se ve el listado' },
    ],

    errores: [
        { mensaje: 'No se puede crear el informe. Existen informes de hace … días sin parte asociado',
          causa: 'La OT tiene informes viejos que todavía no están en ningún parte diario. Pasados los días que define el sistema, no deja crear informes nuevos hasta que se carguen esos partes.',
          solucion: 'Cargá el parte diario de esos informes (ver "Creación de partes diarios") y volvé a tocar Nuevo.' },
        { mensaje: 'No existe ningún procedimiento para el método de ensayo seleccionado',
          causa: 'La OT no tiene procedimientos asignados para ese método.',
          solucion: 'Asignalos en la pantalla Procedimientos de la OT y volvé a abrir el formulario.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo completar la acción (clonar, firmar, anular).',
          solucion: 'Recargá la página y revisá si el cambio se aplicó. Si se repite, avisá a quien administra el sistema.' },
    ],

    impacto: [
        { modulo: 'Al crear un informe', efecto: 'El informe queda en el listado y se abre su PDF. Todavía no está firmado.', reversible: true },
        { modulo: 'Al firmar', efecto: 'El informe queda marcado como Firmado y el botón cambia por el sello. Desde ahí, editarlo genera una revisión nueva en lugar de modificar la anterior. No hay un botón para quitar la firma.', reversible: false },
        { modulo: 'Al editar un informe firmado', efecto: 'Se crea una revisión nueva (N° Rev. sube de a uno) y la anterior queda en Revisiones con su PDF.', reversible: false },
        { modulo: 'Al anular', efecto: 'El informe queda marcado como anulado y sus botones se desactivan salvo Informe y Desanular. Con Desanular vuelve a estar activo.', reversible: true },
        { modulo: 'Partes diarios', efecto: 'Los informes aparecen como pendientes al crear el parte diario de la jornada. Un informe viejo sin parte puede bloquear la creación de informes nuevos.', reversible: false },
    ],

    secciones_extras: [
        { titulo: 'Informes importados',
          html: '<p>Algunos tipos de informe no se cargan con un formulario sino subiendo el archivo. Si el tipo que elegiste es de esos, <strong>Nuevo</strong> abre la ventana <strong>Importar Informe</strong>, con Fecha, Prefijo, Informe N°, Ejecutor Ensayo, Solicitante, Observaciones y el archivo a subir (Fecha, Informe N°, Ejecutor Ensayo, Observaciones y el archivo son obligatorios).</p>' +
                '<p>En el listado, estos informes solo tienen Editar, Informe (abre el archivo subido), Revisiones y Anular: no se clonan, no se firman y no tienen Informes escaneados.</p>' },
        { titulo: 'Equipo: de dónde sale',
          html: '<p>El selector Equipo ofrece los internos de equipos activos que tengan el método del informe, sea el principal o uno adicional.</p>' +
                '<p>Si falta uno, revisá en Internos de equipos que esté activo y en Equipos que tenga el método. Más detalle en <a href="/ayuda_equipo_en_informe">Cómo llega un equipo a un informe</a>.</p>' },
    ],

    no_veo: [
        { mensaje: 'La tarjeta INFORMES se ve atenuada y no abre',
          causa: 'Tu usuario no tiene acceso a la sección Informes.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No aparece el bloque "Agregar Informes"',
          causa: 'Tu usuario puede consultar los informes pero no modificarlos.',
          solucion: 'Si necesitás cargar informes, pedile a quien administra los accesos que lo habilite.' },
        { mensaje: 'Editar, Clonar, Informes escaneados o Anular están en gris',
          causa: 'Tu usuario no puede modificar informes, o el informe está anulado.',
          solucion: 'Si el informe está anulado, tocá Desanular (si podés modificar informes). Si no, pedí el acceso a quien administra los accesos.' },
        { mensaje: 'Firmar está en gris',
          causa: 'Tu usuario no tiene asignado el método de ese informe para firmar, o el informe está anulado.',
          solucion: 'Pedile a quien administra los usuarios que agregue el método en "Informes a firmar" de tu usuario.' },
        { mensaje: 'En Tipo no aparece el método que necesito',
          causa: 'La OT no tiene ningún servicio de ese método.',
          solucion: 'Agregá el servicio al editar la OT (ver "Crear una orden de trabajo").' },
        { mensaje: 'Aparece «No tiene acceso a esta orden de trabajo.»',
          causa: 'Tu usuario no está asignado a esa OT.',
          solucion: 'Pedile a quien administra la OT que te asigne.' },
    ],

    faq: [
        { p: '¿Dónde se hace cada formulario?',
          r: 'Al tocar Nuevo se abre el formulario del método elegido. Cada método tiene su ayuda: Informe RI, Informe PM, Informe LP e Informe US.' },
        { p: '¿Cuál es la diferencia entre Clonado y Clonado Completo?',
          r: 'Los dos crean un informe nuevo a partir del elegido. Después de clonar, abrí el informe nuevo con Editar y revisá sus datos antes de firmarlo.' },
        { p: '¿Se puede dejar de firmar un informe?',
          r: 'No hay un botón para quitar la firma. Si hay que corregir algo, editá el informe: se genera una revisión nueva.' },
        { p: '¿Por qué un informe tiene dos filas con el mismo número?',
          r: 'Si cambiás el número de un informe a uno que ya usa otro informe del mismo método, el sistema lo conserva y agrega un guion con un número (por ejemplo -2).' },
        { p: '¿Cómo veo solo los informes de un método o de una obra?',
          r: 'Escribí el método (por ejemplo PM) o la obra en Buscar y tocá la lupa.' },
    ],

    relacionados: [
        { titulo: 'Informe RI (radiografía industrial)',       ruta: '/generar_informes_ri' },
        { titulo: 'Informe PM (partículas magnetizables)',      ruta: '/generar_informes_pm' },
        { titulo: 'Informe LP (líquidos penetrantes)',          ruta: '/generar_informes_lp' },
        { titulo: 'Informe US (ultrasonido)',                   ruta: '/generar_informes_us' },
        { titulo: 'Visualización de informes',                  ruta: '/visualizar_informes' },
        { titulo: 'Cómo llega un equipo a un informe',          ruta: '/ayuda_equipo_en_informe' },
        { titulo: 'Creación de partes diarios',                 ruta: '/crear_parte_diario' },
        { titulo: 'Volver al índice de ayuda',                  ruta: '/ayuda_general' },
    ],
};
