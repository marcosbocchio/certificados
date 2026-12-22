<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: listado de remitos</div>
        <div class="ayuda_remitos_barra">
            <span class="btn btn-enod"><i class="fa fa-plus-circle"></i> Nuevo</span>
            <div class="input-group ayuda_remitos_buscar">
                <input type="text" class="form-control" disabled />
                <span class="input-group-addon ayuda_remitos_lupa"><i class="fa fa-search"></i></span>
            </div>
        </div>
        <div class="ayuda_table_wrap">
            <table class="table table-hover table-striped table-condensed ayuda_real_table">
                <thead>
                    <tr>
                        <th>N°.</th>
                        <th>Frente origen</th>
                        <th>Frente destino</th>
                        <th>Receptor</th>
                        <th>Destino</th>
                        <th>Fecha</th>
                        <th class="text-center">Anulado</th>
                        <th class="text-center">Borrador</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(r, i) in filas" :key="i">
                        <td>{{ r.numero }}</td>
                        <td>{{ r.origen }}</td>
                        <td>{{ r.destino }}</td>
                        <td>{{ r.receptor }}</td>
                        <td>{{ r.lugar }}</td>
                        <td>{{ r.fecha }}</td>
                        <td class="text-center"><i v-if="r.anulado" class="fa fa-check ayuda_check"></i></td>
                        <td class="text-center"><i v-if="r.borrador" class="fa fa-check ayuda_check"></i></td>
                        <td class="ayuda_acciones">
                            <button type="button" class="btn btn-warning btn-sm" :disabled="!r.borrador" title="Editar"><i class="fa fa-edit"></i></button>
                            <button type="button" class="btn btn-default btn-sm" :disabled="r.borrador" title="EPP"><i class="fa fa-clipboard"></i></button>
                            <button type="button" class="btn btn-default btn-sm" title="Imprimir"><i class="fa fa-print"></i></button>
                            <button v-if="!r.anulado" type="button" class="btn btn-default btn-sm" :disabled="r.borrador" title="Anular"><i class="fa fa-remove"></i></button>
                            <button v-else type="button" class="btn btn-default btn-sm" title="Desanular"><i class="fa fa-check"></i></button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="ayuda_demo_caption">
            Datos de ejemplo: un remito definitivo, un borrador y un remito anulado. En el borrador solo están activos Editar e Imprimir;
            en los otros dos, Editar queda en gris.
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-tabla-remitos',
    data() {
        return {
            filas: [
                { numero: '0001-00000125', fecha: '15/01/2026', origen: 'FRENTE DEMO A', destino: 'FRENTE DEMO B', receptor: 'Receptor de ejemplo', lugar: 'Obra de ejemplo 1',   borrador: false, anulado: false },
                { numero: '0001-00000124', fecha: '14/01/2026', origen: 'FRENTE DEMO B', destino: 'FRENTE DEMO A', receptor: 'Receptor de ejemplo', lugar: 'Depósito de ejemplo', borrador: true,  anulado: false },
                { numero: '0001-00000123', fecha: '10/01/2026', origen: 'FRENTE DEMO A', destino: 'FRENTE DEMO C', receptor: 'Receptor de ejemplo', lugar: 'Obra de ejemplo 2',   borrador: false, anulado: true  },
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
.ayuda_check { color: #1a1a1a; }
.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
}
.ayuda_acciones { white-space: nowrap; }
.ayuda_remitos_barra { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
.ayuda_remitos_buscar { width: 240px; max-width: 100%; }
.ayuda_remitos_lupa { background: #FFCC00; color: #1a1a1a; }
</style>
