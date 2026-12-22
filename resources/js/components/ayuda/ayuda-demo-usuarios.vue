<template>
    <div class="ayuda_demo_block">
        <template v-if="vista === 'listado'">
            <div class="ayuda_demo_label">Ejemplo: listado de usuarios</div>
            <div class="ayuda_usuarios_barra">
                <span class="btn btn-enod"><i class="fa fa-plus-circle"></i> Nuevo</span>
                <div class="input-group ayuda_usuarios_buscar">
                    <input type="text" class="form-control" placeholder="Buscar..." disabled />
                    <span class="input-group-addon ayuda_usuarios_lupa"><i class="fa fa-search"></i></span>
                </div>
            </div>
            <div class="box box-custom-enod ayuda_usuarios_box">
                <div class="box-body ayuda_usuarios_tabla">
                    <table class="table table-hover table-striped table-condensed">
                        <thead><tr><th>Nombre</th><th>Email</th><th>Cliente</th><th></th></tr></thead>
                        <tbody>
                            <tr v-for="u in usuarios" :key="u.email">
                                <td>{{ u.nombre }}</td>
                                <td>{{ u.email }}</td>
                                <td>{{ u.cliente }}</td>
                                <td class="ayuda_usuarios_acciones">
                                    <span class="btn btn-warning btn-sm" title="Editar"><i class="fa fa-edit"></i></span>
                                    <span class="btn btn-default btn-sm" title="EPP"><i class="fa fa-clipboard"></i></span>
                                    <span class="btn btn-danger btn-sm" title="Eliminar"><i class="fa fa-trash"></i></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. La columna Cliente queda vacía en el personal de Enod.</div>
        </template>

        <template v-else>
            <div class="ayuda_demo_label">Ejemplo: formulario de usuario (botón Nuevo)</div>
            <div class="box box-custom-enod ayuda_usuarios_box">
                <div class="box-header with-border"><h4 class="ayuda_usuarios_titulo">Crear</h4></div>
                <div class="box-body">
                    <div class="ayuda_usuarios_tipo">
                        <label><input type="radio" :value="true" v-model="enod" /> Enod</label>
                        <label><input type="radio" :value="false" v-model="enod" /> Cliente</label>
                        <label v-if="enod"><input type="checkbox" disabled /> Local Neuquén</label>
                    </div>
                    <div class="row">
                        <div class="col-sm-6"><div class="form-group">
                            <label>Nombre *</label>
                            <span class="pull-right">ACTIVO <input type="checkbox" checked disabled /></span>
                            <input type="text" class="form-control" value="Usuario de ejemplo" disabled />
                        </div></div>
                        <div v-if="!enod" class="col-sm-6"><div class="form-group">
                            <label>Cliente *</label>
                            <select class="form-control" disabled><option>Cliente Demo SA</option></select>
                        </div></div>
                        <div v-if="enod" class="col-sm-6"><div class="form-group">
                            <label>DNI *</label>
                            <input type="text" class="form-control" value="00000000" disabled />
                        </div></div>
                    </div>
                    <div class="row">
                        <div v-if="enod" class="col-sm-6"><div class="form-group">
                            <label>Film</label>
                            <span class="pull-right"><input type="checkbox" disabled /> Habilitado Arn</span>
                            <input type="text" class="form-control" value="000" disabled />
                        </div></div>
                        <div class="col-sm-6"><div class="form-group">
                            <label>email *</label>
                            <input type="text" class="form-control" value="usuario@ejemplo.com" disabled />
                        </div></div>
                    </div>
                    <div v-if="enod" class="row">
                        <div class="col-sm-6"><div class="form-group">
                            <label>Informes a firmar</label>
                            <span class="btn btn-xs btn-enod pull-right">Firmas</span>
                            <input type="text" class="form-control" value="RI, PM" disabled />
                        </div></div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6"><div class="form-group">
                            <label>Contraseña *</label>
                            <input type="password" class="form-control" value="ejemplo1" disabled />
                        </div></div>
                        <div class="col-sm-6"><div class="form-group">
                            <label>Repetir Contraseña *</label>
                            <input type="password" class="form-control" value="ejemplo1" disabled />
                        </div></div>
                    </div>
                    <template v-if="enod">
                        <div class="form-group">
                            <label>Firma Digital</label>
                            <input type="text" class="form-control" value="Elegir archivo" disabled />
                            <small class="text-muted">Formatos soportados: png, bmp, jpg. Relación 2:1, por ejemplo 400x200 píxeles.</small>
                        </div>
                        <div class="ayuda_usuarios_alarmas">
                            <strong>Alarmas</strong>
                            <label v-for="a in alarmas" :key="a"><input type="checkbox" disabled /> {{ a }}</label>
                        </div>
                    </template>
                    <div class="ayuda_usuarios_roles">
                        <strong>Roles</strong>
                        <label v-for="r in roles" :key="r"><input type="checkbox" disabled /> {{ r }}</label>
                    </div>
                    <div class="enod-form-actions enod-form-actions--end">
                        <button type="button" class="btn btn-enod" disabled>Guardar</button>
                        <button type="button" class="btn btn-default" disabled>Cancelar</button>
                    </div>
                </div>
            </div>
            <div class="ayuda_demo_caption">
                Datos de ejemplo: los roles de tu sistema son otros. Probá elegir <strong>Enod</strong> o <strong>Cliente</strong> para ver cómo cambian los campos.
            </div>
        </template>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-usuarios',
    props: {
        // 'listado' o 'formulario'
        vista: { type: String, default: 'listado' },
    },
    data() {
        return {
            enod: true,
            usuarios: [
                { nombre: 'Usuario de ejemplo Enod',    email: 'enod@ejemplo.com',    cliente: '' },
                { nombre: 'Usuario de ejemplo Cliente', email: 'cliente@ejemplo.com', cliente: 'Cliente Demo SA' },
            ],
            alarmas: ['Exceptuar vencimiento doc.', 'Exceptuar demora dosimetría.', 'Notificar por web.', 'Notificar por mail.'],
            roles: ['Rol de ejemplo 1', 'Rol de ejemplo 2', 'Rol de ejemplo 3'],
        };
    },
};
</script>

<style scoped>
.ayuda_demo_block { margin: 16px 0 20px; font-family: 'Montserrat', sans-serif; }
.ayuda_demo_label {
    font-size: 11px; color: #6b7280;
    text-transform: uppercase; letter-spacing: 0.06em;
    margin-bottom: 8px; font-weight: 700;
}
.ayuda_usuarios_barra { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
.ayuda_usuarios_buscar { width: 240px; max-width: 100%; }
.ayuda_usuarios_lupa { background: #F9CA33; color: #1a1a1a; }
.ayuda_usuarios_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 0; }
.ayuda_usuarios_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_usuarios_box label, .ayuda_usuarios_box .form-group .pull-right:not(.btn) { font-size: 12px; color: #4c5661; }
.ayuda_usuarios_titulo { margin: 0; font-size: 14px; font-weight: 700; color: #1a1a1a; }
.ayuda_usuarios_tabla { overflow-x: auto; }
.ayuda_usuarios_tabla .table { margin: 0; }
.ayuda_usuarios_tabla .table > tbody > tr > td { font-size: 13px; vertical-align: middle; }
.ayuda_usuarios_acciones { white-space: nowrap; text-align: right; }
.ayuda_usuarios_acciones .btn { pointer-events: none; }
.ayuda_usuarios_tipo { margin-bottom: 8px; }
.ayuda_usuarios_tipo label { margin-right: 16px; cursor: pointer; }
.ayuda_usuarios_alarmas, .ayuda_usuarios_roles { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-bottom: 12px; }
.ayuda_usuarios_alarmas { background: #f5f5f5; border: 1px solid #e3e3e3; border-radius: 4px; padding: 10px 12px; }
.ayuda_usuarios_alarmas strong, .ayuda_usuarios_roles strong { width: 100%; }
.ayuda_usuarios_alarmas label, .ayuda_usuarios_roles label { font-weight: 500; margin: 0; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
