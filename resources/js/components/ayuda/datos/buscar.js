export default {
    hero: {
        titulo: 'Buscar en los listados',
        descripcion:
            'Varios listados del sistema tienen un buscador arriba de la tabla. Sirve para encontrar un registro sin pasar página por página. ' +
            'Cada listado busca por datos distintos: acá está cuáles son.',
    },

    ir_a: {
        label: 'Ir al tablero de OT',
        ruta: '/area/enod',
        ruta_key: 'tablero',
        icono: 'search',
    },

    acciones: [
        { icono: 'search',  titulo: 'Encontrar un registro',     detalle: 'Escribís una parte del dato y la tabla muestra solo lo que coincide.' },
        { icono: 'refresh', titulo: 'Volver al listado completo', detalle: 'Borrás el texto y buscás de nuevo con el campo vacío.' },
        { icono: 'eye',     titulo: 'Consultar sin riesgo',       detalle: 'Buscar solo filtra lo que ves: no modifica ningún dato.' },
    ],

    acceso: {
        texto:
            'El buscador está dentro de cada listado, arriba de la tabla. Lo ve cualquier usuario que pueda abrir esa pantalla. ' +
            'Solo encuentra lo que tu usuario puede ver: por ejemplo, en el tablero busca entre tus OT (órdenes de trabajo).',
    },

    pasos_intro: 'El ejemplo es el tablero principal. En los demás listados se usa igual.',
    pasos: [
        { titulo: 'Abrí el listado',
          detalle: 'Por ejemplo, "TABLERO PRINCIPAL" en el menú lateral.',
          resultado: 'Ves la tabla y, arriba, el campo "Buscar..." con una lupa.' },
        { titulo: 'Escribí lo que buscás',
          detalle: 'Alcanza con una parte: para encontrar la obra 777 podés escribir 77.',
          resultado: 'La tabla todavía no cambia: no filtra mientras escribís.' },
        { titulo: 'Tocá la lupa o Enter',
          detalle: 'Cualquiera de las dos opciones hace lo mismo.',
          resultado: 'La tabla muestra solo los registros que coinciden.',
          demo: { componente: 'ayuda-demo-buscador', props: {} } },
        { titulo: 'Para volver, vaciá el campo',
          detalle: 'Borrá el texto y tocá otra vez la lupa o Enter.',
          resultado: 'Vuelve el listado completo.' },
    ],

    titulos: { bloques: 'Por qué datos busca cada listado', acciones: '¿Qué podés hacer con el buscador?' },
    bloques_intro: 'Si buscás por otra columna, no va a aparecer nada aunque el dato esté a la vista.',
    bloques: [
        { titulo: 'Órdenes de trabajo', icono: 'clipboard', descripcion: 'El tablero y las secciones de una OT.',
          campos: [
              { nombre: 'Tablero principal', detalle: 'número de OT, cliente, proyecto u obra.' },
              { nombre: 'Informes de la OT', detalle: 'método, número, obra, usuario de alta, fecha o solicitante.' },
              { nombre: 'Partes de la OT', detalle: 'número, fecha, tipo de servicio o usuario.' },
          ] },
        { titulo: 'Maestros', icono: 'th', perfil: 'interno', descripcion: 'Las listas del menú MAESTROS que tienen buscador.',
          campos: [
              { nombre: 'Usuarios', detalle: 'nombre, email o cliente.' },
              { nombre: 'Clientes', detalle: 'nombre, razón social, email o localidad.' },
              { nombre: 'Materiales, Normas Fabricación y Productos', detalle: 'código o descripción. Productos tiene además una lista de Filtros.' },
              { nombre: 'Servicios', detalle: 'descripción, abreviatura o método de ensayo.' },
              { nombre: 'Equipos', detalle: 'código, descripción, tipo de equipamiento o método. El método va completo, por ejemplo RI.' },
              { nombre: 'Interno Equipos', detalle: 'número interno, código del equipo, tipo de equipamiento, frente o método completo. Tiene además la casilla "Mostrar activos".' },
              { nombre: 'Documentaciones', detalle: 'título, descripción, método, usuario, número interno de equipo o de vehículo, o número de serie de la fuente. Se busca solo con la lupa.' },
          ] },
        { titulo: 'Remitos, stock y QR', icono: 'cubes', perfil: 'interno', descripcion: 'Otros listados con buscador.',
          campos: [
              { nombre: 'Remisiones', detalle: 'lugar de destino o frente destino.' },
              { nombre: 'Compras', detalle: 'número de remito o proveedor, dentro de las fechas elegidas.' },
              { nombre: 'Stock', detalle: 'código o descripción del producto.' },
              { nombre: 'QR de interno equipos', detalle: 'los mismos datos que Interno Equipos.' },
          ] },
        { titulo: 'Dosimetría', icono: 'bar-chart', perfil: 'interno', descripcion: 'En RX y en Estados el campo se llama "Operador / Film".',
          campos: [
              { nombre: 'RX y Estados', detalle: 'nombre del operador o número de film. Acá sí filtra mientras escribís.' },
          ] },
    ],

    botones: [
        { label: 'Buscar', icono: 'search', estilo: '', descripcion: 'La lupa amarilla al lado del campo. Aplica lo que escribiste. En la pantalla de QR es un botón con el texto "Buscar".' },
    ],

    errores: [
        { mensaje: 'Busco algo que veo en la tabla y no aparece nada',
          causa: 'Ese listado no busca por esa columna. Por ejemplo, el tablero no busca por estado ni por fecha.',
          solucion: 'Mirá en "Por qué datos busca cada listado" cuál podés usar.' },
        { mensaje: 'No hay órdenes de trabajo para mostrar.',
          causa: 'En el tablero, ninguna de tus OT coincide con el texto.',
          solucion: 'Borrá el texto y tocá la lupa. Si la OT sigue sin aparecer, puede que no estés asignado a ella.' },
        { mensaje: 'Escribo y la tabla no cambia',
          causa: 'La mayoría de los listados no filtra mientras escribís.',
          solucion: 'Tocá la lupa o Enter.' },
        { mensaje: 'Busqué dos datos juntos y no encontró nada',
          causa: 'El texto se busca completo dentro de un solo dato. No combina, por ejemplo, cliente y obra.',
          solucion: 'Buscá por uno solo, el más específico.' },
    ],

    no_veo: [
        { mensaje: 'Un listado no tiene buscador',
          causa: 'No todos lo tienen. Por ejemplo, no hay en Roles, Permisos, Frentes, Vehículos ni en los certificados de una OT.',
          solucion: 'Usá los botones de página que están debajo de la tabla.' },
        { mensaje: 'No encuentro el listado en el menú',
          causa: 'Tu usuario no tiene habilitada esa pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
    ],

    faq: [
        { p: '¿Importan las mayúsculas?',
          r: 'No hace falta respetarlas: podés escribir todo en minúsculas.' },
        { p: '¿Por qué el tablero abre con una búsqueda ya hecha?',
          r: 'Cuando entrás a una sección de una OT, el tablero guarda lo que habías buscado para que al volver sigas donde estabas. Para ver todo, borrá el texto y tocá la lupa.' },
        { p: '¿Busca solo en la página que estoy viendo?',
          r: 'No. Busca en todo el listado y después muestra los resultados por páginas.' },
        { p: '¿Los reportes también tienen buscador?',
          r: 'Los reportes usan filtros, como cliente, OT o fechas. Se explican en la ayuda de cada reporte.' },
    ],

    relacionados: [
        { titulo: 'Visualización general de una OT', ruta: '/visualizar_ot' },
        { titulo: 'Visualización de informes',       ruta: '/visualizar_informes' },
        { titulo: 'Ayuda de los reportes',           ruta: '/ayuda_reportes' },
        { titulo: 'Volver al índice de ayuda',       ruta: '/ayuda_general' },
    ],
};
