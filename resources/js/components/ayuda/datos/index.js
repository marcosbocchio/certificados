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
import generarInformes from './generar-informes.js';
import visualizarInformes from './visualizar-informes.js';
import informeRi from './informe-ri.js';
import informePm from './informe-pm.js';
import informeLp from './informe-lp.js';
import informeUs from './informe-us.js';
import creacionRemito from './creacion-remito.js';
import crearCertificados from './crear-certificados.js';
import buscar from './buscar.js';
import cambiarClave from './cambiar-clave.js';
import perfil from './perfil.js';
import gestionUsuarios from './gestion-usuarios.js';
import clientes from './clientes.js';
import proveedores from './proveedores.js';
import plantas from './plantas.js';
import vehiculos from './vehiculos.js';
import documentaciones from './documentaciones.js';
import soldadores from './soldadores.js';
import normas from './normas.js';
import medidas from './medidas.js';
import unidadesMedida from './unidades-medida.js';
import materiales from './materiales.js';
import productos from './productos.js';
import servicios from './servicios.js';
import fuentes from './fuentes.js';
import internoFuentes from './interno-fuentes.js';
import asistencia from './asistencia.js';
import epp from './epp.js';
import historialOperadores from './historial-operadores.js';
import multimediaGestion from './multimedia-gestion.js';
import multimediaVisualizacion from './multimedia-visualizacion.js';
import notificaciones from './notificaciones.js';
import modelos3d from './modelos-3d.js';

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
    'generar-informes': generarInformes,
    'visualizar-informes': visualizarInformes,
    'informe-ri': informeRi,
    'informe-pm': informePm,
    'informe-lp': informeLp,
    'informe-us': informeUs,
    'creacion-remito': creacionRemito,
    'crear-certificados': crearCertificados,
    buscar,
    'cambiar-clave': cambiarClave,
    perfil,
    'gestion-usuarios': gestionUsuarios,
    clientes,
    proveedores,
    plantas,
    vehiculos,
    documentaciones,
    soldadores,
    normas,
    medidas,
    'unidades-medida': unidadesMedida,
    materiales,
    productos,
    servicios,
    fuentes,
    'interno-fuentes': internoFuentes,
    asistencia,
    epp,
    'historial-operadores': historialOperadores,
    'multimedia-gestion': multimediaGestion,
    'multimedia-visualizacion': multimediaVisualizacion,
    notificaciones,
    'modelos-3d': modelos3d,
};
