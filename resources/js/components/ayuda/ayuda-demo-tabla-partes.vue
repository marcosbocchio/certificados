<template>
    <div v-if="manual" class="ayuda_demo_block">
        <div class="ayuda_demo_label">{{ vacio ? 'Ejemplo: recuadro «Parte manual» sin partes manuales' : 'Ejemplo: recuadro «Parte manual» de una OT' }}</div>

        <div class="row ayuda_demo_barra">
            <div class="col-xs-12">
                <a class="btn btn-enod"><span class="fa fa-plus-circle"></span> Nuevo</a>
                <span v-if="!vacio" class="ayuda_demo_excel_manual pull-right">
                    <span class="btn btn-enod" :class="{ disabled: seleccionadasManual < 1 }"><i class="fas fa-file-excel"></i> Exportar Excel</span>
                </span>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_demo_box" :class="{ 'collapsed-box': vacio }">
            <div class="box-header with-border">
                <input v-if="!vacio" type="checkbox" ref="chkTodosManual" class="pull-left ayuda_demo_check_todos" disabled title="Seleccionar todos los partes manuales de la OT">
                <h3 class="box-title">Parte manual</h3>
                <div v-if="!vacio" class="box-tools pull-right"><span class="btn btn-box-tool"><i class="fa fa-minus"></i></span></div>
            </div>
            <div v-if="!vacio" class="box-body">
                <div class="table-responsive">
                    <table class="table table-hover table-striped table-condensed">
                        <thead>
                            <tr>
                                <th>&nbsp;</th>
                                <th>Numero</th>
                                <th>Usuario alta</th>
                                <th>Fecha</th>
                                <th>&nbsp;</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(p, i) in filasManual" :key="i">
                                <td><input type="checkbox" :checked="p.marcado" disabled></td>
                                <td>{{ p.numero }}</td>
                                <td>{{ p.usuario }}</td>
                                <td>{{ p.fecha }}</td>
                                <td class="ayuda_demo_acciones">
                                    <span class="btn btn-warning btn-sm" title="Editar"><span class="fa fa-edit"></span></span>
                                    <span class="btn btn-default btn-sm" title="Informes escaneados"><span class="fa fa-cloud-upload"></span></span>
                                    <span class="btn btn-default btn-sm" title="PDF"><span class="fa fa-file-pdf-o"></span></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="ayuda_demo_caption">
            <template v-if="vacio">Vista no funcional. Así se ve el recuadro cuando la OT todavía no tiene partes manuales: comprimido, solo con el encabezado y sin tabla ni botón <strong>Exportar Excel</strong>. Con <strong>Nuevo</strong> creás el primero.</template>
            <template v-else>Datos de ejemplo — vista no funcional. Tiene su propia casilla general,
            sus casillas por fila y su propio botón <strong>Exportar Excel</strong> (en la fila de <strong>Nuevo</strong>, a la derecha), que se habilita con uno o más seleccionados.
            De izquierda a derecha, los botones de cada fila son: Editar, Informes escaneados y PDF.</template>
        </div>
    </div>

    <div v-else class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: listado de partes de una OT</div>

        <div class="row ayuda_demo_barra">
            <div class="col-xs-4">
                <a class="btn btn-enod pull-left"><span class="fa fa-plus-circle"></span> Nuevo</a>
            </div>
            <div class="col-xs-6 col-xs-offset-2">
                <div class="input-group">
                    <span class="input-group-btn ayuda_demo_excel">
                        <span class="btn btn-enod" :class="{ disabled: seleccionadas < 1 }"><i class="fas fa-file-excel"></i> Exportar Excel</span>
                    </span>
                    <input type="text" class="form-control" placeholder="Buscar..." disabled>
                    <span class="input-group-addon ayuda_demo_lupa"><i class="fa fa-search"></i></span>
                </div>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_demo_box">
            <div class="box-header with-border">
                <input type="checkbox" ref="chkTodos" class="pull-left ayuda_demo_check_todos" disabled title="Seleccionar todos">
                <h3 class="box-title">Partes asignados a la orden de trabajo</h3>
            </div>
            <div class="box-body">
                <div class="table-responsive">
                    <table class="table table-hover table-striped table-condensed">
                        <thead>
                            <tr>
                                <th>&nbsp;</th>
                                <th>N°</th>
                                <th>Tipo Servicio</th>
                                <th>Usuario alta</th>
                                <th>Fecha</th>
                                <th>&nbsp;</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(p, i) in filas" :key="i">
                                <td><input type="checkbox" :checked="p.marcado" disabled></td>
                                <td>{{ p.numero }}</td>
                                <td>{{ p.tipo }}</td>
                                <td>{{ p.usuario }}</td>
                                <td>{{ p.fecha }}</td>
                                <td class="ayuda_demo_acciones">
                                    <span class="btn btn-warning btn-sm" title="Editar"><span class="fa fa-edit"></span></span>
                                    <span class="btn btn-default btn-sm" title="Informe original"><span class="fa fa-file-pdf-o"></span></span>
                                    <span class="btn btn-default btn-sm" title="Informe"><span class="fa fa-file-pdf-o"></span></span>
                                    <span class="btn btn-default btn-sm" title="Informes escaneados"><span class="fa fa-cloud-upload"></span></span>
                                    <span v-if="!p.firma" class="btn btn-default btn-sm" title="Firmar"><span class="glyphicon glyphicon-pencil"></span></span>
                                    <span v-else class="btn btn-default btn-sm" title="Firmado"><img width="16px" src="/img/firma.png" alt="Firmado"></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="ayuda_demo_caption">
            Datos de ejemplo — vista no funcional. La casilla de arriba selecciona todos los partes y la de cada fila selecciona uno; con uno o más
            seleccionados se habilita <strong>Exportar Excel</strong>. De izquierda a derecha, los botones de cada fila son: Editar, Informe original, Informe,
            Informes escaneados y Firmar (que pasa a mostrar la firma cuando el parte ya está firmado).
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-tabla-partes',
    props: { manual: { type: Boolean, default: false }, vacio: { type: Boolean, default: false } },
    mounted() {
        const chk = this.manual ? this.$refs.chkTodosManual : this.$refs.chkTodos;
        if (chk) chk.indeterminate = true;
    },
    computed: {
        seleccionadas() { return this.filas.filter(f => f.marcado).length; },
        seleccionadasManual() { return this.filasManual.filter(f => f.marcado).length; },
    },
    data() {
        return {
            filasManual: [
                { numero: '00000003', usuario: 'Usuario Demo 1', fecha: '15/01/2026', marcado: true },
                { numero: '00000002', usuario: 'Usuario Demo 2', fecha: '14/01/2026', marcado: true },
                { numero: '00000001', usuario: 'Usuario Demo 1', fecha: '13/01/2026', marcado: false },
            ],
            filas: [
                { numero: '00000003', tipo: 'Diurno',   usuario: 'Usuario Demo 1', fecha: '15/01/2026', firma: false, marcado: true },
                { numero: '00000002', tipo: 'Nocturno', usuario: 'Usuario Demo 2', fecha: '14/01/2026', firma: true, marcado: true },
                { numero: '00000001', tipo: 'Diurno',   usuario: 'Usuario Demo 1', fecha: '13/01/2026', firma: true, marcado: false },
            ],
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
.ayuda_demo_barra { margin-bottom: 8px; }
.ayuda_demo_excel { padding-right: 8px; }
.ayuda_demo_excel .btn, .ayuda_demo_excel_manual .btn { cursor: default; }
.ayuda_demo_excel_manual { margin-left: 8px; }
.ayuda_demo_check_todos { margin: 5px 10px 0 0; }
.ayuda_demo_lupa { background-color: rgb(255, 204, 0); border: none; }
.ayuda_demo_box { margin-bottom: 0; }
.ayuda_demo_acciones { white-space: nowrap; text-align: right; }
.ayuda_demo_acciones .btn { margin-left: 2px; cursor: default; }
.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
}
</style>
