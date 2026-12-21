<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: detalle del reporte de certificados con estado de facturación</div>
        <div class="ayuda_demo_box">
            <div class="ayuda_demo_box_header">
                <span class="ayuda_demo_box_title">Detalle</span>
            </div>
            <div class="ayuda_demo_box_body">
                <table class="ayuda_demo_table table table-striped table-condensed">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th style="text-align:center">Certificado</th>
                            <th style="text-align:center">Cliente</th>
                            <th style="text-align:center">Obra</th>
                            <th style="text-align:center">Ot</th>
                            <th style="text-align:center">Fst</th>
                            <th style="text-align:center">Facturado</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in filas" :key="row.cert">
                            <td>{{ row.fecha }}</td>
                            <td style="text-align:center"><span class="ayuda_demo_link">{{ row.cert }}</span></td>
                            <td style="text-align:center">{{ row.cliente }}</td>
                            <td style="text-align:center">{{ row.obra }}</td>
                            <td style="text-align:center">{{ row.ot }}</td>
                            <td style="text-align:center">{{ row.fst }}</td>
                            <td style="text-align:center" :class="claseFacturado(row)">
                                <button v-if="row.firmado" class="btn btn-default btn-sm" :title="'Gestionar facturación (' + row.facturado + ')'" @click="abrir(row)">
                                    <span class="fa fa-file-text-o"></span>
                                </button>
                                <span v-else>-</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <ul class="ayuda_demo_pag">
            <li class="disabled"><span>&lt; Previous</span></li>
            <li class="active"><span>1</span></li>
            <li><span>2</span></li>
            <li><span>Next &gt;</span></li>
        </ul>
        <div v-if="fila" class="ayuda_demo_modal">
            <div class="ayuda_demo_modal_header">
                <strong>Factura del certificado {{ fila.cert }}</strong>
                <span class="ayuda_demo_modal_close" @click="fila = null">&times;</span>
            </div>
            <div class="ayuda_demo_modal_body">
                <div class="form-group">
                    <label>Estado del pago</label>
                    <div>{{ fila.facturado }}</div>
                </div>
                <div class="form-group">
                    <label>Estado</label>
                    <select class="form-control input-sm" v-model="estado">
                        <option>No</option>
                        <option>Total</option>
                        <option>Parcial</option>
                    </select>
                </div>
                <div class="alert alert-warning" v-if="estado === 'No' && fila.facturas">
                    Al guardar se van a eliminar las facturas cargadas de este certificado.
                </div>
                <div class="form-group" v-if="estado !== 'No'">
                    <label>Número de factura *</label>
                    <input type="text" class="form-control input-sm" maxlength="14" v-model="numero" placeholder="00001-00012345">
                </div>
                <div v-if="fila.facturas">
                    <label>Facturas cargadas</label>
                    <div class="text-muted"><small>{{ fila.facturas }}</small></div>
                </div>
            </div>
            <div class="ayuda_demo_modal_footer">
                <button class="btn btn-default btn-sm pull-left" @click="fila = null">Cancelar</button>
                <button class="btn btn-enod btn-sm" :disabled="estado !== 'No' && !numero.trim()" @click="guardar">Guardar</button>
            </div>
        </div>
        <div class="ayuda_demo_caption">
            Datos de ejemplo — el certificado sin firmar no tiene botón. En los firmados, el botón abre la ventana de facturación:
            ahí se ve el estado del pago, se cambia el estado, se carga el número de factura (Total y Parcial) y se ven las facturas cargadas.
            Al elegir No aparece un aviso de que, al guardar, se quitan las facturas cargadas.
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-tabla-reporte-certificados',
    data() {
        return {
            fila: null,
            estado: 'No',
            numero: '',
            filas: [
                { fecha: '20/05/2026', cert: '00000045', cliente: 'Cliente Demo SA', obra: 'Gasoducto Norte', ot: '2026-001', fst: 'FST-120', firmado: true, facturado: 'Total', facturas: '00001-00012345' },
                { fecha: '15/05/2026', cert: '00000044', cliente: 'Cliente Demo SA', obra: 'Gasoducto Norte', ot: '2026-001', fst: 'FST-120', firmado: true, facturado: 'Parcial', facturas: '00001-00012301, 00001-00012340' },
                { fecha: '12/05/2026', cert: '00000043', cliente: 'Cliente Demo SA', obra: 'Planta Sur', ot: '2026-003', fst: 'FST-131', firmado: true, facturado: 'No', facturas: '' },
                { fecha: '10/05/2026', cert: '00000042', cliente: 'Cliente Demo SA', obra: 'Planta Sur', ot: '2026-003', fst: 'FST-131', firmado: false, facturado: '-', facturas: '' },
            ],
        };
    },
    methods: {
        claseFacturado(row) {
            if (!row.firmado) return '';
            return { 'Total': 'success', 'Parcial': 'warning', 'No': 'danger' }[row.facturado] || '';
        },
        abrir(row) {
            this.fila = row;
            this.estado = row.facturado;
            this.numero = '';
        },
        guardar() {
            let row = this.fila;
            if (this.estado === 'No') {
                row.facturas = '';
            } else {
                row.facturas = row.facturas ? row.facturas + ', ' + this.numero.trim() : this.numero.trim();
            }
            row.facturado = this.estado;
            this.fila = null;
        },
    },
};
</script>

<style scoped>
.ayuda_demo_block {
    margin: 12px 0 20px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}
.ayuda_demo_label {
    font-size: 12px;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 8px;
    font-weight: 600;
}
.ayuda_demo_box {
    min-width: 640px;
    background: #fff;
    border: 1px solid #e6eaf0;
    border-top: 3px solid #3c8dbc;
    border-radius: 3px;
}
.ayuda_demo_box_header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px;
    border-bottom: 1px solid #f4f4f4;
}
.ayuda_demo_box_title {
    font-size: 18px;
}
.ayuda_demo_muted {
    color: #777;
}
.ayuda_demo_acciones {
    display: flex;
    gap: 4px;
    margin-bottom: 10px;
}
.ayuda_demo_btn {
    background: #f4f4f4;
    border: 1px solid #ddd;
    border-radius: 3px;
    color: #444;
    padding: 6px 12px;
}
.ayuda_demo_btn[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
}
.ayuda_demo_box_body {
    padding: 10px;
}
.ayuda_demo_table {
    margin-bottom: 0;
}
.ayuda_demo_table th {
    background: #f8fafc;
    color: #4c5661;
    font-size: 13px;
    font-weight: 700;
}
.ayuda_demo_table td {
    font-size: 13px;
}
.ayuda_demo_link {
    color: #2e86c1;
    text-decoration: underline;
    cursor: not-allowed;
}
.ayuda_demo_pag {
    display: inline-flex;
    list-style: none;
    padding: 0;
    margin: 10px 0 0;
}
.ayuda_demo_pag li span {
    display: block;
    padding: 5px 10px;
    border: 1px solid #ddd;
    margin-left: -1px;
    font-size: 13px;
    color: #3c8dbc;
    background: #fff;
}
.ayuda_demo_pag li.active span {
    background: #3c8dbc;
    border-color: #3c8dbc;
    color: #fff;
}
.ayuda_demo_pag li.disabled span {
    color: #999;
}
.ayuda_demo_modal {
    max-width: 420px;
    margin-top: 10px;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 3px;
    box-shadow: 0 3px 9px rgba(0, 0, 0, 0.3);
}
.ayuda_demo_modal_header {
    display: flex;
    justify-content: space-between;
    padding: 12px 15px;
    border-bottom: 1px solid #e5e5e5;
}
.ayuda_demo_modal_close {
    cursor: pointer;
    font-size: 20px;
    line-height: 1;
}
.ayuda_demo_modal_body {
    padding: 15px;
}
.ayuda_demo_modal_footer {
    overflow: hidden;
    padding: 10px 15px;
    text-align: right;
    border-top: 1px solid #e5e5e5;
}
.ayuda_demo_caption {
    margin-top: 6px;
    font-size: 11px;
    color: #9ca3af;
    font-style: italic;
}

@media (max-width: 600px) {
    .ayuda_demo_table th,
    .ayuda_demo_table td {
        font-size: 12px;
        padding: 6px 4px;
    }
}
</style>
