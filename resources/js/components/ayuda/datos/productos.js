export default {
    hero: {
        titulo: 'Productos',
        descripcion:
            'Es la lista de los productos que se usan en las OT (órdenes de trabajo), los remitos y el stock. ' +
            'Las opciones de cada producto definen en cuáles de esas pantallas aparece.',
    },

    ir_a: {
        label: 'Ir a Productos',
        ruta: '/area/enod/productos',
        ruta_key: 'pantalla',
        icono: 'cubes',
        permiso: 'M_productos',
    },

    acciones: [
        { icono: 'search',      titulo: 'Buscar y filtrar productos',     detalle: 'Por código o descripción, y por las opciones Stock, Rel. placa y Es Placa.' },
        { icono: 'plus-circle', titulo: 'Crear un producto',              detalle: 'Con su unidad, sus metros totales y las opciones que le correspondan.' },
        { icono: 'edit',        titulo: 'Corregir un producto',           detalle: 'Cualquiera de sus datos u opciones.' },
        { icono: 'list',        titulo: 'Ver los movimientos de stock',   detalle: 'Con Ver Detalles, en los productos que llevan stock.' },
        { icono: 'trash',       titulo: 'Eliminar un producto',           detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Unidad de medida', descripcion: 'En Maestros > Unidades de Medidas. Cada producto lleva una.', ruta: '/ayuda_gestion_unidades_de_medida', critico: true },
        { entidad: 'Medidas', descripcion: 'En Maestros > Medidas. Para usar el producto en una OT o en un remito tiene que haber medidas con su misma unidad.', ruta: '/ayuda_gestion_medidas', critico: false },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Productos". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar', detalle: 'Quienes pueden modificar productos. El resto ve la lista, puede buscar y usar Ver Detalles, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué productos se ven',  detalle: 'Todos, ordenados por código y de a 10 por página.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'productos', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un producto:',
    pasos: [
        { titulo: 'Buscá si ya existe',
          detalle: 'Escribí parte del código o de la descripción en Buscar y tocá la lupa o Enter.',
          resultado: 'Si está, usá Editar: el sistema no avisa si repetís un código. Si no hay coincidencias, la tabla desaparece.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Crear".' },
        { titulo: 'Elegí las opciones',
          detalle: 'En "Opciones" podés elegir más de una. Elegí VISIBLE OT si se va a usar en las OT y STOCK si se compra o se envía por remito.',
          resultado: 'Cada opción elegida queda como una etiqueta dentro del campo.' },
        { titulo: 'Completá código y descripción',
          detalle: 'Cargá siempre la descripción, aunque no sea obligatoria: en la OT, el remito y las compras el producto se elige por ella.',
          resultado: 'Sin descripción, el producto no se puede reconocer en esas listas.' },
        { titulo: 'Completá metros totales y unidad',
          detalle: 'Los dos son obligatorios. Si los metros no aplican al producto, poné 0.',
          resultado: 'La unidad define qué medidas se ofrecen después con el producto.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Registro creado con éxito» y el producto se suma a la lista.' },
    ],

    titulos: { bloques: 'Los campos del formulario y las columnas del listado' },
    bloques_intro: 'Los asteriscos marcan lo que el sistema exige para guardar. En la pantalla, Metros Totales no tiene asterisco, pero también es obligatorio.',
    bloques: [
        { titulo: 'Opciones', icono: 'check-square-o', descripcion: 'Definen dónde aparece el producto. Podés dejarlas vacías.',
          campos: [
              { nombre: 'VISIBLE OT', detalle: 'El producto se ofrece al cargar los productos de una OT.' },
              { nombre: 'STOCK', detalle: 'Lleva stock: aparece en las compras, en el listado de Stock y en los remitos.' },
              { nombre: 'REL. PLACA', detalle: 'Está relacionado con placas. Se tiene en cuenta en el reporte de placas entregadas y al armar los certificados.' },
              { nombre: 'ES PLACA', detalle: 'Marca que el producto es una placa. Sirve para filtrar en Productos y en Stock.' },
          ] },
        { titulo: 'Datos del producto', icono: 'cubes', descripcion: 'Son los mismos al crear y al editar.',
          campos: [
              { nombre: 'Código', obligatorio: true, detalle: 'Hasta 15 caracteres.' },
              { nombre: 'Descripción', detalle: 'Hasta 100 caracteres. Es el nombre con el que se elige el producto en las demás pantallas.' },
              { nombre: 'Grupo', detalle: 'Sirve para filtrar en Stock. Se elige de una lista que no se modifica desde esta pantalla.' },
              { nombre: 'Metros Totales', obligatorio: true, detalle: 'Un número, con hasta dos decimales. El reporte de placas entregadas lo multiplica por la cantidad enviada.' },
              { nombre: 'Unidad Medida', obligatorio: true, detalle: 'Se elige por su código.' },
          ] },
        { titulo: 'Columnas del listado', icono: 'list', descripcion: 'Lo que muestra cada fila.',
          campos: [
              { nombre: 'Código, Descripción y Unidad Medida', detalle: 'Los datos que cargaste.' },
              { nombre: 'Visible OT', detalle: 'SI o NO, según la opción VISIBLE OT.' },
              { nombre: 'Stock', detalle: 'La cantidad actual. Muestra un guion si el producto no lleva stock.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'productos', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',        icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un producto.' },
        { label: 'Filtros',      icono: '',            estilo: 'gris', descripcion: 'Lista con Stock, Rel. placa y Es Placa. Se aplica al elegir. Si elegís más de uno, se muestran los productos que cumplen todos.' },
        { label: 'Buscar',       icono: 'search',      estilo: '',     descripcion: 'Filtra por código o descripción. También funciona con Enter. Con el cuadro vacío vuelve a mostrar todos.' },
        { label: 'Ver Detalles', icono: 'list',        estilo: '',     descripcion: 'Abre los movimientos de stock del producto. Está en gris si el producto no lleva stock.' },
        { label: 'Editar',       icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana con los datos y las opciones del producto.' },
        { label: 'Eliminar',     icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el producto.' },
        { label: 'Guardar',      icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar',     icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El campo metros es obligatorio.',
          causa: 'Metros Totales está vacío. En la pantalla no tiene asterisco, pero el sistema lo exige.',
          solucion: 'Completalo. Si no aplica al producto, poné 0.' },
        { mensaje: 'El campo código es obligatorio. / El campo unidad medida es obligatorio.',
          causa: 'Falta ese dato.',
          solucion: 'Completalo y volvé a guardar.' },
        { mensaje: 'El campo código no debe contener más de 15 caracteres.',
          causa: 'El código es muy largo.',
          solucion: 'Acortalo y dejá el detalle para la descripción.' },
        { mensaje: 'Ocurrió un error al procesar la solicitud',
          causa: 'El sistema no pudo guardar el producto.',
          solucion: 'Revisá los datos y probá de nuevo. Si sigue, avisá a Sistemas.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el producto. Puede estar usado en una OT o en un remito.',
          solucion: 'Si querés que deje de ofrecerse, editalo y quitale las opciones VISIBLE OT y STOCK.' },
    ],

    edicion: {
        texto: 'Con Editar cambiás los datos y las opciones. Al guardar aparece el aviso «Registro editado con éxito». La cantidad en stock no se cambia desde acá.',
        callouts: [
            { tipo: 'tip', titulo: 'Para dejar de usar un producto, quitale las opciones',
              contenido: 'Sin <strong>VISIBLE OT</strong> no se ofrece en las OT. Sin <strong>STOCK</strong> no se ofrece en compras ni en remitos, y deja de verse en el listado de Stock. El producto sigue en esta lista y podés volver a elegirlas.' },
            { tipo: 'warning', titulo: 'Cuidado al cambiar la unidad',
              contenido: 'La unidad define qué medidas se ofrecen con el producto. Además, si la OT tiene un producto con <strong>REL. PLACA</strong> medido en pulgadas, el certificado cuenta costuras; si no, cuenta placas.' },
        ],
    },

    impacto: [
        { modulo: 'OT', efecto: 'Con VISIBLE OT, el producto se ofrece al cargar los productos de la OT.', reversible: true },
        { modulo: 'Stock y compras', efecto: 'Con STOCK, aparece en STOCK > Stock y se puede elegir al registrar una compra.', reversible: true },
        { modulo: 'Remitos', efecto: 'Con STOCK, se puede enviar por remito. Un remito definitivo mueve su stock.', reversible: true },
        { modulo: 'Certificados', efecto: 'Con REL. PLACA y la unidad en pulgadas, los certificados de las OT que lo usan cuentan costuras en lugar de placas.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el producto sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Productos',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que la habilite si la necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Ver Detalles está en gris',
          causa: 'El producto no tiene la opción STOCK, así que no lleva movimientos.',
          solucion: 'Si tiene que llevar stock, editalo y agregale STOCK.' },
        { mensaje: 'La tabla no aparece',
          causa: 'Ningún producto coincide con la búsqueda y los filtros.',
          solucion: 'Quitá los filtros, borrá el texto del buscador y tocá la lupa.' },
        { mensaje: 'El producto no aparece en la OT o en el remito',
          causa: 'Le falta la opción: VISIBLE OT para las OT, STOCK para los remitos y las compras.',
          solucion: 'Editalo, agregá la opción y volvé a abrir el formulario.' },
    ],

    faq: [
        { p: 'Elegí el producto en la OT y no hay medidas, ¿qué hago?',
          r: 'No hay medidas con la unidad de ese producto. Cargalas en Maestros > Medidas o revisá si la unidad del producto es la correcta.' },
        { p: '¿Dónde cambio la cantidad en stock?',
          r: 'No es en esta pantalla. La cantidad cambia con las compras, los remitos y los ajustes de Stock.' },
        { p: '¿Puedo crear un producto mientras cargo un remito?',
          r: 'Sí, con el botón Nuevo que está junto al campo Productos del remito. Se abre esta misma ventana, con la opción STOCK ya elegida y sin poder cambiarla. Para agregarle otra opción, editalo después en Productos.' },
    ],

    relacionados: [
        { titulo: 'Gestión de stock',              ruta: '/ayuda_stock' },
        { titulo: 'Remitos',                       ruta: '/ayuda_creacion_remito' },
        { titulo: 'Gestionar medidas',             ruta: '/ayuda_gestion_medidas' },
        { titulo: 'Gestionar unidades de medida',  ruta: '/ayuda_gestion_unidades_de_medida' },
        { titulo: 'Cómo crear una OT',             ruta: '/crear_ot', permiso: 'enod' },
        { titulo: 'Volver al índice de ayuda',     ruta: '/ayuda_general' },
    ],
};
