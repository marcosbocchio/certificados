export default {
    hero: {
        titulo: 'Cambiar o restablecer la contraseña',
        descripcion:
            'Si sabés tu contraseña, la cambiás desde Perfil. Si la olvidaste, pedís un enlace desde la pantalla de ingreso. ' +
            'Esta guía explica los dos caminos.',
    },

    ir_a: {
        label: 'Ir a mi Perfil',
        ruta: '/area/enod/perfil',
        ruta_key: 'perfil',
        icono: 'user',
    },

    acciones: [
        { icono: 'key',        titulo: 'Cambiar tu contraseña',      detalle: 'Desde Perfil, con tu contraseña actual.' },
        { icono: 'envelope-o', titulo: 'Restablecerla si la olvidaste', detalle: 'Desde la pantalla de ingreso, con un enlace que llega a tu correo.' },
    ],

    dependencias: [
        { entidad: 'Tu contraseña actual', descripcion: 'Perfil la pide para guardar cualquier cambio.', critico: true },
        { entidad: 'Acceso a tu correo', descripcion: 'Solo si la olvidaste: el enlace llega al email con el que ingresás.', critico: false },
    ],

    acceso: {
        texto: 'Perfil no está en el menú lateral. Tocá tu nombre, arriba a la derecha, y después el botón "Perfil". Lo tienen todos los usuarios.',
        items: [
            { icono: 'mobile', titulo: 'Desde el celular', detalle: 'En pantallas chicas no se ve el nombre: tocá la imagen de usuario.' },
        ],
    },

    pasos_intro: 'Para cambiar la contraseña desde Perfil:',
    pasos: [
        { titulo: 'Abrí Perfil',
          detalle: 'Tocá tu nombre, arriba a la derecha, y después "Perfil".',
          resultado: 'Ves tus datos y, debajo, tres campos de contraseña vacíos.' },
        { titulo: 'Escribí tu contraseña actual',
          detalle: 'Va en el campo "Contraseña *".',
          resultado: 'Se ve con puntos, como en la pantalla de ingreso.' },
        { titulo: 'Escribí la contraseña nueva dos veces',
          detalle: 'Una en "Nueva Contraseña" y otra en "Repetir contraseña". Usá 8 caracteres o más.',
          resultado: 'Las dos tienen que ser iguales.',
          demo: { componente: 'ayuda-demo-cambio-clave', props: { destacar_clave: true } } },
        { titulo: 'Tocá "Guardar"',
          detalle: 'Está debajo de los campos.',
          resultado: 'Aparece el aviso verde «Perfil de usuario actualizado.». La próxima vez ingresás con la nueva.' },
    ],
    pasos_callouts: [
        { tipo: 'warning', titulo: 'Usá al menos 8 caracteres',
          texto: 'La pantalla no te avisa si la contraseña nueva es más corta. Pero después, con una contraseña de menos de 8 caracteres, Perfil no te deja guardar más cambios.' },
    ],

    secciones_destacadas: [
        { titulo: 'Si olvidaste la contraseña',
          componente: 'ayuda-guia-pasos',
          props: {
              intro: 'No hace falta que nadie te dé una nueva. Pedila desde la pantalla de ingreso:',
              pasos: [
                  { titulo: 'Tocá "¿Olvidó su contraseña?".', detalle: 'Está debajo del botón para iniciar sesión. Si tenés la sesión abierta, cerrala primero.' },
                  { titulo: 'Escribí tu email.', detalle: 'Es el mismo con el que ingresás. Después tocá "Enviar enlace para restablecer contraseña".', resultado: 'Aparece un aviso de que los pasos fueron enviados al correo.' },
                  { titulo: 'Abrí el correo y tocá el enlace.', detalle: 'El enlace vence a los 60 minutos. Si no lo ves, revisá el correo no deseado.' },
                  { titulo: 'Escribí la contraseña nueva dos veces.', detalle: 'Tiene que tener al menos 8 caracteres. Tocá "Restablecer contraseña".', resultado: 'Ya podés usar la contraseña nueva.' },
              ],
          } },
    ],

    titulos: { bloques: 'Los campos de contraseña' },
    bloques: [
        { titulo: 'En la pantalla Perfil', icono: 'key', descripcion: 'Los tres campos aparecen vacíos cada vez que entrás.',
          campos: [
              { nombre: 'Contraseña', obligatorio: true, detalle: 'La que usás hoy. Se pide para guardar cualquier cambio del perfil, no solo la contraseña.' },
              { nombre: 'Nueva Contraseña', detalle: 'Si la dejás vacía, tu contraseña no cambia.' },
              { nombre: 'Repetir contraseña', detalle: 'La misma que escribiste en Nueva Contraseña.' },
          ] },
    ],

    botones: [
        { label: 'Guardar', icono: 'save', estilo: '', descripcion: 'Guarda la contraseña nueva junto con los demás datos del perfil.' },
    ],

    errores: [
        { mensaje: 'La contraseña ingresada no es correcta.',
          causa: 'Lo que escribiste en "Contraseña" no es tu contraseña actual.',
          solucion: 'Volvé a escribirla. Fijate si tenés activadas las mayúsculas.' },
        { mensaje: 'Las contraseñas ingresadas no coinciden.',
          causa: '"Nueva Contraseña" y "Repetir contraseña" son distintas.',
          solucion: 'Escribí de nuevo los tres campos.' },
        { mensaje: 'El campo contraseña es obligatorio.',
          causa: 'Dejaste vacía la contraseña actual.',
          solucion: 'Completala y volvé a guardar.' },
        { mensaje: 'El campo contraseña debe contener al menos 8 caracteres.',
          causa: 'Lo que escribiste en "Contraseña" tiene menos de 8 caracteres.',
          solucion: 'Revisá que esté completa. Si tu contraseña actual es así de corta, restablecela desde la pantalla de ingreso.' },
        { mensaje: 'No se ha encontrado un usuario con esa dirección de correo.',
          causa: 'Al pedir el enlace, escribiste un email que no es el de tu usuario.',
          solucion: 'Probá con el email con el que ingresás. Si no lo recordás, consultá a quien administra los usuarios.' },
        { mensaje: 'Este token de restablecimiento de contraseña es inválido.',
          causa: 'El enlace del correo venció, ya se usó o no corresponde a ese email.',
          solucion: 'Pedí un enlace nuevo y usá el del último correo.' },
    ],

    impacto: [
        { modulo: 'Tu ingreso al sistema', efecto: 'Desde ese momento ingresás con la contraseña nueva. La anterior deja de servir.', reversible: true },
        { modulo: 'Tus datos y accesos', efecto: 'No cambian: seguís viendo las mismas pantallas y OT (órdenes de trabajo).', reversible: true },
    ],

    no_veo: [
        { mensaje: 'No encuentro "Perfil" en el menú',
          causa: 'No está en el menú lateral.',
          solucion: 'Tocá tu nombre, o la imagen de usuario, arriba a la derecha.' },
        { mensaje: 'No me llega el correo con el enlace',
          causa: 'Puede estar en correo no deseado, o el email de tu usuario no es el que revisás.',
          solucion: 'Pedile a quien administra los usuarios que controle tu email o que te cargue una contraseña nueva.' },
    ],

    faq: [
        { p: '¿Otra persona puede cambiarme la contraseña?',
          r: 'Sí, quien puede modificar usuarios, desde Maestros > Usuarios. Después conviene que la cambies vos desde Perfil.' },
        { p: '¿Alguien puede ver mi contraseña?',
          r: 'No. El sistema no la muestra en ninguna pantalla. Si la olvidás, hay que poner una nueva.' },
        { p: '¿Tengo que cambiar algo más al guardar?',
          r: 'No. Dejá los demás datos como están.' },
    ],

    relacionados: [
        { titulo: 'Perfil de usuario',          ruta: '/ayuda_perfil' },
        { titulo: 'Gestionar usuarios',         ruta: '/gestionar_usuarios', permiso: 'M_usuarios' },
        { titulo: 'Volver al índice de ayuda',  ruta: '/ayuda_general' },
    ],
};
