/* Registro central de datos de la sección de ayuda.
 * Cada entidad expone { hero, acciones, dependencias, bloques, botones, errores, calculos, edicion, impacto, relacionados, demo, ir_a, variantes? }
 */

import asignaciones from './asignaciones.js';
import crearOt from './crear-ot.js';
import visualizarOt from './visualizar-ot.js';
import visualizarDocOperadores from './visualizar-doc-operadores.js';
import visualizarProcedimientos from './visualizar-procedimientos.js';
import visualizarVehiculos from './visualizar-vehiculos.js';
import equipos from './equipos.js';
import internoEquipos from './interno-equipos.js';
import equipoEnInforme from './equipo-en-informe.js';
import gestionarRoles from './gestionar-roles.js';
import guiaAccesoUsuario from './guia-acceso-usuario.js';
import guiaNoVeo from './guia-no-veo.js';

export default {
    asignaciones,
    'crear-ot': crearOt,
    'visualizar-ot': visualizarOt,
    'visualizar-doc-operadores': visualizarDocOperadores,
    'visualizar-procedimientos': visualizarProcedimientos,
    'visualizar-vehiculos': visualizarVehiculos,
    equipos,
    'interno-equipos': internoEquipos,
    'equipo-en-informe': equipoEnInforme,
    'gestionar-roles': gestionarRoles,
    'guia-acceso-usuario': guiaAccesoUsuario,
    'guia-no-veo': guiaNoVeo,
};
