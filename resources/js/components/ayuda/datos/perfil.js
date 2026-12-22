export default {
    hero: {
        titulo: 'Perfil',
        descripcion:
            'Es la pantalla con los datos de tu propio usuario. Sirve para revisarlos, corregir tu nombre o tu DNI y cambiar tu contraseña.',
    },

    ir_a: {
        label: 'Ir a mi Perfil',
        ruta: '/area/enod/perfil',
        ruta_key: 'perfil',
        icono: 'user',
    },

    acciones: [
        { icono: 'eye',  titulo: 'Revisar tus datos',          detalle: 'Nombre, email, DNI y, según tu usuario, el número de film o el cliente.' },
        { icono: 'edit', titulo: 'Corregir tu nombre o tu DNI', detalle: 'Los cambiás en el mismo formulario y guardás.' },
        { icono: 'key',  titulo: 'Cambiar tu contraseña',      detalle: 'Con los tres campos de abajo. Está explicado en "Cambiar o restablecer la contraseña".' },
    ],

    dependencias: [
        { entidad: 'Tu contraseña actual', descripcion: 'Se pide para guardar cualquier cambio, aunque sea solo el nombre.', ruta: '/cambiar_clave', critico: true },
    ],

    acceso: {
        texto: 'No está en el menú lateral. Tocá tu nombre, arriba a la derecha, y después el botón "Perfil". Lo tienen todos los usuarios y cada uno ve solo sus datos.',
        items: [
            { icono: 'mobile', titulo: 'Desde el celular', detalle: 'En pantallas chicas no se ve el nombre: tocá la imagen de usuario.' },
        ],
    },

    pasos_intro: 'Para corregir tus datos:',
    pasos: [
        { titulo: 'Abrí Perfil',
          detalle: 'Tocá tu nombre, arriba a la derecha, y después "Perfil".',
          resultado: 'Ves el formulario con tus datos cargados.' },
        { titulo: 'Corregí tu nombre o tu DNI',
          detalle: 'El formulario ya se puede escribir: no hay un botón para empezar a editar.',
          resultado: 'El cambio todavía no está guardado.' },
        { titulo: 'Escribí tu contraseña actual',
          detalle: 'Va en "Contraseña *". Dejá vacías "Nueva Contraseña" y "Repetir contraseña" si no la querés cambiar.',
          resultado: 'Con eso el sistema confirma que sos vos.' },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está al final del formulario.',
          resultado: 'Aparece el aviso verde «Perfil de usuario actualizado.».' },
    ],

    titulos: { bloques: 'Los datos de la pantalla' },
    bloques: [
        { titulo: 'Tus datos', icono: 'user', descripcion: 'Lo que identifica a tu usuario.',
          campos: [
              { nombre: 'Nombre', obligatorio: true, detalle: 'Hasta 30 caracteres. Es el que se ve arriba a la derecha y en los listados.' },
              { nombre: 'Email', obligatorio: true, detalle: 'El correo con el que ingresás. No lo borres, porque sin él no se guarda nada. Escribir otro acá no lo cambia: pedíselo a quien administra los usuarios.' },
              { nombre: 'DNI', detalle: 'Solo números, de 7 u 8 dígitos. En la pantalla tiene asterisco, pero el sistema deja guardar sin completarlo.' },
              { nombre: 'Film', perfil: 'interno', detalle: 'Tu número de film de dosimetría. Es de consulta: no se modifica acá.' },
              { nombre: 'Cliente', perfil: 'cliente', detalle: 'La empresa a la que pertenece tu usuario. Es de consulta: no se modifica acá.' },
          ] },
        { titulo: 'Contraseña', icono: 'key', descripcion: 'Los tres campos aparecen vacíos cada vez que entrás.',
          campos: [
              { nombre: 'Contraseña', obligatorio: true, detalle: 'La que usás hoy.' },
              { nombre: 'Nueva Contraseña y Repetir contraseña', detalle: 'Solo si querés cambiarla. Usá 8 caracteres o más.' },
          ] },
    ],

    demo: 'ayuda-demo-cambio-clave',

    botones: [
        { label: 'Guardar', icono: 'save', estilo: '', descripcion: 'Guarda tu nombre, tu DNI y, si la completaste, la contraseña nueva.' },
    ],

    errores: [
        { mensaje: 'La contraseña ingresada no es correcta.',
          causa: 'Lo que escribiste en "Contraseña" no es tu contraseña actual.',
          solucion: 'Volvé a escribirla y guardá.' },
        { mensaje: 'El campo contraseña es obligatorio.',
          causa: 'Quisiste guardar sin escribir tu contraseña actual.',
          solucion: 'Completala, aunque solo cambies el nombre o el DNI.' },
        { mensaje: 'Las contraseñas ingresadas no coinciden.',
          causa: '"Nueva Contraseña" y "Repetir contraseña" son distintas.',
          solucion: 'Escribilas de nuevo, o dejá las dos vacías si no la querés cambiar.' },
        { mensaje: 'El campo dni debe contener entre 7 y 8 dígitos.',
          causa: 'Al DNI le faltan o le sobran números.',
          solucion: 'Escribilo sin puntos ni espacios.' },
        { mensaje: 'El valor del campo dni ya está en uso.',
          causa: 'Otro usuario tiene cargado ese DNI.',
          solucion: 'Revisá el número. Si es el tuyo, avisale a quien administra los usuarios.' },
        { mensaje: 'Después del error, volvieron los datos anteriores',
          causa: 'Cuando no se puede guardar, la pantalla se recarga con lo último guardado.',
          solucion: 'Escribí otra vez el cambio, junto con tu contraseña.' },
    ],

    impacto: [
        { modulo: 'Tu nombre', efecto: 'Se ve el nuevo arriba a la derecha y en las pantallas que muestran tu usuario.', reversible: true },
        { modulo: 'Tu contraseña', efecto: 'Si completaste una nueva, la próxima vez ingresás con esa.', reversible: true },
        { modulo: 'Tus accesos', efecto: 'No cambian. Los define quien administra los usuarios.', reversible: true },
    ],

    no_veo: [
        { mensaje: 'No encuentro "Perfil" en el menú',
          causa: 'No está en el menú lateral.',
          solucion: 'Tocá tu nombre, o la imagen de usuario, arriba a la derecha.' },
        { mensaje: 'Un campo está en gris y no puedo escribir',
          causa: 'Film y Cliente son solo de consulta.',
          solucion: 'Si están mal, avisale a quien administra los usuarios.' },
        { mensaje: 'No veo mis roles ni mis accesos',
          causa: 'Esta pantalla no los muestra.',
          solucion: 'Si te falta una opción, pedile a quien administra los accesos que revise tu usuario.' },
    ],

    faq: [
        { p: '¿Cómo cambio mi email?',
          r: 'Pedíselo a quien administra los usuarios: se modifica en Maestros > Usuarios. Desde Perfil no se puede.' },
        { p: '¿Puedo ver o corregir los datos de otra persona?',
          r: 'No desde acá. Perfil muestra solo tu usuario.' },
        { p: '¿Dónde cierro la sesión?',
          r: 'En el mismo menú: tocá tu nombre, arriba a la derecha, y después "Cerrar sesión".' },
    ],

    relacionados: [
        { titulo: 'Cambiar o restablecer la contraseña', ruta: '/cambiar_clave' },
        { titulo: 'Gestionar usuarios',                  ruta: '/gestionar_usuarios', permiso: 'M_usuarios' },
        { titulo: 'Volver al índice de ayuda',           ruta: '/ayuda_general' },
    ],
};
