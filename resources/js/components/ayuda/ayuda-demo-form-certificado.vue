<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: formulario de certificado (botón Nuevo)</div>

        <!-- Cabecera del certificado (certificado-header) -->
        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="row">
                    <div class="col-sm-6">
                        <div class="form-group">
                            <label>Cliente</label>
                            <input type="text" class="form-control" value="Cliente Demo SA" disabled />
                        </div>
                    </div>
                    <div class="col-sm-6">
                        <div class="form-group">
                            <label>Proyecto</label>
                            <input type="text" class="form-control" value="Proyecto de ejemplo" disabled />
                        </div>
                    </div>
                    <div class="col-sm-6">
                        <div class="form-group">
                            <label>Obra N°</label>
                            <input type="text" class="form-control" value="777" disabled />
                        </div>
                    </div>
                    <div class="col-sm-6">
                        <div class="form-group">
                            <label>Orden de Trabajo N°</label>
                            <input type="text" class="form-control" value="1001" disabled />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Fecha / N° / Título / Información adicional -->
        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="row">
                    <div class="col-sm-3">
                        <div class="form-group">
                            <label>Fecha <span class="ayuda_req">*</span></label>
                            <input type="text" class="form-control" value="16-01-2026" disabled />
                        </div>
                    </div>
                    <div class="col-sm-3">
                        <div class="form-group">
                            <label>Certificado N°</label>
                            <input type="text" class="form-control" value="00000212" disabled />
                        </div>
                    </div>
                    <div class="col-sm-3">
                        <div class="form-group">
                            <label>Título</label>
                            <input type="text" class="form-control" :value="titulo" disabled />
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="col-sm-12">
                        <div class="form-group">
                            <label>Información adicional</label>
                            <textarea class="form-control" rows="2" disabled>Texto de ejemplo.</textarea>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Box Partes sin certificados -->
        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-header with-border">
                <h3 class="box-title">Partes sin certificados</h3>
                <div class="box-tools pull-right">
                    <button type="button" class="btn btn-default btn-sm" title="Limpiar Todo" @click="limpiar"><i class="fa fa-trash"></i></button>
                </div>
            </div>
            <div class="box-body">
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-condensed ayuda_real_table">
                        <thead>
                            <tr>
                                <th style="width:34px;" class="text-center">Sel.</th>
                                <th>Parte N°</th>
                                <th>Obra</th>
                                <th>Fecha</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(p, i) in partes" :key="i" :class="{ 'ayuda_row_selected': p.sel }">
                                <td class="text-center"><input type="checkbox" v-model="p.sel" @change="tildar(i)" /></td>
                                <td><strong>{{ p.numero }}</strong></td>
                                <td>{{ p.obra }}</td>
                                <td>{{ p.fecha }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="ayuda_hint"><i class="fa fa-info-circle"></i> Probá tildar el último: se tildan también todos los que están más arriba. Al destildar, se saca solo ese.</p>
            </div>
        </div>

        <!-- Box Servicios -->
        <div v-if="serviciosVisibles.length" class="box box-custom-enod ayuda_real_box">
            <div class="box-header with-border">
                <h3 class="box-title">Servicios</h3>
            </div>
            <div class="box-body">
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-bordered table-condensed ayuda_real_table">
                        <thead>
                            <tr>
                                <th>Parte N°</th>
                                <th>Obra</th>
                                <th>Servicio</th>
                                <th>Descripción</th>
                                <th>Fecha</th>
                                <th class="text-center" colspan="2">Combinación</th>
                                <th class="text-center">Cantidad</th>
                                <th style="width:42px;"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(s, i) in serviciosVisibles" :key="i">
                                <td>{{ s.parte }}</td>
                                <td>{{ s.obra }}</td>
                                <td>{{ s.servicio }}</td>
                                <td>{{ s.descripcion }}</td>
                                <td>{{ s.fecha }}</td>
                                <td class="text-center ayuda_comb">
                                    <template v-if="s.nro">{{ s.nro }} <span class="btn btn-default btn-xs">X</span></template>
                                    <span v-else class="btn btn-default btn-xs" title="Volver a combinación"><i class="fa fa-undo"></i></span>
                                </td>
                                <td>{{ s.combinacion }}</td>
                                <td class="text-center"><strong>{{ s.cantidad }}</strong></td>
                                <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="ayuda_hint"><i class="fa fa-info-circle"></i> En el primer parte, RI y PM son del mismo día y se combinan: comparten el número 1. La X los separa.</p>
            </div>
        </div>

        <!-- Box Productos (la pantalla elige sola entre Placas/CM y Costuras/Pulgadas) -->
        <div v-if="productosVisibles.length" class="box box-custom-enod ayuda_real_box">
            <div class="box-header with-border">
                <h3 class="box-title">Productos</h3>
            </div>
            <div class="box-body">
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-condensed ayuda_real_table">
                        <thead>
                            <tr><th>Parte N°</th><th>Placas</th><th>CM</th></tr>
                        </thead>
                        <tbody>
                            <tr v-for="(pr, i) in productosVisibles" :key="i">
                                <td>{{ pr.parte }}</td>
                                <td>{{ pr.placas }}</td>
                                <td>{{ pr.cm }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="ayuda_hint"><i class="fa fa-info-circle"></i> En las OT que se cobran por costura, esta tabla muestra Costuras y Pulgadas. El sistema lo decide solo.</p>
            </div>
        </div>

        <div class="enod-form-actions enod-form-actions--end">
            <button type="button" class="btn btn-enod" disabled>Guardar</button>
        </div>

        <div class="ayuda_demo_caption">
            Datos de ejemplo. Las tablas Servicios y Productos aparecen cuando hay partes tildados.
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-form-certificado',
    data() {
        return {
            partes: [
                { numero: '00000087', obra: '777', fecha: '13/01/2026', sel: true },
                { numero: '00000088', obra: '777', fecha: '14/01/2026', sel: true },
                { numero: '00000089', obra: '777', fecha: '15/01/2026', sel: false },
            ],
            titulo: '13/01/2026 - 14/01/2026',
            servicios: [
                { parte: '00000087', obra: '777', servicio: 'PM', descripcion: 'Servicio de ejemplo PM', fecha: '13/01/2026', nro: 1, combinacion: 'RI + PM', cantidad: '1.00' },
                { parte: '00000087', obra: '777', servicio: 'RI', descripcion: 'Servicio de ejemplo RI', fecha: '13/01/2026', nro: 1, combinacion: 'RI + PM', cantidad: '1.00' },
                { parte: '00000088', obra: '777', servicio: 'US', descripcion: 'Servicio de ejemplo US', fecha: '14/01/2026', nro: 0, combinacion: 'US',      cantidad: '1.00' },
                { parte: '00000089', obra: '777', servicio: 'RI', descripcion: 'Servicio de ejemplo RI', fecha: '15/01/2026', nro: 0, combinacion: 'RI',      cantidad: '1.00' },
            ],
            productos: [
                { parte: '00000087', placas: 18, cm: 24 },
                { parte: '00000089', placas: 12, cm: 24 },
            ],
        };
    },
    computed: {
        tildados() { return this.partes.filter(p => p.sel).map(p => p.numero); },
        serviciosVisibles() { return this.servicios.filter(s => this.tildados.indexOf(s.parte) !== -1); },
        productosVisibles() { return this.productos.filter(p => this.tildados.indexOf(p.parte) !== -1); },
    },
    methods: {
        // Igual que en la pantalla: tildar un parte tilda también los anteriores; destildar saca solo ese.
        tildar(i) {
            if (!this.partes[i].sel) return;
            this.partes.forEach((p, x) => { p.sel = x <= i; });
            this.titulo = this.partes[0].fecha + ' - ' + this.partes[i].fecha;
        },
        limpiar() {
            this.partes.forEach(p => { p.sel = false; });
            this.titulo = '';
        },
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
.ayuda_real_box {
    border: 1px solid #eef0f3;
    border-top: 3px solid #FFCC00;
    border-radius: 4px;
    box-shadow: none;
    margin-bottom: 12px;
}
.ayuda_real_box .box-header { border-bottom: 1px solid #eef0f3; padding: 10px 14px; }
.ayuda_real_box .box-title { font-size: 14px; font-weight: 700; color: #1a1a1a; }
.ayuda_real_box .box-title i { color: #FFCC00; }
.ayuda_real_box .box-body { padding: 14px; }
.ayuda_real_box .form-control[disabled] { background: #fafbfc; cursor: not-allowed; color: #4c5661; }
.ayuda_real_box label { font-size: 12px; color: #4c5661; margin-bottom: 4px; }
.ayuda_req { color: #dc3545; font-weight: 700; }

.ayuda_table_wrap { overflow-x: auto; }
.ayuda_real_table { background: #fff; margin-bottom: 0; }
.ayuda_real_table > thead > tr > th {
    background: #fafbfc;
    border-bottom: 2px solid #FFCC00;
    color: #4c5661;
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    font-weight: 700;
    white-space: nowrap;
}
.ayuda_real_table > tbody > tr > td { font-size: 13px; vertical-align: middle; }
.ayuda_real_table .label { font-size: 11px; padding: 3px 8px; }
.ayuda_real_table .fa-minus-circle { color: #9aa1a9; }
.ayuda_row_selected { background: #fffdf5 !important; }

.ayuda_comb { white-space: nowrap; }

.ayuda_hint { margin: 10px 0 0; font-size: 12px; color: #6b7280; }
.ayuda_hint i { color: #d4a800; margin-right: 4px; }

.enod-form-actions { border-top: 1px solid #eef0f3; padding-top: 12px; margin-top: 4px; }

.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
}
</style>
