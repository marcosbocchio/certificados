export default {
    hero: {
        titulo: 'Proveedores',
        descripcion:
            'Es la lista de las empresas a las que Enod les compra. ' +
            'Al registrar una compra en Stock tenés que elegir uno de estos proveedores.',
    },

    ir_a: {
        label: 'Ir a Proveedores',
        ruta: '/area/enod/proveedores',
        ruta_key: 'pantalla',
        icono: 'shopping-cart',
        permiso: 'M_proveedores',
    },

    acciones: [
        { icono: 'list',        titulo: 'Ver los proveedores',    detalle: 'Con su razón social, CUIT, email y teléfono.' },
        { icono: 'plus-circle', titulo: 'Crear un proveedor',     detalle: 'Son cuatro datos, todos obligatorios.' },
        { icono: 'edit',        titulo: 'Corregir un proveedor',  detalle: 'Cualquiera de sus datos.' },
        { icono: 'trash',       titulo: 'Eliminar un proveedor',  detalle: 'Lo borra de la lista. No se puede deshacer.' },
    ],

    dependencias: [
        { entidad: 'Datos del proveedor', descripcion: 'CUIT, razón social, email y teléfono. Sin los cuatro no se puede guardar.', critico: true },
    ],

    acceso: {
        texto: 'Entrás desde el menú lateral, en "MAESTROS > Proveedores". La opción aparece solo si tu usuario la tiene habilitada.',
        items: [
            { icono: 'edit', titulo: 'Quién puede modificar',  detalle: 'Quienes pueden modificar proveedores. El resto ve la lista, con los botones Nuevo, Editar y Eliminar en gris.' },
            { icono: 'list', titulo: 'Qué proveedores se ven', detalle: 'Todos, de a 10 por página. Los últimos que se cargaron van primero. Esta pantalla no tiene buscador.' },
        ],
    },

    demos: [
        { despues_de: 'acceso', componente: 'ayuda-demo-maestros', props: { entidad: 'proveedores', vista: 'listado' }, titulo: 'Así se ve el listado' },
    ],

    pasos_intro: 'Para crear un proveedor:',
    pasos: [
        { titulo: 'Fijate si ya existe',
          detalle: 'Recorré las páginas de la lista y compará la razón social y el CUIT.',
          resultado: 'Si está, usá Editar en lugar de crear otro. El sistema no avisa si repetís un CUIT.' },
        { titulo: 'Tocá "Nuevo"',
          detalle: 'Está arriba a la izquierda.',
          resultado: 'Se abre la ventana "Nuevo Proveedor".' },
        { titulo: 'Completá los cuatro datos',
          detalle: 'CUIT, razón social, email y teléfono.',
          resultado: 'Si falta alguno, al guardar el navegador te marca el campo.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final de la ventana.',
          resultado: 'Aparece el aviso «Nuevo proveedor creado con éxito» y el proveedor queda primero en la lista.' },
    ],

    titulos: { bloques: 'Los campos del formulario' },
    bloques: [
        { titulo: 'Datos del proveedor', icono: 'shopping-cart', descripcion: 'Son los mismos al crear y al editar, pero al editar algunos admiten menos caracteres.',
          campos: [
              { nombre: 'CUIT', obligatorio: true, detalle: 'Hasta 45 caracteres al crear y 20 al editar. El sistema no controla que el número sea válido: revisalo antes de guardar.' },
              { nombre: 'Razón Social', obligatorio: true, detalle: 'Hasta 100 caracteres. Es el nombre que se elige al registrar una compra.' },
              { nombre: 'Email', obligatorio: true, detalle: 'Hasta 60 caracteres, con formato de correo.' },
              { nombre: 'Teléfono', obligatorio: true, detalle: 'Hasta 40 caracteres al crear y 20 al editar.' },
          ] },
    ],

    demo: 'ayuda-demo-maestros',
    demoProps: { entidad: 'proveedores', vista: 'formulario' },

    botones: [
        { label: 'Nuevo',    icono: 'plus-circle', estilo: '',     descripcion: 'Abre la ventana para crear un proveedor.' },
        { label: 'Editar',   icono: 'edit',        estilo: '',     descripcion: 'Abre la ventana "Editar Proveedor" con sus datos.' },
        { label: 'Eliminar', icono: 'trash',       estilo: 'rojo', descripcion: 'Pide confirmación con Aceptar o Cancelar y borra el proveedor.' },
        { label: 'Guardar',  icono: '',            estilo: '',     descripcion: 'Guarda los datos.' },
        { label: 'Cancelar', icono: '',            estilo: 'gris', descripcion: 'Cierra la ventana sin guardar.' },
    ],

    errores: [
        { mensaje: 'El CUIT debe tener menos de 20 caracteres y es obligatorio.',
          causa: 'Al editar, el CUIT está vacío o pasa los 20 caracteres. Hay avisos parecidos para la razón social, el email y el teléfono.',
          solucion: 'Completá o acortá el dato que nombra el aviso.' },
        { mensaje: 'El campo email debe ser una dirección de correo válida.',
          causa: 'El email está mal escrito.',
          solucion: 'Revisalo: tiene que ser como nombre@empresa.com.' },
        { mensaje: 'Hubo un error al actualizar el proveedor',
          causa: 'El sistema no pudo guardar los cambios de un proveedor que ya existía.',
          solucion: 'Revisá los cuatro datos, sobre todo el email, y volvé a guardar.' },
        { mensaje: 'Guardé un cambio y la lista muestra el dato anterior',
          causa: 'Al editar un proveedor la lista no se actualiza sola.',
          solucion: 'Si viste el aviso «Proveedor actualizado con éxito», el cambio está guardado. Recargá la pantalla para verlo.' },
        { mensaje: 'Registro seleccionado no se pudo eliminar.',
          causa: 'El sistema no pudo borrar el proveedor.',
          solucion: 'Fijate si tiene compras registradas en Stock. Si las tiene, dejalo en la lista.' },
    ],

    edicion: {
        texto: 'Con Editar corregís los cuatro datos del proveedor. Al guardar aparece el aviso «Proveedor actualizado con éxito». Recargá la pantalla para ver el cambio en la lista.',
    },

    impacto: [
        { modulo: 'Stock', efecto: 'El proveedor aparece para elegirlo al registrar una compra. Si le cambiás la razón social, el listado de compras muestra la nueva.', reversible: true },
        { modulo: 'Eliminar', efecto: 'Aparece el aviso «Registro eliminado con éxito.» y el proveedor sale de la lista. No hay forma de recuperarlo desde la pantalla.', reversible: false },
    ],

    no_veo: [
        { mensaje: 'No veo MAESTROS > Proveedores',
          causa: 'Tu usuario no tiene habilitada esta pantalla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'Nuevo, Editar y Eliminar están en gris',
          causa: 'Tu usuario puede ver la lista pero no modificarla.',
          solucion: 'Pedile a quien administra los accesos que lo habilite si lo necesitás.' },
        { mensaje: 'No encuentro el buscador',
          causa: 'Esta pantalla no tiene.',
          solucion: 'Recorré las páginas con los números que están debajo de la tabla.' },
    ],

    faq: [
        { p: 'Estoy registrando una compra y no aparece el proveedor, ¿qué hago?',
          r: 'Cargalo primero en esta pantalla. Después volvé a abrir la compra y elegilo por su razón social.' },
        { p: '¿Conviene eliminar un proveedor al que ya no le compramos?',
          r: 'Si tiene compras registradas, dejalo: el listado de compras muestra su razón social.' },
        { p: 'Abrí Nuevo y aparecieron datos que no escribí recién, ¿por qué?',
          r: 'Son los que quedaron de la última vez que cerraste la ventana con Cancelar. Reemplazalos antes de guardar.' },
    ],

    relacionados: [
        { titulo: 'Gestión de stock',            ruta: '/ayuda_stock' },
        { titulo: 'Gestionar productos',         ruta: '/ayuda_gestion_productos' },
        { titulo: 'Remitos',                     ruta: '/ayuda_creacion_remito' },
        { titulo: 'Volver al índice de ayuda',   ruta: '/ayuda_general' },
    ],
};
