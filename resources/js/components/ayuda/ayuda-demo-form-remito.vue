<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: formulario de remito (botón Nuevo)</div>

        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="ayuda_remito_borrador">
                    <label><input type="checkbox" v-model="esBorrador" /> Guardar como Borrador</label>
                </div>
                <div class="row">
                    <div class="col-sm-6"><div class="form-group">
                        <label>Fecha <span class="ayuda_req">*</span></label>
                        <input type="text" class="form-control" value="15-01-2026" disabled />
                    </div></div>
                    <div class="col-sm-3"><div class="form-group">
                        <label>Prefijo N° <span class="ayuda_req">*</span></label>
                        <input type="number" class="form-control" v-model="prefijo" @change="prefijo = ceros(prefijo, 4)" min="1" max="9999" />
                    </div></div>
                    <div class="col-sm-3"><div class="form-group">
                        <label>Remito N° <span class="ayuda_req">*</span></label>
                        <input type="number" class="form-control" v-model="numero" @change="numero = ceros(numero, 8)" min="1" max="99999999" />
                    </div></div>
                </div>
                <div class="row">
                    <div class="col-sm-6"><div class="form-group">
                        <label>Frente origen <span class="ayuda_req">*</span></label>
                        <select class="form-control" disabled><option>FRENTE DEMO A</option></select>
                    </div></div>
                    <div class="col-sm-6"><div class="form-group">
                        <label>Frente destino <span class="ayuda_req">*</span></label>
                        <select class="form-control" disabled><option>FRENTE DEMO B</option></select>
                    </div></div>
                </div>
                <div class="row">
                    <div class="col-sm-6"><div class="form-group">
                        <label>Receptor <span class="ayuda_req">*</span></label>
                        <input type="text" class="form-control" value="Receptor de ejemplo" disabled />
                    </div></div>
                    <div class="col-sm-6"><div class="form-group">
                        <label>Lugar Destino <span class="ayuda_req">*</span></label>
                        <input type="text" class="form-control" value="Obra de ejemplo" disabled />
                    </div></div>
                </div>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="row">
                    <div class="col-sm-6"><div class="form-group">
                        <label>Productos</label>
                        <span class="btn btn-xs btn-enod pull-right">Nuevo</span>
                        <select class="form-control" disabled><option></option></select>
                    </div></div>
                    <div class="col-sm-3"><div class="form-group">
                        <label>Medidas</label>
                        <select class="form-control" disabled><option></option></select>
                    </div></div>
                    <div class="col-sm-3"><div class="form-group">
                        <label>Cant.</label>
                        <input type="number" class="form-control" value="1" disabled />
                    </div></div>
                </div>
                <span class="ayuda_mas"><i class="fa fa-plus-circle"></i></span>
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-bordered table-condensed ayuda_real_table">
                        <thead><tr><th>Productos</th><th>Medidas</th><th>Cant</th><th style="width:40px;"></th></tr></thead>
                        <tbody>
                            <tr v-for="(p, i) in productos" :key="'p' + i">
                                <td>{{ p.producto }}</td><td>{{ p.medida }}</td><td>{{ p.cantidad }}</td>
                                <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="row"><div class="col-sm-3"><div class="form-group">
                    <label>Equipo *</label>
                    <select class="form-control" disabled><option></option></select>
                </div></div></div>
                <span class="ayuda_mas"><i class="fa fa-plus-circle"></i></span>
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-condensed ayuda_real_table">
                        <thead><tr><th>N° Int.</th><th>Equipo</th><th style="width:40px;"></th></tr></thead>
                        <tbody>
                            <tr v-for="(e, i) in internos" :key="'e' + i">
                                <td>{{ e.interno }}</td><td>{{ e.equipo }}</td>
                                <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="row">
                    <div class="col-sm-9"><div class="form-group">
                        <label>Otros</label>
                        <input type="text" class="form-control" disabled />
                    </div></div>
                    <div class="col-sm-3"><div class="form-group">
                        <label>Cantidad *</label>
                        <input type="number" class="form-control" value="1" disabled />
                    </div></div>
                </div>
                <span class="ayuda_mas"><i class="fa fa-plus-circle"></i></span>
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-bordered table-condensed ayuda_real_table">
                        <thead><tr><th>Otro</th><th>Cantidad</th><th style="width:80px;">Acciones</th></tr></thead>
                        <tbody>
                            <tr v-for="(o, i) in otros" :key="'o' + i">
                                <td>{{ o.detalle }}</td><td>{{ o.cantidad }}</td>
                                <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="form-group">
                    <label>Observaciones</label>
                    <input type="text" class="form-control" value="Observación de ejemplo" disabled />
                </div>
            </div>
        </div>

        <div class="enod-form-actions enod-form-actions--end">
            <button type="button" class="btn btn-enod" disabled>Guardar</button>
        </div>

        <div class="ayuda_demo_caption">
            Datos de ejemplo. Con la casilla como está ahora, al guardar el remito
            <strong v-if="esBorrador">queda en borrador: no mueve stock ni equipos y lo podés seguir editando.</strong>
            <strong v-else>queda definitivo: mueve los equipos, puede descontar stock y ya no se edita.</strong>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-form-remito',
    data() {
        return {
            esBorrador: true,
            prefijo: '0001',
            numero: '00000123',
            productos: [
                { producto: 'Producto de ejemplo A', medida: '10 x 24 cm', cantidad: 12 },
                { producto: 'Producto de ejemplo B', medida: '400 ml',     cantidad: 6 },
            ],
            internos: [
                { interno: '901', equipo: 'DEMO-001' },
            ],
            otros: [
                { detalle: 'Cable de ejemplo', cantidad: 2 },
            ],
        };
    },
    methods: {
        // Igual que en la pantalla: al salir del campo se completa con ceros a la izquierda.
        ceros(valor, largo) {
            let v = String(valor);
            while (v && v.length < largo) v = '0' + v;
            return v;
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
.ayuda_real_box .box-body { padding: 14px; }
.ayuda_real_box .form-control[disabled],
.ayuda_real_box textarea[disabled] { background: #fafbfc; cursor: not-allowed; color: #4c5661; }
.ayuda_real_box label { font-size: 12px; color: #4c5661; margin-bottom: 4px; }
.ayuda_req { color: #dc3545; font-weight: 700; }
.ayuda_real_table { background: #fff; margin-bottom: 0; }
.ayuda_real_table > thead > tr > th {
    background: #fafbfc;
    border-bottom: 2px solid #FFCC00;
    color: #4c5661;
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    font-weight: 700;
}
.ayuda_real_table > tbody > tr > td { font-size: 13px; vertical-align: middle; }

.enod-form-actions { border-top: 1px solid #eef0f3; padding-top: 12px; margin-top: 12px; }

.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
}
.ayuda_table_wrap { overflow-x: auto; }
.ayuda_remito_borrador { text-align: right; margin-bottom: 8px; }
.ayuda_remito_borrador label { cursor: pointer; margin: 0; }
.ayuda_mas {
    display: inline-block;
    border: 1px solid #c4c8cd;
    border-radius: 3px;
    background: #f3f4f6;
    padding: 1px 7px;
    margin-bottom: 10px;
}
</style>
